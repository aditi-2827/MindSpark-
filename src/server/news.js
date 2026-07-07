import { fetchRSSFeedsByCategory } from '../lib/rssFeedService.js';

const CATEGORIES = ['national', 'international', 'education', 'technology'];

const META = {
  national: { label: 'National', accent: '#2563EB' },
  international: { label: 'International', accent: '#0E9384' },
  education: { label: 'Education', accent: '#B45309' },
  technology: { label: 'Technology', accent: '#6941C6' },
};

export async function getLatestNews(limit = 6) {
  const results = await Promise.allSettled(
    CATEGORIES.map((cat) => fetchRSSFeedsByCategory(cat, limit))
  );
  const categories = {};
  results.forEach((result, i) => {
    const cat = CATEGORIES[i];
    categories[cat] = {
      ...META[cat],
      articles: result.status === 'fulfilled' ? result.value.articles : [],
    };
  });
  return { categories, updatedAt: new Date().toISOString() };
}
