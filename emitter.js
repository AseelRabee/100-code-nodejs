import { EventEmitter } from 'events';

const emitter = new EventEmitter();

let callCount = 0;

emitter.on('ping', () => {
    callCount++;
    console.log(`Ping received! Count: ${callCount}`);
});

emitter.emit('ping'); 
emitter.emit('ping'); 

console.log(`Total calls: ${callCount}`);