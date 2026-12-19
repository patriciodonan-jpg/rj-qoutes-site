// Local development server that mimics what Vercel does for this static site:
// serves files from the project root with clean URLs (/admin -> admin.html),
// applies vercel.json headers, and runs the Node functions in /api.
// Production deploys do not use this file (see .vercelignore).
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 3000;
const config = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
};
const BLOCKED = new Set(['.env', '.git', 'node_modules', 'scripts', 'api']);

function applyConfigHeaders(pathname, res) {
  for (const rule of config.headers || []) {
    if (rule.source === pathname) rule.headers.forEach((h) => res.setHeader(h.key, h.value));
  }
}

function addVercelHelpers(res) {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (data) => {
    if (!res.getHeader('Content-Type')) res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));
    return res;
  };
  res.send = (data) => {
    if (typeof data === 'object' && !Buffer.isBuffer(data)) return res.json(data);
    res.end(data);
    return res;
  };
  return res;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > 1_000_000) { reject(new Error('Body too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function handleApi(name, req, res) {
  if (!/^[a-z0-9-]+$/i.test(name) || name.startsWith('_')) return notFound(res);
  const file = path.join(ROOT, 'api', name + '.js');
  if (!fs.existsSync(file)) return notFound(res);

  delete require.cache[require.resolve(file)];
  Object.keys(require.cache).forEach((k) => { if (k.startsWith(path.join(ROOT, 'api'))) delete require.cache[k]; });
  const handler = require(file);

  const raw = await readBody(req);
  const type = String(req.headers['content-type'] || '');
  req.body = raw;
  if (type.includes('application/json') && raw) {
    try { req.body = JSON.parse(raw); } catch { req.body = raw; }
  }
  await handler(req, addVercelHelpers(res));
}

function notFound(res) {
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Not found');
}

function resolveStatic(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.some((s) => s.startsWith('.') || BLOCKED.has(s))) return null;
  const base = path.join(ROOT, ...segments);
  if (!base.startsWith(ROOT)) return null;
  const candidates = pathname.endsWith('/') || segments.length === 0
    ? [path.join(base, 'index.html')]
    : [base, base + '.html', path.join(base, 'index.html')];
  return candidates.find((f) => fs.existsSync(f) && fs.statSync(f).isFile()) || null;
}

const server = http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    const decoded = decodeURIComponent(pathname);
    applyConfigHeaders(decoded, res);

    if (decoded.startsWith('/api/')) return await handleApi(decoded.slice(5).replace(/\/$/, ''), req, res);

    if (config.cleanUrls && decoded.endsWith('.html')) {
      res.statusCode = 308;
      res.setHeader('Location', decoded.replace(/(index)?\.html$/, ''));
      return res.end();
    }

    const file = resolveStatic(decoded);
    if (!file) return notFound(res);
    res.setHeader('Content-Type', TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  } catch (err) {
    console.error('dev-server error:', err);
    if (!res.headersSent) res.statusCode = 500;
    res.end('Internal error');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`R.J QUOTES dev server running at http://localhost:${PORT}`);
});
