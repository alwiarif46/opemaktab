# Open Maktab

The site builds static English, Urdu and Hindi pages. With Node.js 22.13 or later, run `npm run build` and then `npm run preview`. The preview listens on port 3000 by default. The generated files are in `dist/`.

## Registration

Registration uses the Node server and is disabled unless both `REGISTRATION_DB` and `REGISTRATION_ORIGIN` are set. Configure the origin to exactly match the HTTPS site origin, and put the SQLite database on private persistent storage outside `dist/`. Never commit the database or place it in a public serving directory.

A successful request saves a pending application and displays a confirmation. A parent’s email, consent, and scheduling details are visible to staff who have authorized access to the database. Before enabling public registration, confirm the privacy notice, access and retention arrangements, and the process for reviewing applications and emailing families.
