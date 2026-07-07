// ─────────────────────────────────────────────────────────────
//  One-time seed: pushes the built-in content library into Sanity.
//
//  Usage:
//    node --env-file=.env scripts/seed-sanity.mjs
//
//  Requires in .env:
//    SANITY_PROJECT_ID=xxxx
//    SANITY_DATASET=production
//    SANITY_API_TOKEN=sk...   (Editor token from sanity.io/manage → API → Tokens)
//
//  Safe to re-run: documents use stable IDs, so running twice
//  updates instead of duplicating.
// ─────────────────────────────────────────────────────────────
import { createClient } from '@sanity/client';
import { GK, POLITICS, MYTHOLOGY, QUIZ, SPARKS } from '../src/lib/content.js';

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error('\n✗ Missing config. Add SANITY_PROJECT_ID and SANITY_API_TOKEN to .env, then run:');
  console.error('  node --env-file=.env scripts/seed-sanity.mjs\n');
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: '2024-10-01', useCdn: false });

const slug = (s) =>
  s.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64);

const docs = [];

function addSection(sections, type, prefix) {
  for (const cat of sections) {
    for (const item of cat.items) {
      docs.push({
        _id: `${prefix}-${slug(cat.name)}-${slug(item.head)}`,
        _type: type,
        category: cat.name,
        head: item.head,
        body: item.body,
      });
    }
  }
}

addSection(GK, 'gkEntry', 'gk');
addSection(POLITICS, 'polityEntry', 'pol');
addSection(MYTHOLOGY, 'mythEntry', 'myth');

for (const q of QUIZ) {
  docs.push({
    _id: `quiz-${slug(q.q)}`,
    _type: 'quizQuestion',
    topic: q.topic,
    question: q.q,
    optionA: q.options[0],
    optionB: q.options[1],
    optionC: q.options[2],
    optionD: q.options[3],
    correct: 'ABCD'[q.answer],
    explanation: q.why,
  });
}

SPARKS.forEach((text, i) => {
  docs.push({ _id: `spark-${String(i + 1).padStart(2, '0')}`, _type: 'spark', text });
});

console.log(`Seeding ${docs.length} documents to project "${projectId}" (${dataset})…`);

try {
  let tx = client.transaction();
  for (const doc of docs) tx = tx.createOrReplace(doc);
  await tx.commit();

  const byType = docs.reduce((m, d) => ((m[d._type] = (m[d._type] || 0) + 1), m), {});
  console.log('\n✓ Done!');
  for (const [type, n] of Object.entries(byType)) console.log(`  ${type}: ${n}`);
  console.log('\nOpen your Studio and you should see everything. The site now reads from Sanity.');
} catch (err) {
  console.error('\n✗ Seed failed:', err.message);
  console.error('Check that your token has Editor (write) permissions.');
  process.exit(1);
}
