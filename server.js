const http = require('http');
const fs = require('fs');
const path = require('path');

const HOST = '127.0.0.1';
const PORT = process.env.PORT || 5050;

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
};

http
  .createServer((req, res) => {
    const file = files[req.url.split('?')[0]];
    if (!file) {
      res.writeHead(404);
      return res.end('Not found');
    }
    res.writeHead(200, { 'Content-Type': file[1] });
    res.end(fs.readFileSync(path.join(__dirname, 'public', file[0])));
  })
  .listen(PORT, HOST, () => console.log(`http://${HOST}:${PORT}`));
