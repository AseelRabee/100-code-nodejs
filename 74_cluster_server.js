import cluster from 'cluster';
import os from 'os';
import http from 'http';

if (cluster.isPrimary) {
  os.cpus().forEach(() => cluster.fork());
} else {
  http.createServer((_, res) => {
    res.end(`Worker ${process.pid}`);
  }).listen(3000);
}