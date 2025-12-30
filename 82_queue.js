import { Queue } from 'bullmq';
const q = new Queue('jobs');
await q.add('task', { x: 5 });