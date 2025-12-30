import { URL } from 'url';

const urlString = 'https://example.com/api?x=10&y=test';
const url = new URL(urlString);

console.log('x:', url.searchParams.get('x'));
console.log('y:', url.searchParams.get('y'));