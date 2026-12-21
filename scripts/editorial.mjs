import { readFileSync } from 'node:fs';

const headings = {
  en: 'In this guide',
  ur: 'اس رہنما میں',
  hi: 'इस मार्गदर्शिका में',
  de: 'Informationen für Eltern'
};

export function paragraphGuide(path, language, escape) {
  const slug = path.split('/').filter(Boolean).join('-') || 'home';
  const file = new URL(`../content/editorial/${slug}.json`, import.meta.url);
  const sections = JSON.parse(readFileSync(file, 'utf8'))[language];
  const heading = headings[language];
  return `<section class="editorial-guide wrap" id="guide" aria-label="${escape(heading)}">
    <nav class="jump-menu" aria-label="${escape(heading)}">
      <h2>${escape(heading)}</h2>
      <ul class="jump-list">
        ${sections.map(([title], index) => `<li><a class="jump-link" href="#guide-${index + 1}">${escape(title)}<span aria-hidden="true">↓</span></a></li>`).join('')}
      </ul>
    </nav>
    <div class="guide-copy">
      ${sections.map(([title, ...paragraphs], index) => `<section id="guide-${index + 1}">
        <h2>${escape(title)}</h2>
        ${paragraphs.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}
      </section>`).join('')}
    </div>
  </section>`;
}
