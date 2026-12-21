export function givingInformationPage(language, copy, pathFor, escape) {
  return [copy, `<section class="wrap course-detail">
    <div class="course-detail-copy">
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        ${copy.links.map(([href, label], index) => `<a class="${index === 0 ? 'button' : 'text-link'}" href="${pathFor(language, href)}">${escape(label)}</a>`).join('')}
      </div>
    </div>
    <section class="course-outline" aria-labelledby="giving-info">
      <h2 id="giving-info">${escape(copy.outline)}</h2>
      <ul>${copy.points.map(([label, text]) => `<li><strong>${escape(label)}</strong><span>${escape(text)}</span></li>`).join('')}</ul>
    </section>
  </section>`];
}
