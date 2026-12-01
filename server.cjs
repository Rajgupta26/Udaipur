const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const root = path.join(__dirname, 'dist');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.mp3':'audio/mpeg','.m4a':'audio/mp4'};
const compressible = new Set(['.html','.css','.js','.svg']);
http.createServer((req,res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch { res.writeHead(400); return res.end('Bad request'); }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file,(error,data) => {
    if(error) {res.writeHead(404);return res.end('Not found');}
    const ext = path.extname(file);
    const headers = {'Content-Type':types[ext] || 'application/octet-stream','Cache-Control':ext === '.html' ? 'no-cache' : 'public, max-age=3600'};
    if (compressible.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      headers['Content-Encoding'] = 'gzip';
      return zlib.gzip(data, (err, gz) => { headers['Content-Length'] = (err ? data : gz).length; res.writeHead(200, headers); res.end(err ? data : gz); });
    }
    const range = req.headers.range;
    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : data.length - 1;
      const chunk = data.slice(start, end + 1);
      headers['Content-Range'] = `bytes ${start}-${end}/${data.length}`;
      headers['Accept-Ranges'] = 'bytes';
      headers['Content-Length'] = chunk.length;
      res.writeHead(206, headers);
      return res.end(chunk);
    }
    headers['Accept-Ranges'] = 'bytes';
    headers['Content-Length'] = data.length;
    res.writeHead(200, headers);
    res.end(data);
  });
}).listen(Number(process.env.PORT) || 3000,'127.0.0.1',() => console.log('Invitation ready at http://localhost:' + (process.env.PORT || 3000)));
