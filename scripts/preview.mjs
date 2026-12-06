import './build.mjs';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../_site/', import.meta.url));
const port = Number(process.argv[2] || 4173);
const prefix = process.argv[3] || '/';
const types = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.json':'application/json', '.jsonl':'application/x-ndjson',
  '.csv':'text/csv; charset=utf-8', '.mp4':'video/mp4', '.webp':'image/webp',
  '.svg':'image/svg+xml', '.xml':'application/xml', '.txt':'text/plain'
};

createServer(async (req,res) => {
  try {
    const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const selectedPrefix = path.startsWith(prefix) ? prefix : '/';
    let file = resolve(root, '.' + '/' + path.slice(selectedPrefix.length));
    if ((file + sep).startsWith(root) === false) {
      res.writeHead(403).end();
      return;
    }
    let info = await stat(file).catch(() => null);
    if (info?.isDirectory()) {
      file = resolve(file,'index.html');
      info = await stat(file).catch(() => null);
    }
    const code = info?.isFile() ? 200 : 404;
    if (code === 404) {
      file = resolve(root,'404.html');
      info = await stat(file);
    }
    const headers = { 'Content-Type':types[extname(file)] || 'application/octet-stream',
      'Content-Length': info.size, 'Accept-Ranges':'bytes' };
    const range = code === 200 && req.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
    let start = 0;
    let end = info.size-1;
    if (range && (range[1] || range[2])) {
      start = range[1] ? Number(range[1]) : Math.max(0,info.size-Number(range[2]));
      end = range[1] && range[2] ? Math.min(end, Number(range[2])) : end;
      if (start > end || start >= info.size) {
        res.writeHead(416,{'Content-Range':`bytes */${info.size}`}).end();
        return;
      }
      headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
      headers['Content-Length'] = end-start+1;
    }
    res.writeHead(headers['Content-Range'] ? 206 : code,headers);
    if (req.method === 'HEAD' || !info.size) res.end();
    else {
      const stream = createReadStream(file, { start,end });
      res.on('close', () => stream.destroy());
      stream.pipe(res);
    }
  } catch {
    if (!res.headersSent) res.writeHead(400);
    res.end();
  }
}).listen(port, '127.0.0.1', () => console.log(`ChemClaw preview: http://127.0.0.1:${port}${prefix}`));
