async function retry(fn, n=3) {
  try { return await fn(); }
  catch(e){ if(n===0) throw e; return retry(fn,n-1); }
}