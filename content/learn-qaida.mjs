import { lessonPath } from './qaida-lesson.mjs';

const letters = ['ب', 'ت', 'ث'];

export const learnQaida = {
  en: {
    title: 'Noorani Qaida for Kids: Arabic Letter Practice | Open Maktab',
    description: 'Learn what the Noorani Qaida teaches and try an original letter-shape practice chart. Find a starting point for Arabic reading at home.',
    heading: 'Noorani Qaida reading guide',
    intro: 'Start with letter shapes, dots and short examples. This free guide helps families practise and prepare for a live Noorani Qaida class.',
    printable: 'Print the practice chart', join: 'Explore free Qaida classes',
    chart: 'Practice chart: read the shapes', lessons: 'Available lessons',
    instruction: 'Look for a letter with one dot below its shape. Compare it with the letters that have dots above.',
    cues: ['One dot below', 'Two dots above', 'Three dots above'],
    question: 'Show the answer', answer: 'The letter ب has one dot below its shape.',
    status: 'The complete primer and reviewed recordings are not available here yet.',
    reference: 'Reference: Encyclopaedia Britannica, Arabic alphabet'
  },
  ur: {
    title: 'بچوں کے لیے نورانی قاعدہ: عربی حروف کی مشق | اوپن مکتب',
    description: 'نورانی قاعدے کا طریقہ جانیں اور عربی حروف کی شکلوں کا اصل مشقی چارٹ استعمال کریں۔ گھر میں عربی پڑھنے کا آغاز کریں۔',
    heading: 'نورانی قاعدہ پڑھنے کی رہنمائی',
    intro: 'حروف کی شکلوں، نقطوں اور چھوٹی مثالوں سے شروع کریں۔ اس مفت رہنمائی سے گھر میں مشق اور نورانی قاعدہ کی براہِ راست کلاس کی تیاری کریں۔',
    printable: 'مشق کا چارٹ پرنٹ کریں', join: 'مفت قاعدہ کلاسیں دیکھیں',
    chart: 'مشقی چارٹ: حروف کی شکلیں دیکھیں', lessons: 'دستیاب اسباق',
    instruction: 'ایسا حرف تلاش کریں جس کے نیچے ایک نقطہ ہو۔ اس کا ان حروف سے موازنہ کریں جن کے نقطے اوپر ہیں۔',
    cues: ['نیچے ایک نقطہ', 'اوپر دو نقطے', 'اوپر تین نقطے'],
    question: 'جواب دیکھیں', answer: 'حرف ب کی شکل کے نیچے ایک نقطہ ہے۔',
    status: 'مکمل قاعدہ اور جائزہ شدہ آڈیو ابھی یہاں دستیاب نہیں ہیں۔',
    reference: 'حوالہ: بریٹانیکا میں عربی حروفِ تہجی'
  },
  hi: {
    title: 'बच्चों के लिए नूरानी क़ायदा: अरबी अक्षरों का अभ्यास | ओपन मकतब',
    description: 'जानें कि नूरानी क़ायदा क्या सिखाता है और अक्षरों की बनावट का नया अभ्यास चार्ट आज़माएँ।',
    heading: 'नूरानी क़ायदा पढ़ने की मार्गदर्शिका',
    intro: 'अक्षरों की बनावट, बिंदुओं और छोटे उदाहरणों से शुरुआत करें। यह मुफ़्त मार्गदर्शिका घर पर अभ्यास और लाइव नूरानी क़ायदा कक्षा की तैयारी के लिए है।',
    printable: 'अभ्यास चार्ट प्रिंट करें', join: 'मुफ़्त क़ायदा कक्षाएँ देखें',
    chart: 'अभ्यास चार्ट: अक्षरों की बनावट देखें', lessons: 'उपलब्ध पाठ',
    instruction: 'वह अक्षर ढूँढें जिसकी बनावट के नीचे एक बिंदु है। ऊपर बिंदु वाले अक्षरों से तुलना करें।',
    cues: ['नीचे एक बिंदु', 'ऊपर दो बिंदु', 'ऊपर तीन बिंदु'],
    question: 'जवाब देखें', answer: 'अक्षर ب की बनावट के नीचे एक बिंदु है।',
    status: 'पूरा क़ायदा और समीक्षा किए गए ऑडियो अभी यहाँ उपलब्ध नहीं हैं।',
    reference: 'संदर्भ: एनसाइक्लोपीडिया ब्रिटानिका में अरबी वर्णमाला'
  }
};

export function learnQaidaPage(language, pathFor, escape, lessons) {
  const copy = learnQaida[language];
  return [copy, `<section class="wrap maktab-intro">
    <header>
      <h1>${escape(copy.heading)}</h1><p class="intro">${escape(copy.intro)}</p>
      <div class="actions"><a class="button" href="${pathFor(language, '/classes/noorani-qaida/')}">${escape(copy.join)}</a></div>
    </header>
    <section class="course-exercise printable-practice" aria-labelledby="qaida-chart">
      <h2 id="qaida-chart">${escape(copy.chart)}</h2><p>${escape(copy.instruction)}</p>
      <dl class="practice-letters">
        ${letters.map((letter, i)=>`<div><dt lang="ar" dir="rtl">${letter}</dt><dd>${escape(copy.cues[i])}</dd></div>`).join('')}
      </dl>
      <details><summary>${escape(copy.question)}</summary><p>${escape(copy.answer)}</p></details>
      <button type="button" class="button print-practice" hidden>${escape(copy.printable)}</button>
    </section>
    <nav class="jump-menu" aria-label="${escape(copy.lessons)}">
      <h2>${escape(copy.lessons)}</h2>
      <ul class="jump-list">${lessons.map((lesson, index) => `<li><a class="jump-link" href="${pathFor(language, lessonPath(index + 1))}">${escape(lesson.heading)}<span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
    </nav>
    <p>${escape(copy.status)}</p>
    <div class="course-references"><p><a href="https://www.britannica.com/topic/Arabic-alphabet">${escape(copy.reference)}</a></p></div>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
