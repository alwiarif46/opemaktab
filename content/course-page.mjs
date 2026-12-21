const navigation = {
  en: { classes: 'All classes', join: 'Join a free class', placement: 'Check reading level', safety: 'Child safety' },
  ur: { classes: 'تمام کلاسیں', join: 'مفت کلاس میں شامل ہوں', placement: 'پڑھنے کی سطح جانچیں', safety: 'بچوں کی حفاظت' },
  hi: { classes: 'सभी कक्षाएँ', join: 'मुफ़्त कक्षा में जुड़ें', placement: 'पढ़ने का स्तर जाँचें', safety: 'बच्चों की सुरक्षा' }
};

export function coursePage(language, copy, pathFor, escape) {
  const nav = navigation[language];
  return [copy, `<section class="wrap course-detail">
    <div class="course-detail-copy">
      <nav aria-label="${escape(nav.classes)}"><a href="${pathFor(language, '/classes/')}">${escape(nav.classes)}</a></nav>
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/join/')}">${escape(nav.join)}</a>
        <a class="text-link" href="${pathFor(language, '/placement-test/')}">${escape(nav.placement)}</a>
      </div>
      <p class="course-launch">${escape(copy.launch)}</p>
    </div>
    <section class="course-outline" aria-labelledby="course-outline-heading">
      <h2 id="course-outline-heading">${escape(copy.outline)}</h2>
      <ul>
        ${copy.stages.map(([title, description]) => `<li><strong>${escape(title)}</strong><span>${escape(description)}</span></li>`).join('')}
      </ul>
    </section>
  </section>
  <nav class="wrap course-links" aria-label="${escape(copy.related)}">
    ${copy.links.map(([path, label]) => `<a class="jump-link" href="${pathFor(language, path)}">${escape(label)}<span aria-hidden="true">↗</span></a>`).join('')}
    <a class="jump-link" href="${pathFor(language, '/child-safety/')}">${escape(nav.safety)}<span aria-hidden="true">↗</span></a>
  </nav>`];
}
