import http from 'http';

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
    });
    
    res.end(JSON.stringify({ status: 'ok' }));
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});