export const prerender = false; // live API endpoint

import { fetchRSSFeedsByCategory } from '../../lib/rssFeedService.js';

export async function GET({ url }) {
  const category = url.searchParams.get('category') || 'national';
  const limit = parseInt(url.searchParams.get('limit') || '9', 10);
  try {
    const data = await fetchRSSFeedsByCategory(category, limit);
    return new Response(
      JSON.stringify({ success: true, ...data, timestamp: new Date().toISOString() }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
