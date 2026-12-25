# Open Maktab

The site builds static English, Urdu and Hindi pages. With Node.js 22.13 or later, run `npm run build` and then `npm run preview`. The preview listens on port 3000 by default. The generated files are in `dist/`.

## Hosting

Cloudflare Pages builds `main` with `npm run build` and serves `dist/` at https://openmaktab.com. Every merge to `main` goes live. The two application forms run as Pages Functions from `functions/api/` and save to the D1 database bound as `APPLICATIONS`. Create its tables with the SQL in `migrations/`.

## Opening and closing the forms

Both forms are closed by default. On Cloudflare Pages, set these production variables to `open`, then redeploy. Any other value closes the form.

| Variable | Form |
| --- | --- |
| `REGISTRATION_STATUS` | Parent registration |
| `TEACHER_APPLICATION_STATUS` | Teacher applications |

Before opening registration, confirm the privacy notice, access and retention arrangements, and the process for reviewing applications and emailing families. Before opening teacher applications, confirm the same for recruitment. References and sensitive screening evidence require a separate approved process.

Saved applications are visible to anyone with access to the D1 database. The site does not send an email when one arrives.

## Running the forms locally

The Node server (`npm run preview`) can store applications in SQLite. Set `REGISTRATION_DB` and `REGISTRATION_ORIGIN`, or `TEACHER_APPLICATION_DB` and `TEACHER_APPLICATION_ORIGIN`. The origin must exactly match the address in the browser. Keep database files outside `dist/` and never commit them.

Run the tests with `npm test`.

## Search files

`scripts/search.mjs` writes the link previews, page data, sitemap, robots.txt and llms.txt. `public/0c0a638c3315012fd06bbdd9a72330e5.txt` proves to Bing's IndexNow service that a list of changed pages comes from this site. The key in it is public by design. `public/_headers` tells browsers how long to keep pictures and PDFs, so give a replaced picture a new file name.
