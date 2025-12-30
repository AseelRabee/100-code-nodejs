const http = require('http');

http.createServer((req, res) => {
    req.url === '/hello' ? 
        res.end('Hello') : 
        res.writeHead(404).end('404');
}).listen(3000, () => console.log('Ready'));