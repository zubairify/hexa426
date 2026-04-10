const http = require('node:http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain'});

    res.end('Hello Http Client');
});

server.listen(9000, 'localhost', () => {
    console.log('Server running on port 9000');
});
