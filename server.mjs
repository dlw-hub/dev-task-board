import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const assets = new Map([['/', ['index.html', 'text/html; charset=utf-8']], ['/app.mjs', ['app.mjs', 'text/javascript; charset=utf-8']], ['/board.mjs', ['board.mjs', 'text/javascript; charset=utf-8']], ['/style.css', ['style.css', 'text/css; charset=utf-8']]]);
const port = Number(process.env.PORT || 3000);
createServer(async (req, res) => {
  const asset = assets.get(req.url);
  if (!asset || req.method !== 'GET') { res.writeHead(404); return res.end('Not found'); }
  try {
    const body = await readFile(new URL(asset[0], import.meta.url));
    res.writeHead(200, {'Content-Type': asset[1], 'X-Content-Type-Options': 'nosniff'});
    res.end(body);
  } catch { res.writeHead(500); res.end('Unable to load asset'); }
}).listen(port, '127.0.0.1', () => console.log(`Task board: http://localhost:${port}`));
