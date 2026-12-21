import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openRegistrationStore, receiveRegistration } from './registration.mjs';
import { openTeacherApplicationStore, receiveTeacherApplication } from './teacher-applications.mjs';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const port = Number(process.env.PORT ?? 3000);
const siteOrigin = process.env.REGISTRATION_ORIGIN;
if (process.env.REGISTRATION_DB && !siteOrigin) {
  throw new Error('Set REGISTRATION_ORIGIN before enabling registration storage.');
}
const teacherOrigin = process.env.TEACHER_APPLICATION_ORIGIN;
if (process.env.TEACHER_APPLICATION_DB && !teacherOrigin) {
  throw new Error('Set TEACHER_APPLICATION_ORIGIN before enabling teacher application storage.');
}
const store = openRegistrationStore(process.env.REGISTRATION_DB, dist);
const teacherStore = openTeacherApplicationStore(process.env.TEACHER_APPLICATION_DB, dist);
const applications = new Map([
  ['/api/registration', [receiveRegistration, { store, siteOrigin }]],
  ['/api/teacher-application', [receiveTeacherApplication, { store: teacherStore, siteOrigin: teacherOrigin }]]
]);
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf'
};

createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }

  if (req.method === 'POST' && applications.has(path)) {
    const [receive, options] = applications.get(path);
    try {
      await receive(req, res, options);
    } catch {
      if (!res.headersSent) res.writeHead(500).end();
    }
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  const filePath = resolve(dist, '.' + (path.endsWith('/') ? path + 'index.html' : path));
  if (!filePath.startsWith(dist + sep)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const info = await stat(filePath);
    if (info.isDirectory()) {
      res.writeHead(308, { Location: encodeURI(path) + '/' }).end();
      return;
    }
    const contentType = contentTypes[extname(filePath)];
    if (!info.isFile() || !contentType) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType, 'Content-Length': info.size });
    if (req.method === 'HEAD') res.end();
    else createReadStream(filePath).on('error', () => res.destroy()).pipe(res);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, '0.0.0.0', () => console.log(`Open Maktab is available on port ${port}.`));
