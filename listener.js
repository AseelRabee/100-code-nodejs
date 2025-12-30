import { EventEmitter } from 'events';

const emitter = new EventEmitter();

function log1() {
    console.log('Listener 1 executed');
}

function log2() {
    console.log('Listener 2 executed');
}

emitter.on('test', log1);
emitter.on('test', log2);

console.log('With both listeners:');
emitter.emit('test'); 

emitter.off('test', log2); 

console.log('\nAfter removing log2:');
emitter.emit('test'); 