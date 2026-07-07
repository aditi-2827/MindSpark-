// In-memory cache with TTL
const store = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export function cacheGet(key) {
  const entry = store.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiry) {
    store.delete(key);
    return null;
  }
  return entry.value;
}

export function cacheSet(key, value, ttl = CACHE_DURATION) {
  store.set(key, { value, expiry: Date.now() + ttl });
}

export function cacheStats() {
  let active = 0;
  let expired = 0;
  for (const [, entry] of store) {
    if (Date.now() > entry.expiry) expired++;
    else active++;
  }
  return { active, expired, total: store.size };
}
