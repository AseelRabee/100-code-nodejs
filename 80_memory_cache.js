const cache = new Map();

function isCacheValid(key, maxAge = 5000) {
  if (!cache.has(key)) return false;
  
  const cached = cache.get(key);
  return Date.now() - cached.timestamp < maxAge;
}

function getData() {
  const cacheKey = 'x';
  
  if (isCacheValid(cacheKey)) {
    return cache.get(cacheKey).value;
  }
  
  const v = Date.now();
  cache.set(cacheKey, {
    value: v,
    timestamp: Date.now()
  });
  
  return v;
}

console.log('First call:', getData());

setTimeout(() => {
  console.log('After 1 sec:', getData(), '(should be cached)');
}, 1000);

setTimeout(() => {
  console.log('After 6 sec:', getData(), '(cache expired, new value)');
}, 6000);