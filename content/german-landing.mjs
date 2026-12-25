import { fontTags } from '../scripts/fonts.mjs';
import { registration, registrationPage } from './join.mjs';
import { siteFooter } from './site-footer.mjs';

export const germanPath = '/de/';
export const germanTitle = 'Kostenloser Online-Koranunterricht für Kinder | Open Maktab';

const germanDescription = 'Kostenloser Online-Koranunterricht für Kinder von 4 bis 16 Jahren. Live in kleinen Gruppen. Fragen Sie einen Platz an oder melden Sie Deutsch als Wunschsprache.';

export function germanLanding(origin, guide, structuredData, shareTags, escape) {
  return `<!doctype html>
<html lang="de" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${germanTitle}</title>
  <meta name="description" content="${germanDescription}">
  <link rel="canonical" href="${origin + germanPath}">
  <link rel="alternate" hreflang="en" href="${origin}/">
  <link rel="alternate" hreflang="ur" href="${origin}/ur/">
  <link rel="alternate" hreflang="hi" href="${origin}/hi/">
  <link rel="alternate" hreflang="de" href="${origin + germanPath}">
  <link rel="alternate" hreflang="x-default" href="${origin}/">
  ${shareTags(origin + germanPath, germanTitle, germanDescription, escape)}
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
  <link rel="apple-touch-icon" href="/icon-180.png">
  ${fontTags}
  <link rel="stylesheet" href="/assets/site.css">
  <link rel="stylesheet" href="/assets/editorial.css">
  <link rel="stylesheet" href="/assets/classes.css">
  <script type="application/ld+json">${structuredData('/', origin + germanPath)}</script>
</head>
<body>
  <a class="skip" href="#main">Zum Inhalt</a>
  <header class="site-header wrap">
    <a class="brand" href="/de/"><span class="book-mark" aria-hidden="true"></span><span>Open Maktab</span></a>
    <nav class="site-nav" aria-label="Hauptnavigation">
      <a href="#unterricht">Unterricht</a><a href="#guide">Informationen für Eltern</a>
    </nav>
    <a class="button header-join" href="#anmelden">Platz anfragen</a>
  </header>
  <main id="main">
    <section class="wrap course-detail german-course" id="unterricht">
      <div class="course-detail-copy">
        <h1>Kostenloser Online-Koranunterricht für Kinder</h1>
        <p class="intro">Kinder von 4 bis 16 Jahren lernen live mit einer Lehrkraft. Der Unterricht ist dauerhaft kostenlos.</p>
        <div class="actions">
          <a class="button" href="#anmelden">Platz anfragen</a>
          <a class="text-link" href="#guide">So läuft der Unterricht ab</a>
        </div>
        <p class="course-launch">Geplanter Start am 15. Januar 2027 mit bis zu 100 Plätzen insgesamt.</p>
      </div>
      <section class="course-outline" aria-labelledby="vor-dem-start">
        <h2 id="vor-dem-start">Vor dem Start</h2>
        <ul>
          <li><strong>Kleine Gruppen</strong><span>Bis zu acht Kinder, dreimal pro Woche je 30 Minuten in Zoom.</span></li>
          <li><strong>Unterrichtssprache</strong><span>Englisch und Urdu zum Start. Deutsch können Sie als Wunsch für die Warteliste angeben.</span></li>
          <li><strong>Gruppen für Jungen und Mädchen</strong><span>Getrennte Gruppen in allen Altersstufen. Mädchen lernen mit einer Lehrerin.</span></li>
        </ul>
      </section>
    </section>
    ${registrationPage('de', registration.de, (_language, path) => path ?? germanPath, escape, { headingLevel: 2, id: 'anmelden' })}
    ${guide('/german/', 'de', escape)}
  </main>
  ${siteFooter('de', { path: '/', pathFor: (locale) => locale === 'en' ? '/' : `/${locale}/`, escape, nonprofit: 'Nonprofit-Organisation in den USA' })}
</body>
</html>`;
}
