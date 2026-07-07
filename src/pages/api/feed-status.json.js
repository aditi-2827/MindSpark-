export const prerender = false; // live API endpoint

import { checkFeedHealth } from '../../lib/rssFeedService.js';
import { cacheStats } from '../../lib/cache.js';

export async function GET() {
  try {
    const health = await checkFeedHealth();
    return new Response(
      JSON.stringify({ ...health, cache: cacheStats(), timestamp: new Date().toISOString() }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
