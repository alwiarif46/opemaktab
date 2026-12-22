import { readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const schema = new URL('../migrations/0001_applications.sql', import.meta.url);

export function openSqliteStore(filename, dist, application) {
  if (!filename) return null;
  const databasePath = resolve(filename);
  if (databasePath === dist || databasePath.startsWith(dist + sep)) {
    throw new Error('Application databases must be outside dist/.');
  }
  process.umask(0o077);
  const db = new DatabaseSync(databasePath);
  db.exec('PRAGMA busy_timeout = 5000');
  db.exec(readFileSync(schema, 'utf8'));
  const insert = db.prepare(application.insert);
  return (data) => insert.run(...application.values(data));
}
