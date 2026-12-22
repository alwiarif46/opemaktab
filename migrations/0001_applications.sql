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
