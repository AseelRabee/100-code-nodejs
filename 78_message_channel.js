import { MessageChannel } from 'worker_threads';
const { port1, port2 } = new MessageChannel();
port1.on('message', msg => console.log(msg));
port2.postMessage('Hello Channel');