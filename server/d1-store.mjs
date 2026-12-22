// An application form is open only when its switch is exactly "open" and the
// APPLICATIONS database is bound.
export function openD1Store(database, status, application) {
  if (status !== 'open' || !database) return null;
  return (data) => database.prepare(application.insert).bind(...application.values(data)).run();
}
