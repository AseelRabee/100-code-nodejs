const b64 = Buffer.from('Hello').toString('base64');
const utf = Buffer.from(b64, 'base64').toString('utf8');
console.log(b64, utf);