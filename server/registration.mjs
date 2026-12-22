import { isEmail, requiredFields } from './application-core.mjs';
import { registration } from '../content/join.mjs';

const groups = new Set(['boy', 'girl']);
const languages = new Set(['english', 'urdu', 'hindi', 'german']);
const levels = new Set(['beginner', 'letters', 'words', 'ayah']);

function validate(form) {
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

export const parentRegistration = {
  messages: registration,
  validate,
  insert: `
    INSERT INTO applications VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(request_id) DO NOTHING
  `,
  values: (data) => [
    data.requestId, data.receivedAt, data.locale, data.age, data.group,
    data.language, data.level, data.country, data.timeZone, data.availability,
    data.parentName, data.parentEmail, 'registration-v1'
  ]
};
