import { isEmail, openPrivateDatabase, receiveLocalizedApplication, requiredFields } from './application-core.mjs';
import { registration } from '../content/join.mjs';

const groups = new Set(['boy', 'girl']);
const languages = new Set(['english', 'urdu', 'hindi', 'german']);
const levels = new Set(['beginner', 'letters', 'words', 'ayah']);

export function openRegistrationStore(filename, dist) {
  const db = openPrivateDatabase(filename, dist);
  if (!db) return null;
  db.exec(`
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

function validateRegistration(form) {
  const data = requiredFields(form, {
    age: 2, group: 4, language: 7, level: 8, country: 80, timeZone: 80,
    availability: 180, parentName: 100, parentEmail: 254
  });
  if (!data) return null;
  data.age = Number(data.age);
  if (!Number.isInteger(data.age) || data.age < 4 || data.age > 16 ||
      !groups.has(data.group) || !languages.has(data.language) || !levels.has(data.level) ||
      !isEmail(data.parentEmail)) return null;
  return data;
}

export function receiveRegistration(req, res, options) {
  return receiveLocalizedApplication(req, res, {
    ...options, messages: registration, validate: validateRegistration
  });
}
