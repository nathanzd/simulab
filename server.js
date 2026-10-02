import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listSimulados, getSimulado, saveSimulado } from './lib/simulados.js';
import { listCertifiers, addCertifier } from './lib/certifiers.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, 'public');
const LIB = path.join(__dirname, 'lib');
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function safePath(base, rel) {
  const target = path.resolve(base, rel);
  if (target !== base && !target.startsWith(base + path.sep)) return null;
  return target;
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => {
      chunks.push(c);
      if (Buffer.concat(chunks).length > 10 * 1024 * 1024) {
        reject(new Error('payload muito grande'));
        req.destroy();
      }
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let p = decodeURIComponent(url.pathname);

  /* ---- API ---- */

  if (p === '/api/certifiers' && req.method === 'GET') {
    json(res, 200, listCertifiers());
    return;
  }

  if (p === '/api/certifiers' && req.method === 'POST') {
    try {
      const body = await readBody(req);
      const data = JSON.parse(body || '{}');
      const entry = addCertifier({ name: data.name, color: data.color });
      json(res, 201, entry);
    } catch (err) {
      json(res, 400, { error: String(err.message || 'erro') });
    }
    return;
  }

  if (p === '/api/simulados' && req.method === 'GET') {
    json(res, 200, listSimulados());
    return;
  }

  if (p === '/api/simulados' && req.method === 'POST') {
    try {
      const body = await readBody(req);
      const data = JSON.parse(body);
      const out = saveSimulado(data);
      if (!out.ok) {
        json(res, 400, { errors: out.errors });
        return;
      }
      json(res, 201, out);
    } catch (err) {
      json(res, 400, { error: String(err.message || 'JSON invalido.') });
    }
    return;
  }

  if (p.startsWith('/api/simulados/') && req.method === 'GET') {
    const id = p.slice('/api/simulados/'.length);
    const data = getSimulado(id);
    if (!data) {
      json(res, 404, { error: 'simulado nao encontrado' });
      return;
    }
    json(res, 200, data);
    return;
  }

  /* ---- arquivos ---- */

  if (p.startsWith('/lib/')) {
    const rel = p.slice('/lib/'.length).replace(/^\/+/, '');
    const fp = safePath(LIB, rel);
    if (!fp || !fs.existsSync(fp) || !fs.statSync(fp).isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Nao encontrado');
      return;
    }
    const ext = path.extname(fp).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(fp).pipe(res);
    return;
  }

  if (p === '/' || p === '') p = '/index.html';
  p = p.replace(/^\/+/, '');
  const fp = safePath(PUBLIC, p);
  if (!fp || !fs.existsSync(fp) || !fs.statSync(fp).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Nao encontrado');
    return;
  }
  const ext = path.extname(fp).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Simulab rodando em http://localhost:${PORT}`);
  console.log('Pressione Ctrl+C para parar.');
});