import { readFileSync } from 'node:fs';

const questions = JSON.parse(readFileSync(new URL('./editorial/faq.json', import.meta.url), 'utf8'));
const topics = ['cost', 'classes', 'teachers', 'safety', 'technical'];

export const faq = {
  en: {
    title: 'Free Online Maktab: Parents’ Questions Answered | Open Maktab',
    description: 'Answers to 25 questions about free Open Maktab classes, including cost, teachers, safety, waiting lists, placement and joining on Zoom.',
    heading: 'Free online maktab FAQ',
    intro: 'Find answers about joining Open Maktab, what children learn, how teachers are checked and what families need to join a live class.',
    navigation: 'Jump to a topic',
    categories: ['Cost', 'Classes', 'Teachers', 'Child safety', 'Technical help'],
    contact: 'Ask Open Maktab a question', classes: 'Explore the classes'
  },
  ur: {
    title: 'مفت آن لائن مکتب: والدین کے سوالات | اوپن مکتب',
    description: 'فیس، اساتذہ، حفاظت، انتظار کی فہرست، سطح کے تعین اور زوم کے ذریعے شمولیت سے متعلق ۲۵ سوالات کے جواب۔',
    heading: 'مفت آن لائن مکتب کے عام سوالات',
    intro: 'شمولیت، بچوں کی تعلیم، اساتذہ کی جانچ اور براہِ راست کلاس کے لیے گھر کی تیاری کے بارے میں جواب پائیں۔',
    navigation: 'موضوع پر جائیں',
    categories: ['خرچ', 'کلاسیں', 'اساتذہ', 'بچوں کی حفاظت', 'تکنیکی مدد'],
    contact: 'اوپن مکتب سے سوال کریں', classes: 'کلاسیں دیکھیں'
  },
  hi: {
    title: 'मुफ़्त ऑनलाइन मकतब: माता-पिता के सवाल | ओपन मकतब',
    description: 'ख़र्च, शिक्षक, सुरक्षा, प्रतीक्षा सूची, स्तर और ज़ूम पर जुड़ने के बारे में 25 सवालों के जवाब।',
    heading: 'मुफ़्त ऑनलाइन मकतब के आम सवाल',
    intro: 'ओपन मकतब में जुड़ने, बच्चों की पढ़ाई, शिक्षक जाँच और लाइव कक्षा की तैयारी के सवालों के जवाब पाएँ।',
    navigation: 'विषय चुनें',
    categories: ['ख़र्च', 'कक्षाएँ', 'शिक्षक', 'बच्चों की सुरक्षा', 'तकनीकी मदद'],
    contact: 'ओपन मकतब से सवाल पूछें', classes: 'कक्षाएँ देखें'
  }
};

export function faqPage(language, pathFor, escape) {
  const copy = faq[language];
  return [copy, `<header class="wrap maktab-intro">
    <h1>${escape(copy.heading)}</h1>
    <p class="intro">${escape(copy.intro)}</p>
  </header>
  <div class="wrap longform faq-layout">
    <nav class="jump-menu" aria-label="${escape(copy.navigation)}">
      <h2>${escape(copy.navigation)}</h2>
      <ul class="jump-list">
        ${topics.map((topic, index) => `<li><a class="jump-link" href="#${topic}">${escape(copy.categories[index])}<span aria-hidden="true">↓</span></a></li>`).join('')}
      </ul>
    </nav>
    <div class="faq-answers">
      ${topics.map((topic, index) => `<section class="reading-section" id="${topic}">
        <h2>${escape(copy.categories[index])}</h2>
        ${questions[language].slice(index * 5, (index + 1) * 5).map(([question, ...answer]) => `<details>
          <summary>${escape(question)}</summary>
          ${answer.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}
        </details>`).join('')}
      </section>`).join('')}
      <div class="actions">
        <a class="button" href="${pathFor(language, '/contact/')}">${escape(copy.contact)}</a>
        <a class="text-link" href="${pathFor(language, '/classes/')}">${escape(copy.classes)}</a>
      </div>
    </div>
  </div>`];
}
