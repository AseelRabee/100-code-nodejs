async function getCached(redis, key, fn) {
  const v = await redis.get(key);
  if (v) return JSON.parse(v);
  const data = await fn();
  redis.setex(key, 60, JSON.stringify(data));
  return data;
}