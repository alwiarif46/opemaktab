import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { resolve, sep } from 'node:path';
import { registration } from '../content/join.mjs';

const groups = new Set(['boy', 'girl']);
const languages = new Set(['english', 'urdu', 'hindi', 'german']);
const levels = new Set(['beginner', 'letters', 'words', 'ayah']);

export function openRegistrationStore(filename, dist) {
  if (!filename) return null;
  const databasePath = resolve(filename);
  if (databasePath === dist || databasePath.startsWith(dist + sep)) {
    throw new Error('The registration database must be outside dist/.');
  }

  process.umask(0o077);
  const db = new DatabaseSync(databasePath);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS applications (
      request_id TEXT PRIMARY KEY,
      received_at TEXT NOT NULL,
      locale TEXT NOT NULL,
      age INTEGER NOT NULL,
      class_group TEXT NOT NULL,
      teaching_language TEXT NOT NULL,
      reading_level TEXT NOT NULL,
      country TEXT NOT NULL,
      time_zone TEXT NOT NULL,
      availability TEXT NOT NULL,
      parent_name TEXT NOT NULL,
      parent_email TEXT NOT NULL,
      consent_version TEXT NOT NULL
    ) STRICT;
  `);
  const insert = db.prepare(`
    INSERT INTO applications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(request_id) DO NOTHING
  `);
  return (data) => insert.run(
    data.requestId, new Date().toISOString(), data.locale, data.age, data.group,
    data.language, data.level, data.country, data.timeZone, data.availability,
    data.parentName, data.parentEmail, 'registration-v1'
  );
}

export async function receiveRegistration(req, res, { store, siteOrigin }) {
  let locale = 'en';
  const respond = (status, field) => {
    const json = req.headers.accept?.includes('application/json');
    res.writeHead(status, {
      'Content-Type': json ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(json ? JSON.stringify({ status: field }) : registration[locale][field]);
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
    if (size <= 8192) chunks.push(chunk);
  }
  if (size > 8192) {
    respond(413, 'invalid');
    return;
  }
  const form = new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
  if (Object.hasOwn(registration, form.get('locale'))) locale = form.get('locale');

  const data = { locale };
  for (const [key, max] of Object.entries({
    age: 2, group: 4, language: 7, level: 8, country: 80, timeZone: 80,
    availability: 180, parentName: 100, parentEmail: 254
  })) {
    const value = form.get(key)?.trim();
    if (!value || value.length > max || /[\u0000-\u001f\u007f]/u.test(value)) {
      respond(400, 'invalid');
      return;
    }
    data[key] = value;
  }
  data.age = Number(data.age);
  const requestId = form.get('requestId');
  if (!Number.isInteger(data.age) || data.age < 4 || data.age > 16 ||
      !groups.has(data.group) || !languages.has(data.language) || !levels.has(data.level) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(data.parentEmail) || form.get('consent') !== 'yes' ||
      (requestId && !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(requestId))) {
    respond(400, 'invalid');
    return;
  }
  data.requestId = requestId || randomUUID();

  if (!store) {
    respond(503, 'unavailable');
    return;
  }
  try {
    store(data);
    respond(201, 'success');
  } catch {
    console.error('The registration store could not save an application.');
    respond(503, 'unavailable');
  }
}
