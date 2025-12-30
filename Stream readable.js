const fs = require('fs');

const stream = fs.createReadStream('input.txt', 'utf8');
let lineCount = 0;

stream.on('data', chunk => {
    lineCount += (chunk.match(/\n/g) || []).length;
});

stream.on('end', () => {
    console.log(`Total lines: ${lineCount + 1}`);
});

stream.on('error', err => {
    console.error('Error:', err.message);
});