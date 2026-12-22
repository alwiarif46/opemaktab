import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { resolve, sep } from 'node:path';

export function openPrivateDatabase(filename, dist) {
  if (!filename) return null;
  const databasePath = resolve(filename);
  if (databasePath === dist || databasePath.startsWith(dist + sep)) {
    throw new Error('Application databases must be outside dist/.');
  }
  process.umask(0o077);
  const db = new DatabaseSync(databasePath);
  db.exec('PRAGMA busy_timeout = 5000');
  return db;
}

export function requiredFields(form, limits, multiline) {
  const data = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = form.get(key)?.trim();
    const controls = multiline === key ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u : /[\u0000-\u001f\u007f]/u;
    if (!value || value.length > max || controls.test(value)) return null;
    data[key] = value;
  }
  return data;
}

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(value);

export async function receiveLocalizedApplication(req, res, {
  messages, siteOrigin, validate, store, maxBytes = 8192
}) {
  let locale = 'en';
  const respond = (status, field) => {
    const wantsJson = req.headers.accept?.includes('application/json');
    res.writeHead(status, {
      'Content-Type': wantsJson ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(wantsJson ? JSON.stringify({ status: field }) : messages[locale][field]);
  };

  if (!req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) {
    respond(400, 'invalid');
    return;
  }
  if (req.headers['sec-fetch-site'] === 'cross-site' || (siteOrigin && req.headers.origin !== siteOrigin)) {
    respond(403, 'invalid');
    return;
  }

  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size <= maxBytes) chunks.push(chunk);
  }
  if (size > maxBytes) {
    respond(413, 'invalid');
    return;
  }
  const form = new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
  if (Object.hasOwn(messages, form.get('locale'))) locale = form.get('locale');
  const data = validate(form);
  const requestId = form.get('requestId');
  if (!data || form.get('consent') !== 'yes' ||
      (requestId && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(requestId))) {
    respond(400, 'invalid');
    return;
  }
  if (!store) {
    respond(503, 'unavailable');
    return;
  }
  try {
    store({ ...data, locale, requestId: requestId || randomUUID() });
    respond(201, 'success');
  } catch {
    console.error('The application store could not save a submission.');
    respond(503, 'unavailable');
  }
}
