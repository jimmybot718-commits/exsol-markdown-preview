const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3007;

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
        const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
        return;
    }

    res.writeHead(404);
    res.end('Not found');
});

server.listen(PORT, () => {
    console.log(`📝 ExSol Markdown Preview running on http://localhost:${PORT}`);
});
