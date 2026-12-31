#!/usr/bin/env node
// 本地预览 dist/：node build/serve.mjs [--port 4173] [--dir dist]
// 预览 Cloudflare Pages 的静态重定向、目录首页和 404 页。

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const port = Number(arg('--port', 4173));
const dir = path.resolve(ROOT, arg('--dir', 'dist'));

const rules = path.join(dir, '_redirects');
const redirects = new Map();
if (fs.existsSync(rules)) {
  for (const line of fs.readFileSync(rules, 'utf8').split('\n')) {
    const [from, to, status] = line.trim().split(/\s+/);
    if (status === '301') redirects.set(from, to);
  }
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function send(res, status, file) {
  res.writeHead(status, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    let p;
    try {
      p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (redirects.has(p)) {
      res.writeHead(301, { location: redirects.get(p) }).end();
      return;
    }
    const file = path.join(dir, p);
    if (!file.startsWith(dir)) {
      res.writeHead(403).end();
      return;
    }
    let stat = fs.statSync(file, { throwIfNoEntry: false });
    if (stat?.isDirectory()) {
      if (!p.endsWith('/')) {
        res.writeHead(301, { location: `${p}/` }).end();
        return;
      }
      const index = path.join(file, 'index.html');
      stat = fs.statSync(index, { throwIfNoEntry: false });
      if (stat) return send(res, 200, index);
    } else if (stat) {
      return send(res, 200, file);
    }
    const notFound = path.join(dir, '404.html');
    if (fs.existsSync(notFound)) return send(res, 404, notFound);
    res.writeHead(404).end('not found');
  })
  .listen(port, '127.0.0.1', () => console.log(`serving ${path.relative(process.cwd(), dir) || dir} at http://127.0.0.1:${port}/`));
