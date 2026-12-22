import { isEmail, requiredFields } from './application-core.mjs';
import { teacherApplication } from '../content/teacher-application.mjs';

function validate(form) {
  const data = requiredFields(form, {
    name: 100, email: 254, country: 80, timeZone: 80, availability: 180,
    languages: 150, experience: 1200
  }, 'experience');
  return data && isEmail(data.email) ? data : null;
}

export const teacherApplications = {
  messages: teacherApplication,
  validate,
  maxBytes: 20000,
  insert: `
    INSERT INTO teacher_applications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(request_id) DO NOTHING
  `,
  values: (data) => [
    data.requestId, data.receivedAt, data.locale, data.name, data.email,
    data.country, data.timeZone, data.availability, data.languages, data.experience,
    'teacher-application-v1'
  ]
};
