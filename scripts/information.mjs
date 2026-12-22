export function informationPage(language, copy, pathFor, escape) {
  const paragraph = (value) => escape(value).replace(
    'info@openmaktab.com',
    '<a href="mailto:info@openmaktab.com">info@openmaktab.com</a>'
  );
  const sections = copy.sections.map(([title, description], index) => `<section id="section-${index + 1}" class="reading-section">
    <h2>${escape(title)}</h2>
    <p>${paragraph(description)}</p>
  </section>`).join('');
  return `<article class="form-page information-page wrap">
    <h1>${escape(copy.heading)}</h1>
    <p>${paragraph(copy.intro)}</p>
    ${sections}
    ${copy.cta ? `<p><a class="button" href="${pathFor(language, '/join/')}">${escape(copy.cta)}</a></p>` : ''}
  </article>`;
}
