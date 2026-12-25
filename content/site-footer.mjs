const languageNames = { en: 'English', ur: 'اردو', hi: 'हिन्दी', de: 'Deutsch' };

const navigation = {
  en: {
    language: 'Language', legal: 'Site policies',
    description: 'Free live Quran and Islamic studies for children ages 4–16.',
    groups: [
      ['Learn', ['Free lessons', 'Live classes', 'Class timetable', 'Syllabus']],
      ['Open Maktab', ['About us', 'What is a maktab?', 'Child safety', 'Parent FAQ', 'Parent blog']],
      ['Get involved', ['Teach with us', 'Why classes are free', 'Support free classes', 'Contact us']]
    ],
    policies: ['Privacy', 'Terms']
  },
  ur: {
    language: 'زبان', legal: 'ویب سائٹ کی پالیسیاں',
    description: '۴ سے ۱۶ سال کے بچوں کے لیے قرآن اور اسلامیات کی مفت براہِ راست کلاسیں۔',
    groups: [
      ['سیکھیں', ['مفت اسباق', 'براہِ راست کلاسیں', 'کلاسوں کا شیڈول', 'نصاب']],
      ['اوپن مکتب', ['ہمارا تعارف', 'مکتب کیا ہے؟', 'بچوں کی حفاظت', 'والدین کے سوالات', 'والدین کا بلاگ']],
      ['حصہ لیں', ['ہمارے ساتھ پڑھائیں', 'کلاسیں مفت کیوں ہیں؟', 'مفت کلاسوں کی مدد کریں', 'رابطہ کریں']]
    ],
    policies: ['رازداری', 'شرائط']
  },
  hi: {
    language: 'भाषा', legal: 'साइट की नीतियाँ',
    description: '4 से 16 साल के बच्चों के लिए मुफ़्त लाइव क़ुरआन और इस्लामी तालीम।',
    groups: [
      ['सीखें', ['मुफ़्त पाठ', 'लाइव कक्षाएँ', 'कक्षा का समय', 'पाठ्यक्रम']],
      ['ओपन मकतब', ['हमारे बारे में', 'मकतब क्या है?', 'बच्चों की सुरक्षा', 'माता-पिता के सवाल', 'माता-पिता का ब्लॉग']],
      ['साथ जुड़ें', ['हमारे साथ पढ़ाएँ', 'कक्षाएँ मुफ़्त क्यों हैं?', 'मुफ़्त कक्षाओं में मदद करें', 'संपर्क करें']]
    ],
    policies: ['गोपनीयता', 'शर्तें']
  },
  de: {
    language: 'Sprache', legal: 'Richtlinien',
    description: 'Kostenloser Live-Koranunterricht für Kinder von 4 bis 16 Jahren.',
    groups: [
      ['Unterricht', ['Unterrichtsangebot', 'Informationen für Eltern', 'Platz anfragen']],
      ['Open Maktab', ['Über uns (Englisch)', 'Kinderschutz (Englisch)']],
      ['Kontakt', ['Fragen zur Teilnahme', 'Unterstützen (Englisch)']]
    ],
    policies: ['Datenschutz (Englisch)', 'Nutzungsbedingungen (Englisch)']
  }
};

const paths = [
  ['/learn/', '/classes/', '/timetable/', '/syllabus/'],
  ['/about/', '/what-is-a-maktab/', '/child-safety/', '/faq/', '/blog/'],
  ['/teach/', '/why-free/', '/donate/', '/contact/']
];
const germanPaths = [
  ['/de/#unterricht', '/de/#guide', '/de/#anmelden'],
  ['/about/', '/child-safety/'],
  ['mailto:info@openmaktab.com', '/donate/']
];

// Short page names keyed by path. The Learn page uses its group heading.
export function footerLabels(language) {
  const { groups, policies } = navigation[language];
  return {
    ...Object.fromEntries(paths.flatMap((group, index) => group.map((path, position) => [path, groups[index][1][position]]))),
    '/learn/': groups[0][0], '/privacy/': policies[0], '/terms/': policies[1]
  };
}

export function siteFooter(language, { path, pathFor, escape, nonprofit }) {
  const copy = navigation[language];
  const german = language === 'de';
  const groups = german ? germanPaths : paths;
  const route = (value) => german ? value : pathFor(language, value);
  const languageRoute = (locale) => locale === 'de' ? '/de/' : pathFor(locale, german ? '/' : path);
  return `<footer class="site-footer">
    <div class="wrap">
      <div class="footer-main">
        <section class="footer-identity" aria-label="Open Maktab">
          <a class="brand" href="${german ? '/de/' : pathFor(language)}"><span class="book-mark" aria-hidden="true"></span><span lang="en">Open Maktab</span></a>
          <p>${escape(copy.description)}</p>
          <a class="footer-email" href="mailto:info@openmaktab.com"><bdi>info@openmaktab.com</bdi></a>
        </section>
        ${copy.groups.map(([title, links], index) => `<nav class="footer-group" aria-label="${escape(title)}">
          <h2>${escape(title)}</h2>
          <ul>${links.map((label, position) => `<li><a href="${route(groups[index][position])}">${escape(label)}</a></li>`).join('')}</ul>
        </nav>`).join('')}
      </div>
      <div class="footer-bottom">
        <nav class="footer-languages" aria-label="${escape(copy.language)}">
          <span aria-hidden="true">${escape(copy.language)}</span>
          <ul>${Object.entries(languageNames).map(([locale, name]) => `<li><a href="${languageRoute(locale)}" lang="${locale}" hreflang="${locale}"${locale === language ? ' aria-current="page"' : ''}>${name}</a></li>`).join('')}</ul>
        </nav>
        <div class="footer-meta">
          <p>${escape(nonprofit)}</p>
          <nav class="footer-policies" aria-label="${escape(copy.legal)}">
            <a href="${route('/privacy/')}">${escape(copy.policies[0])}</a><a href="${route('/terms/')}">${escape(copy.policies[1])}</a>
          </nav>
        </div>
      </div>
    </div>
  </footer>`;
}
