import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { onRequest as registrationFunction } from '../functions/api/registration.js';
import { onRequest as teacherFunction } from '../functions/api/teacher-application.js';

const site = 'https://openmaktab.com';
const id = '00000000-0000-4000-8000-000000000001';
const family = {
  locale: 'en', age: '8', group: 'girl', language: 'urdu', level: 'letters', country: 'Testland',
  timeZone: 'Europe/London', availability: 'Saturday mornings', parentName: 'Test Parent',
  parentEmail: 'parent@example.com', consent: 'yes', requestId: id
};
const teacher = {
  locale: 'ur', name: 'Test Teacher', email: 'teacher@example.com', country: 'Testland', timeZone: 'Europe/London',
  availability: 'Evenings', languages: 'Urdu', experience: 'Line one\nLine two', consent: 'yes', requestId: id
};

// A stand-in for D1 with the same prepare/bind/run calls.
function database() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/0001_applications.sql', import.meta.url), 'utf8'));
  return {
    rows: (table) => db.prepare(`SELECT * FROM ${table}`).all(),
    prepare: (sql) => ({ bind: (...values) => ({ run: async () => db.prepare(sql).run(...values) }) })
  };
}

const open = (APPLICATIONS) => ({ APPLICATIONS, REGISTRATION_STATUS: 'open', TEACHER_APPLICATION_STATUS: 'open' });
const post = (handler, env, fields, headers = {}) => handler({ env, request: new Request(site + '/api/form', {
  method: 'POST', headers: { Origin: site, Accept: 'application/json', ...headers }, body: new URLSearchParams(fields)
}) });

test('saves a registration once when it is retried', async () => {
  const db = database();
  for (let i = 0; i < 2; i++) assert.equal((await post(registrationFunction, open(db), family)).status, 201);
  const rows = db.rows('applications');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].age, 8);
  assert.equal(rows[0].parent_email, 'parent@example.com');
  assert.equal(rows[0].consent_version, 'registration-v1');
});

test('saves a teacher application', async () => {
  const db = database();
  assert.equal((await post(teacherFunction, open(db), teacher)).status, 201);
  assert.equal(db.rows('teacher_applications')[0].experience, 'Line one\nLine two');
});

test('stays closed unless the switch says open', async () => {
  const db = database();
  for (const REGISTRATION_STATUS of [undefined, '', 'closed', 'true']) {
    const env = { APPLICATIONS: db, REGISTRATION_STATUS, TEACHER_APPLICATION_STATUS: 'open' };
    assert.equal((await post(registrationFunction, env, family)).status, 503);
    const status = await registrationFunction({ env, request: new Request(site + '/api/registration') });
    assert.deepEqual(await status.json(), { open: false });
  }
  assert.equal((await post(registrationFunction, { REGISTRATION_STATUS: 'open' }, family)).status, 503);
  assert.equal(db.rows('applications').length, 0);
});

test('rejects invalid, cross-site and oversized submissions', async () => {
  const db = database();
  const send = async (fields, headers) => (await post(registrationFunction, open(db), fields, headers)).status;
  for (const change of [{ age: '3' }, { age: '17' }, { consent: '' }, { parentEmail: 'nope' }, { group: 'x' }, { requestId: 'x' }]) {
    assert.equal(await send({ ...family, ...change }), 400, JSON.stringify(change));
  }
  assert.equal(await send(family, { Origin: 'https://example.com' }), 403);
  assert.equal(await send(family, { 'Sec-Fetch-Site': 'cross-site' }), 403);
  assert.equal(await send({ ...family, extra: 'x'.repeat(9000) }), 413);
  assert.equal(db.rows('applications').length, 0);
});

test('reports a database failure without claiming success', async () => {
  const broken = { prepare() { throw new Error('offline'); } };
  assert.equal((await post(registrationFunction, open(broken), family)).status, 503);
});

test('answers in the visitor’s language without JavaScript', async () => {
  const response = await post(registrationFunction, open(database()), { ...family, locale: 'de' }, { Accept: 'text/html' });
  assert.match(await response.text(), /Anfrage erhalten/);
});
