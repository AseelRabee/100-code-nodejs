import { Worker } from 'worker_threads';
new Worker('./worker_fib_worker.js', { workerData: 35 })
  .on('message', console.log);