// ─────────────────────────────────────────────────────────────
//  Sanity content service
//  Single source of truth for all site content.
//
//  · If SANITY_PROJECT_ID is set → content is fetched live from
//    Sanity's CDN on every request (60s in-memory cache), so
//    editors publish and the site updates instantly.
//  · If it is NOT set, or a request fails → the site falls back
//    to the built-in seed content in content.js, so nothing
//    ever renders empty.
// ─────────────────────────────────────────────────────────────
import { createClient } from '@sanity/client';
import { cacheGet, cacheSet } from './cache.js';
import { GK, POLITICS, MYTHOLOGY, QUIZ, SPARKS } from './content.js';

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || 'production';

export const sanityEnabled = Boolean(projectId);

const client = sanityEnabled
  ? createClient({ projectId, dataset, apiVersion: '2024-10-01', useCdn: true })
  : null;

const CACHE_TTL = 60 * 1000; // 1 minute — near-instant updates, kind to the API

// Preferred category ordering (anything new that editors invent
// simply appears after these, alphabetically).
const ORDER = {
  gkEntry: ['History', 'Geography', 'Science', 'Economy', 'Sports', 'Awards & Honours', 'Books & Authors', 'National Symbols', 'Important Days'],
  polityEntry: ['The Constitution', 'Rights & Duties', 'Union Government', 'The Judiciary', 'Elections & Democracy', 'Federalism & Local Government'],
  mythEntry: ['The Ramayana', 'The Mahabharata', 'Vedas & Scriptures', 'Deities & Traditions', 'Festivals & Their Stories'],
};

function groupByCategory(rows, order = []) {
  const map = new Map();
  for (const r of rows) {
    const key = r.category || 'General';
    if (!map.has(key)) map.set(key, []);
    map.get(key).push({ head: r.head, body: r.body });
  }
  const rank = (name) => {
    const i = order.indexOf(name);
    return i === -1 ? order.length + 1 : i;
  };
  return [...map.keys()]
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((name) => ({ name, items: map.get(name) }));
}

async function fetchEntries(type, fallback) {
  if (!client) return fallback;
  const key = `sanity_${type}`;
  const hit = cacheGet(key);
  if (hit) return hit;
  try {
    const rows = await client.fetch(
      `*[_type == $type && defined(head) && defined(body)] | order(_createdAt asc) { category, head, body }`,
      { type }
    );
    if (!rows || rows.length === 0) return fallback;
    const grouped = groupByCategory(rows, ORDER[type]);
    cacheSet(key, grouped, CACHE_TTL);
    return grouped;
  } catch (err) {
    console.error(`[Sanity] ${type} fetch failed, using fallback:`, err.message);
    return fallback;
  }
}

export const getGK = () => fetchEntries('gkEntry', GK);
export const getPolitics = () => fetchEntries('polityEntry', POLITICS);
export const getMythology = () => fetchEntries('mythEntry', MYTHOLOGY);

export async function getQuiz() {
  if (!client) return QUIZ;
  const hit = cacheGet('sanity_quiz');
  if (hit) return hit;
  try {
    const rows = await client.fetch(
      `*[_type == "quizQuestion" && defined(question)] | order(_createdAt asc) {
        topic, question, optionA, optionB, optionC, optionD, correct, explanation
      }`
    );
    if (!rows || rows.length === 0) return QUIZ;
    const quiz = rows
      .map((r) => ({
        topic: r.topic || 'General',
        q: r.question,
        options: [r.optionA, r.optionB, r.optionC, r.optionD].filter(Boolean),
        answer: Math.max(0, 'ABCD'.indexOf(r.correct || 'A')),
        why: r.explanation || '',
      }))
      .filter((q) => q.options.length === 4);
    if (quiz.length === 0) return QUIZ;
    cacheSet('sanity_quiz', quiz, CACHE_TTL);
    return quiz;
  } catch (err) {
    console.error('[Sanity] quiz fetch failed, using fallback:', err.message);
    return QUIZ;
  }
}

export async function getSparks() {
  if (!client) return SPARKS;
  const hit = cacheGet('sanity_sparks');
  if (hit) return hit;
  try {
    const rows = await client.fetch(`*[_type == "spark" && defined(text)] | order(_createdAt asc) { text }`);
    if (!rows || rows.length === 0) return SPARKS;
    const sparks = rows.map((r) => r.text);
    cacheSet('sanity_sparks', sparks, CACHE_TTL);
    return sparks;
  } catch (err) {
    console.error('[Sanity] sparks fetch failed, using fallback:', err.message);
    return SPARKS;
  }
}
