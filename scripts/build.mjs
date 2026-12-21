import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { pages } from '../content/home.mjs';
import { donate, donatePage } from '../content/donate.mjs';
import { givingInformationPage } from '../content/giving-information.mjs';
import { refunds } from '../content/refunds.mjs';
import { donationThankYou } from '../content/donation-thank-you.mjs';
import { sponsorship } from '../content/sponsorship.mjs';
import { donationReports } from '../content/donation-reports.mjs';
import { learnPage } from '../content/learn.mjs';
import { learnQaidaPage } from '../content/learn-qaida.mjs';
import { classesPage, classIndex } from '../content/classes.mjs';
import { coursePage } from '../content/course-page.mjs';
import { quranClasses } from '../content/quran-classes.mjs';
import { qaidaClasses } from '../content/qaida-classes.mjs';
import { islamicStudiesClasses } from '../content/islamic-studies-classes.mjs';
import { girlsClasses } from '../content/girls-classes.mjs';
import { syllabusPage } from '../content/syllabus.mjs';
import { timetablePage } from '../content/timetable.mjs';
import { teachersPage } from '../content/teachers.mjs';
import { teach, teachPage } from '../content/teach.mjs';
import { teacherApplicationPage } from '../content/teacher-application.mjs';
import { about, aboutPage } from '../content/about.mjs';
import { maktab, maktabPage } from '../content/maktab.mjs';
import { faq, faqPage } from '../content/faq.mjs';
import { germanLanding, germanPath } from '../content/german-landing.mjs';
import { paragraphGuide } from './editorial.mjs';
import { structuredData, writeSearchFiles } from './search.mjs';
import { registration, registrationPage } from '../content/join.mjs';
import { placementPage } from '../content/placement.mjs';
import { waitingListPage } from '../content/waiting-list.mjs';
import { howItWorks } from '../content/how-it-works.mjs';
import { whyFree } from '../content/why-free.mjs';
import { childSafety } from '../content/child-safety.mjs';
import { contact } from '../content/contact.mjs';
import { privacy } from '../content/privacy.mjs';
import { terms } from '../content/terms.mjs';
import { informationPage } from './information.mjs';

const output = new URL('../dist/', import.meta.url);
const publicFiles = new URL('../public/', import.meta.url);
const origin = 'https://openmaktab.com';
const languages = {
  en: { name: 'English', prefix: '', direction: 'ltr' },
  ur: { name: 'اردو', prefix: '/ur', direction: 'rtl' },
  hi: { name: 'हिन्दी', prefix: '/hi', direction: 'ltr' }
};

const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const pathFor = (language, path = '/') => languages[language].prefix + path;
const link = (href, label, type = '') => `<a href="${escape(href)}"${type ? ` class="${type}"` : ''}>${escape(label)}</a>`;

function section({ id, title, paragraphs, list }) {
  return `<section class="reading-section" id="${id}">
    <h2>${escape(title)}</h2>
    ${paragraphs.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}
    ${list ? `<ul>${list.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>` : ''}
  </section>`;
}

function homepage(language, copy) {
  return `
    <section class="hero wrap" aria-labelledby="page-title">
      <div class="hero-copy">
        <p class="kicker">${escape(copy.kicker)}</p>
        <h1 id="page-title">${escape(copy.headline)} <em>${escape(copy.headlineAccent)}</em></h1>
        <p class="intro">${escape(copy.intro)}</p>
        <div class="actions">
          ${link('#lessons', copy.browse, 'button')}
          ${link(pathFor(language, '/join/'), copy.join, 'text-link')}
        </div>
      </div>
      <figure><img src="/assets/reading-stand.webp" width="1448" height="1086" alt="" fetchpriority="high"></figure>
    </section>
    <section class="resources wrap" id="lessons">
      <h2>${escape(copy.resources)}</h2>
      <div class="resource-grid">
        ${copy.cards.map(({ label, title, description }) => `<details><summary>
          <small>${escape(label)}</small><strong>${escape(title)}</strong>
        </summary><p>${escape(description)}</p></details>`).join('')}
      </div>
    </section>
    <div class="wrap longform">
      <aside class="contents jump-menu" aria-label="${escape(copy.contents)}">
        <h2>${escape(copy.contents)}</h2>
        <ul class="jump-list">${[...copy.sections, { id: 'questions', title: copy.questions }].map(({ id, title }) => `<li><a href="#${id}" class="jump-link">${escape(title)}<span aria-hidden="true">↓</span></a></li>`).join('')}</ul>
      </aside>
      <div>
        ${copy.sections.map(section).join('')}
        <section id="questions" class="reading-section">
          <h2>${escape(copy.questions)}</h2>
          ${copy.faq.map(([question, answer]) => `<details><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join('')}
        </section>
        <section class="join-panel" id="join">
          <h2>${escape(copy.join)}</h2>
          <p>${escape(copy.launch)}</p>
          ${link(pathFor(language, '/join/'), copy.join, 'button')}
        </section>
      </div>
    </div>`;
}

function page(language, path, copy, body) {
  const home = pages[language];
  const { direction } = languages[language];
  return `<!doctype html>
<html lang="${language}" dir="${direction}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(copy.title)}</title>
  <meta name="description" content="${escape(copy.description)}">
  ${copy.noindex ? '<meta name="robots" content="noindex">' : ''}
  <link rel="canonical" href="${origin + pathFor(language, path)}">
  ${Object.keys(languages).map((locale) => `<link rel="alternate" hreflang="${locale}" href="${origin + pathFor(locale, path)}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${origin + path}">
  <link rel="stylesheet" href="/assets/site.css">
  <link rel="stylesheet" href="/assets/editorial.css">
  ${(path.startsWith('/classes/') || path.startsWith('/donate/') || path.startsWith('/learn/') || ['/timetable/', '/teachers/', '/teach/', '/about/', '/refunds/', '/learn/'].includes(path)) ? '<link rel="stylesheet" href="/assets/classes.css">' : ''}
  ${path === '/syllabus/' ? '<link rel="stylesheet" href="/assets/syllabus.css">' : ''}
  <script type="application/ld+json">${structuredData(path, origin + pathFor(language, path), copy.title)}</script>
</head>
<body>
  ${link('#main', home.skip, 'skip')}
  <header class="site-header wrap">
    <a class="brand" href="${pathFor(language)}"><span class="book-mark" aria-hidden="true"></span><span>Open Maktab</span></a>
    <nav class="site-nav" aria-label="${escape(home.navigation)}">
      ${link(pathFor(language, '/learn/'), home.browse)}
      ${link(pathFor(language, '/classes/'), classIndex[language].classes)}
      ${link(pathFor(language, '/how-it-works/'), home.how)}
      ${link(pathFor(language, '/child-safety/'), home.safety)}
      ${link(pathFor(language, '/donate/'), donate[language].nav)}
    </nav>
    ${link(pathFor(language, '/join/'), home.join, 'button header-join')}
  </header>
  <main id="main">${body}${path === '/faq/' ? '' : paragraphGuide(path, language, escape)}</main>
  <footer class="footer wrap">
    <div><strong>Open Maktab</strong><p>${escape(home.nonprofit)} · ${link(pathFor(language, '/why-free/'), whyFree[language].heading)}</p>${link(pathFor(language, '/faq/'), faq[language].heading)} · ${link(pathFor(language, '/about/'), about[language].heading)} · ${link(pathFor(language, '/what-is-a-maktab/'), maktab[language].heading)} · ${link(pathFor(language, '/contact/'), contact[language].heading)} · ${link(pathFor(language, '/teach/'), teach[language].heading)} · ${link(pathFor(language, '/privacy/'), privacy[language].heading)} · ${link(pathFor(language, '/terms/'), terms[language].heading)}</div>
    <nav class="language-nav" aria-label="${escape(home.languages)}">
      ${Object.entries(languages).map(([locale, { name }]) => `<a href="${pathFor(locale, path)}" lang="${locale}" hreflang="${locale}"${locale === language ? ' aria-current="page"' : ''}>${name}</a>`).join('')}
    </nav>
    ${path === '/' ? '<a href="/de/" lang="de">Deutsch</a>' : ''}
  </footer>
</body>
</html>
`;
}

await rm(output, { recursive: true, force: true });
await cp(publicFiles, output, { recursive: true });
const indexedUrls = [];
for (const [language, copy] of Object.entries(pages)) {
  const localizedPages = [
    ['/', copy, homepage(language, copy)],
    ['/join/', registration[language], registrationPage(language, registration[language], pathFor, escape)],
    ['/placement-test/', ...placementPage(language, pathFor, escape)],
    ['/waiting-list/', ...waitingListPage(language, pathFor, escape)],
    ['/how-it-works/', howItWorks[language], informationPage(language, howItWorks[language], pathFor, escape)],
    ['/why-free/', whyFree[language], informationPage(language, whyFree[language], pathFor, escape)],
    ['/child-safety/', childSafety[language], informationPage(language, childSafety[language], pathFor, escape)],
    ['/contact/', contact[language], informationPage(language, contact[language], pathFor, escape)],
    ['/privacy/', privacy[language], informationPage(language, privacy[language], pathFor, escape)],
    ['/terms/', terms[language], informationPage(language, terms[language], pathFor, escape)],
    ['/classes/', ...classesPage(language, pathFor, escape, ['quran', 'noorani-qaida', 'islamic-studies', 'girls'])],
    ['/classes/quran/', ...coursePage(language, quranClasses[language], pathFor, escape)],
    ['/classes/noorani-qaida/', ...coursePage(language, qaidaClasses[language], pathFor, escape)],
    ['/classes/islamic-studies/', ...coursePage(language, islamicStudiesClasses[language], pathFor, escape)],
    ['/classes/girls/', ...coursePage(language, girlsClasses[language], pathFor, escape)],
    ['/syllabus/', ...syllabusPage(language, pathFor, escape)],
    ['/timetable/', ...timetablePage(language, pathFor, escape)],
    ['/teachers/', ...teachersPage(language, pathFor, escape)],
    ['/teach/', ...teachPage(language, pathFor, escape)],
    ['/teach/apply/', ...teacherApplicationPage(language, escape)],
    ['/about/', ...aboutPage(language, pathFor, escape)],
    ['/what-is-a-maktab/', ...maktabPage(language, pathFor, escape)],
    ['/faq/', ...faqPage(language, pathFor, escape)],
    ['/donate/', ...donatePage(language, pathFor, escape)],
    ['/refunds/', ...givingInformationPage(language, refunds[language], pathFor, escape)],
    ['/donate/thank-you/', ...givingInformationPage(language, donationThankYou[language], pathFor, escape)],
    ['/donate/sponsor-a-class/', ...givingInformationPage(language, sponsorship[language], pathFor, escape)],
    ['/donate/where-it-goes/', ...givingInformationPage(language, donationReports[language], pathFor, escape)],
    ['/learn/', ...learnPage(language, pathFor, escape)],
    ['/learn/noorani-qaida/', ...learnQaidaPage(language, pathFor, escape)]
  ];
  for (const [path, metadata, body] of localizedPages) {
    if (!metadata.noindex) indexedUrls.push(origin + pathFor(language, path));
    const directory = new URL('.' + pathFor(language, path), output);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), page(language, path, metadata, body));
  }
}
const germanDirectory = new URL('.' + germanPath, output);
await mkdir(germanDirectory, { recursive: true });
await writeFile(new URL('index.html', germanDirectory), germanLanding(origin, paragraphGuide, structuredData, escape));
indexedUrls.push(origin + germanPath);
await writeSearchFiles(output, indexedUrls);
console.log('Built the English, Urdu and Hindi pages in dist/.');
