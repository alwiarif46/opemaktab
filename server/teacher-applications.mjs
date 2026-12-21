import { isEmail, openPrivateDatabase, receiveLocalizedApplication, requiredFields } from './application-core.mjs';
import { teacherApplication } from '../content/teacher-application.mjs';

export function openTeacherApplicationStore(filename, dist) {
  const db = openPrivateDatabase(filename, dist);
  if (!db) return null;
  db.exec(`
    CREATE TABLE IF NOT EXISTS teacher_applications (
      request_id TEXT PRIMARY KEY,
      received_at TEXT NOT NULL,
      locale TEXT NOT NULL,
      applicant_name TEXT NOT NULL,
      applicant_email TEXT NOT NULL,
      country TEXT NOT NULL,
      time_zone TEXT NOT NULL,
      availability TEXT NOT NULL,
      languages TEXT NOT NULL,
      experience TEXT NOT NULL,
      consent_version TEXT NOT NULL
    ) STRICT;
  `);
  const insert = db.prepare(`
    INSERT INTO teacher_applications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(request_id) DO NOTHING
  `);
  return (data) => insert.run(
    data.requestId, new Date().toISOString(), data.locale, data.name, data.email,
    data.country, data.timeZone, data.availability, data.languages, data.experience,
    'teacher-application-v1'
  );
}

function validateTeacherApplication(form) {
  const data = requiredFields(form, {
    name: 100, email: 254, country: 80, timeZone: 80, availability: 180,
    languages: 150, experience: 1200
  }, 'experience');
  return data && isEmail(data.email) ? data : null;
}

export function receiveTeacherApplication(req, res, options) {
  return receiveLocalizedApplication(req, res, {
    ...options, messages: teacherApplication, validate: validateTeacherApplication, maxBytes: 20000
  });
}
