import Parser from 'rss-parser';
import { cacheGet, cacheSet } from './cache.js';

const parser = new Parser({
  timeout: 8000,
  headers: { 'User-Agent': 'MindSpark/1.0 (+news aggregator; contact site owner)' },
});

export const RSS_FEEDS = {
  national: [
    { url: 'https://www.thehindu.com/news/national/feeder/default.rss', source: 'The Hindu' },
    { url: 'https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms', source: 'Times of India' },
    { url: 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml', source: 'Hindustan Times' },
  ],
  international: [
    { url: 'https://www.thehindu.com/news/international/feeder/default.rss', source: 'The Hindu' },
    { url: 'https://timesofindia.indiatimes.com/rssfeeds/296589292.cms', source: 'Times of India' },
    { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', source: 'BBC World' },
  ],
  education: [
    { url: 'https://www.thehindu.com/education/feeder/default.rss', source: 'The Hindu' },
    { url: 'https://timesofindia.indiatimes.com/rssfeeds/913168846.cms', source: 'Times of India' },
  ],
  technology: [
    { url: 'https://www.thehindu.com/sci-tech/technology/feeder/default.rss', source: 'The Hindu' },
    { url: 'https://timesofindia.indiatimes.com/rssfeeds/66949542.cms', source: 'Times of India' },
    { url: 'https://feeds.bbci.co.uk/news/technology/rss.xml', source: 'BBC Technology' },
  ],
};

async function fetchSingleFeed(feedInfo) {
  try {
    const feed = await parser.parseURL(feedInfo.url);
    return (feed.items || []).map((item) => ({
      title: item.title || '',
      description: (item.contentSnippet || item.content || '').slice(0, 220),
      url: item.link || '',
      source: feedInfo.source,
      publishedAt: item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString(),
      image: item.enclosure?.url || item['media:content']?.$?.url || null,
    }));
  } catch (err) {
    console.error(`[RSS] ${feedInfo.source} failed: ${err.message}`);
    return [];
  }
}

export async function fetchRSSFeedsByCategory(category, limit = 9) {
  const key = `rss_${category}`;
  const cached = cacheGet(key);
  if (cached) return cached;

  const feeds = RSS_FEEDS[category];
  if (!feeds) return { articles: [], category };

  const results = await Promise.allSettled(feeds.map(fetchSingleFeed));
  const articles = results
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => r.value)
    .filter((a) => a.title && a.url)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, limit);

  const data = { articles, category };
  cacheSet(key, data);
  return data;
}

export async function checkFeedHealth() {
  const allFeeds = Object.values(RSS_FEEDS).flat();
  const checks = await Promise.allSettled(
    allFeeds.map(async (f) => {
      const start = Date.now();
      try {
        await parser.parseURL(f.url);
        return { source: f.source, url: f.url, status: 'online', responseTime: Date.now() - start };
      } catch {
        return { source: f.source, url: f.url, status: 'offline', responseTime: Date.now() - start };
      }
    })
  );
  const feeds = checks.filter((r) => r.status === 'fulfilled').map((r) => r.value);
  const online = feeds.filter((f) => f.status === 'online').length;
  return { summary: { total: feeds.length, online, offline: feeds.length - online }, feeds };
}
