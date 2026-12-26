import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { pages } from '../content/home.mjs';
import { footerLabels, siteFooter } from '../content/site-footer.mjs';
import { donate, donatePage } from '../content/donate.mjs';
import { givingInformationPage } from '../content/giving-information.mjs';
import { refunds } from '../content/refunds.mjs';
import { donationThankYou } from '../content/donation-thank-you.mjs';
import { sponsorship } from '../content/sponsorship.mjs';
import { donationReports } from '../content/donation-reports.mjs';
import { sadaqahJariyahPage } from '../content/sadaqah-jariyah.mjs';
import { quizPage, quizPath } from '../content/quiz-page.mjs';
import { islamicMonthsQuiz } from '../content/quiz-islamic-months.mjs';
import { dailyDuasQuiz } from '../content/quiz-daily-duas.mjs';
import { arabicLettersQuiz } from '../content/quiz-arabic-letters.mjs';
import { seerahQuiz } from '../content/quiz-seerah.mjs';
import { quranFactsQuiz } from '../content/quiz-quran-facts.mjs';
import { ramadanQuiz } from '../content/quiz-ramadan.mjs';
import { salahQuiz } from '../content/quiz-salah.mjs';
import { wuduQuiz } from '../content/quiz-wudu.mjs';
import { pillarsQuiz } from '../content/quiz-pillars-of-islam.mjs';
import { prophetsQuiz } from '../content/quiz-prophets.mjs';
import { quizzesPage } from '../content/quizzes.mjs';
import { blogPage } from '../content/blog.mjs';
import { quietCorner, quietCornerPage, quietCornerPath } from '../content/blog-quiet-corner.mjs';
import { learnPage } from '../content/learn.mjs';
import { worksheetsPage } from '../content/worksheets.mjs';
import { pillars, pillarsPage } from '../content/pillars-of-islam-and-iman.mjs';
import { arabicAlphabet, arabicAlphabetPage } from '../content/arabic-alphabet.mjs';
import { tajweed, tajweedPage } from '../content/tajweed-rules.mjs';
import { sixKalimasPage } from '../content/six-kalimas.mjs';
import { wuduPage } from '../content/wudu-steps.mjs';
import { prayerPage } from '../content/how-to-pray.mjs';
import { girlsPrayerPage } from '../content/girls-prayer.mjs';
import { qunootPage } from '../content/dua-qunoot.mjs';
import { shortSurahsPage } from '../content/short-surahs.mjs';
import { dailyDuasPage } from '../content/daily-duas.mjs';
import { studyingDuasPage } from '../content/duas-studying.mjs';
import { eatingDuasPage } from '../content/duas-eating.mjs';
import { sleepingDuasPage } from '../content/duas-sleeping.mjs';
import { ramadanPage } from '../content/ramadan-plan.mjs';
import { learnQaidaPage } from '../content/learn-qaida.mjs';
import { lessonPath, qaidaLessonPage } from '../content/qaida-lesson.mjs';
import { qaidaLesson1 } from '../content/qaida-lesson-1.mjs';
import { qaidaLesson2 } from '../content/qaida-lesson-2.mjs';
import { qaidaLesson3 } from '../content/qaida-lesson-3.mjs';
import { qaidaLesson4 } from '../content/qaida-lesson-4.mjs';
import { qaidaLesson5 } from '../content/qaida-lesson-5.mjs';
import { qaidaLesson6 } from '../content/qaida-lesson-6.mjs';
import { qaidaLesson7 } from '../content/qaida-lesson-7.mjs';
import { qaidaLesson8 } from '../content/qaida-lesson-8.mjs';
import { qaidaLesson9 } from '../content/qaida-lesson-9.mjs';
import { qaidaLesson10 } from '../content/qaida-lesson-10.mjs';
import { qaidaLesson11 } from '../content/qaida-lesson-11.mjs';
import { qaidaLesson12 } from '../content/qaida-lesson-12.mjs';
import { qaidaLesson13 } from '../content/qaida-lesson-13.mjs';
import { qaidaLesson14 } from '../content/qaida-lesson-14.mjs';
import { classesPage, classIndex } from '../content/classes.mjs';
import { coursePage } from '../content/course-page.mjs';
import { quranClasses } from '../content/quran-classes.mjs';
import { qaidaClasses } from '../content/qaida-classes.mjs';
import { islamicStudiesClasses } from '../content/islamic-studies-classes.mjs';
import { girlsClasses } from '../content/girls-classes.mjs';
import { syllabusPage } from '../content/syllabus.mjs';
import { timetablePage } from '../content/timetable.mjs';
import { teachersPage } from '../content/teachers.mjs';
import { teachPage } from '../content/teach.mjs';
import { teacherApplicationPage } from '../content/teacher-application.mjs';
import { aboutPage } from '../content/about.mjs';
import { maktabPage } from '../content/maktab.mjs';
import { faqPage } from '../content/faq.mjs';
import { germanLanding, germanPath } from '../content/german-landing.mjs';
import { breadcrumbNames, breadcrumbTrail } from './breadcrumbs.mjs';
import { fontTags } from './fonts.mjs';
import { paragraphGuide } from './editorial.mjs';
import { llmsText, shareTags, structuredData, writeSearchFiles } from './search.mjs';
import { registration, registrationPage } from '../content/join.mjs';
import { placementPage } from '../content/placement.mjs';
import { waitingListPage } from '../content/waiting-list.mjs';
import { howItWorks } from '../content/how-it-works.mjs';
import { whyFree } from '../content/why-free.mjs';
import { childSafety } from '../content/child-safety.mjs';
import { contact } from '../content/contact.mjs';
import { privacy } from '../content/privacy.mjs';
import { terms } from '../content/terms.mjs';
import { notFoundPage } from '../content/not-found.mjs';
import { informationPage } from './information.mjs';

const output = new URL('../dist/', import.meta.url);
const publicFiles = new URL('../public/', import.meta.url);
const origin = 'https://openmaktab.com';
const quizzes = [prophetsQuiz, pillarsQuiz, wuduQuiz, salahQuiz, ramadanQuiz, quranFactsQuiz, seerahQuiz, arabicLettersQuiz, dailyDuasQuiz, islamicMonthsQuiz];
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
      <figure><img src="/assets/reading-stand.webp" srcset="/assets/reading-stand-640.webp 640w, /assets/reading-stand-960.webp 960w, /assets/reading-stand.webp 1448w" sizes="(max-width: 760px) calc(100vw - 48px), 46vw" width="1448" height="1086" alt="" fetchpriority="high"></figure>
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

// The error page is served at any unknown address, so it has no canonical address or translations.
function addressTags(language, path) {
  return [
    `<link rel="canonical" href="${origin + pathFor(language, path)}">`,
    ...Object.keys(languages).map((locale) => `<link rel="alternate" hreflang="${locale}" href="${origin + pathFor(locale, path)}">`),
    ...(path === '/' ? [`<link rel="alternate" hreflang="de" href="${origin + germanPath}">`] : []),
    `<link rel="alternate" hreflang="x-default" href="${origin + path}">`
  ].join('\n  ');
}

function page(language, path, copy, body, names) {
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
  ${copy.notFound ? '' : addressTags(language, path)}
  ${copy.noindex ? '' : shareTags(origin + pathFor(language, path), copy.title, copy.description, escape)}
  ${fontTags}
  <link rel="stylesheet" href="/assets/site.css">
  <link rel="stylesheet" href="/assets/editorial.css">
  ${(path.startsWith('/classes/') || path.startsWith('/donate/') || path.startsWith('/learn/') || path.startsWith('/quizzes/') || path.startsWith('/blog/') || ['/timetable/', '/teachers/', '/teach/', '/about/', '/refunds/', '/learn/'].includes(path)) ? '<link rel="stylesheet" href="/assets/classes.css">' : ''}
  ${path.startsWith('/quizzes/') ? '<link rel="stylesheet" href="/assets/quiz.css">' : ''}
  ${path === '/syllabus/' ? '<link rel="stylesheet" href="/assets/syllabus.css">' : ''}
  ${copy.notFound ? '' : `<script type="application/ld+json">${structuredData(path, origin + pathFor(language, path), breadcrumbTrail(path, names, (route) => origin + pathFor(language, route)), copy.title, language)}</script>`}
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
  <main id="main">${body}${path === '/faq/' || copy.noGuide ? '' : paragraphGuide(path, language, escape)}</main>
  ${siteFooter(language, { path, pathFor, escape, nonprofit: home.nonprofit })}
</body>
</html>
`;
}

await rm(output, { recursive: true, force: true });
await cp(publicFiles, output, { recursive: true });
const indexedUrls = [];
const englishPages = [];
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
    ['/donate/sadaqah-jariyah/', ...sadaqahJariyahPage(language, pathFor, escape)],
    ['/learn/', ...learnPage(language, pathFor, escape)],
    ['/learn/worksheets/', ...worksheetsPage(language, pathFor, escape)],
    ['/learn/pillars-of-islam-and-iman/', pillars[language], pillarsPage(language, pathFor, escape)],
    ['/learn/arabic-alphabet/', arabicAlphabet[language], arabicAlphabetPage(language, pathFor, escape)],
    ['/learn/tajweed-rules/', tajweed[language], tajweedPage(language, pathFor, escape)],
    ['/blog/', ...blogPage(language, pathFor, escape, [[quietCornerPath, quietCorner[language]]])],
    [quietCornerPath, ...quietCornerPage(language, pathFor, escape)],
    ['/quizzes/', ...quizzesPage(language, pathFor, escape, quizzes)],
    ...quizzes.map(topic => [quizPath(topic), ...quizPage(topic, language, pathFor, escape)]),
    ['/learn/six-kalimas/', ...sixKalimasPage(language, pathFor, escape)],
    ['/learn/wudu-steps/', ...wuduPage(language, pathFor, escape)],
    ['/learn/how-to-pray/', ...prayerPage(language, pathFor, escape)],
    ['/learn/how-to-pray/girls/', ...girlsPrayerPage(language, pathFor, escape)],
    ['/learn/dua-qunoot/', ...qunootPage(language, pathFor, escape)],
    ['/learn/short-surahs/', ...shortSurahsPage(language, pathFor, escape)],
    ['/learn/duas/', ...dailyDuasPage(language, pathFor, escape)],
    ['/learn/duas/studying/', ...studyingDuasPage(language, pathFor, escape)],
    ['/learn/duas/eating/', ...eatingDuasPage(language, pathFor, escape)],
    ['/learn/duas/sleeping/', ...sleepingDuasPage(language, pathFor, escape)],
    ['/learn/ramadan/', ...ramadanPage(language, pathFor, escape)],
    ['/learn/noorani-qaida/', ...learnQaidaPage(language, pathFor, escape, [qaidaLesson1[language], qaidaLesson2[language], qaidaLesson3[language], qaidaLesson4[language], qaidaLesson5[language], qaidaLesson6[language], qaidaLesson7[language], qaidaLesson8[language], qaidaLesson9[language], qaidaLesson10[language], qaidaLesson11[language], qaidaLesson12[language], qaidaLesson13[language], qaidaLesson14[language]])],
    [lessonPath(1), ...qaidaLessonPage(1, language, qaidaLesson1, pathFor, escape, true)],
    [lessonPath(2), ...qaidaLessonPage(2, language, qaidaLesson2, pathFor, escape, true)],
    [lessonPath(3), ...qaidaLessonPage(3, language, qaidaLesson3, pathFor, escape, true)],
    [lessonPath(4), ...qaidaLessonPage(4, language, qaidaLesson4, pathFor, escape, true)],
    [lessonPath(5), ...qaidaLessonPage(5, language, qaidaLesson5, pathFor, escape, true)],
    [lessonPath(6), ...qaidaLessonPage(6, language, qaidaLesson6, pathFor, escape, true)],
    [lessonPath(7), ...qaidaLessonPage(7, language, qaidaLesson7, pathFor, escape, true)],
    [lessonPath(8), ...qaidaLessonPage(8, language, qaidaLesson8, pathFor, escape, true)],
    [lessonPath(9), ...qaidaLessonPage(9, language, qaidaLesson9, pathFor, escape, true)],
    [lessonPath(10), ...qaidaLessonPage(10, language, qaidaLesson10, pathFor, escape, true)],
    [lessonPath(11), ...qaidaLessonPage(11, language, qaidaLesson11, pathFor, escape, true)],
    [lessonPath(12), ...qaidaLessonPage(12, language, qaidaLesson12, pathFor, escape, true)],
    [lessonPath(13), ...qaidaLessonPage(13, language, qaidaLesson13, pathFor, escape, true)],
    [lessonPath(14), ...qaidaLessonPage(14, language, qaidaLesson14, pathFor, escape)]
  ];
  const names = breadcrumbNames(localizedPages, {
    ...footerLabels(language),
    '/donate/': donate[language].nav,
    '/learn/noorani-qaida/': copy.cards[0].title,
    '/learn/wudu-steps/': copy.cards[1].title,
    '/learn/duas/': copy.cards[2].title,
    ...Object.fromEntries(classIndex[language].tracks.map(([slug, title]) => [`/classes/${slug}/`, title]))
  }, language);
  for (const [path, metadata, body] of localizedPages) {
    if (!metadata.noindex) indexedUrls.push(origin + pathFor(language, path));
    if (!metadata.noindex && language === 'en') englishPages.push({ url: origin + path, title: metadata.title, description: metadata.description });
    const directory = new URL('.' + pathFor(language, path), output);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), page(language, path, metadata, body, names));
  }
}
const germanDirectory = new URL('.' + germanPath, output);
await mkdir(germanDirectory, { recursive: true });
await writeFile(new URL('index.html', germanDirectory), germanLanding(origin, paragraphGuide, structuredData, shareTags, escape));
indexedUrls.push(origin + germanPath);
await writeFile(new URL('404.html', output), page('en', '/', {
  title: 'Page not found | Open Maktab', description: 'This page does not exist.', noindex: true, notFound: true, noGuide: true
}, notFoundPage(pathFor, escape), new Map()));
await writeSearchFiles(output, indexedUrls, llmsText(pages.en, englishPages));
console.log('Built the English, Urdu and Hindi pages in dist/.');
