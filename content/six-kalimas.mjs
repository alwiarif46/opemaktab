import { kalimaText } from './six-kalima-text.mjs';
import { kalimaMeanings } from './six-kalima-meanings.mjs';

const copy = {
  en: {
    title: '6 Kalimas in Arabic, Transliteration and English Meaning',
    description: 'Read all 6 kalimas in Arabic with transliteration and simple English meanings, plus a two-week practice plan and printable practice cards.',
    heading: 'The six kalimas', intro: 'Read all six kalimas in Arabic. Use the transliteration and learning meanings to follow each statement and discuss it with a teacher.',
    meanings: 'Learning meaning', glossary: 'Key words and phrases', transliteration: 'Transliteration', jump: 'Jump to a kalima',
    poster: 'Print poster', cards: 'Print flashcards', class: 'Explore Islamic studies classes',
    review: 'Learning meanings and reading aids are draft material for teacher review. Reviewed audio is not available yet.',
    sources: 'References', sourceNames: ['Six Kalimas, Islamic Academy', 'Arabic comparison text, Six Kalimas']
  },
  ur: {
    title: 'چھ کلمے عربی متن اور معنی کے ساتھ | اوپن مکتب',
    description: 'چھ کلمے عربی متن، تلفظ کی رہنمائی، آسان معنی، دو ہفتوں کے منصوبے اور پرنٹ کارڈز کے ساتھ پڑھیں۔',
    heading: 'چھ کلمے', intro: 'چھ کلمے عربی میں پڑھیں۔ تلفظ کی تحریری مدد اور آسان معنی سے ہر کلمے کو سمجھیں اور استاد سے بات کریں۔',
    meanings: 'سمجھنے کے لیے معنی', glossary: 'اہم الفاظ اور جملے', transliteration: 'رومن تلفظ', jump: 'کسی کلمے پر جائیں',
    poster: 'پوسٹر پرنٹ کریں', cards: 'کارڈ پرنٹ کریں', class: 'اسلامیات کی کلاسیں دیکھیں',
    review: 'معنی اور پڑھنے کی مدد اساتذہ کے جائزے کے لیے مسودہ ہیں۔ جانچ شدہ آڈیو ابھی دستیاب نہیں۔',
    sources: 'حوالے', sourceNames: ['چھ کلمے، اسلامک اکیڈمی', 'عربی متن کا تقابل، چھ کلمے']
  },
  hi: {
    title: 'छह कलमे अरबी पाठ और अर्थ के साथ | ओपन मकतब',
    description: 'छह कलमे अरबी पाठ, लिप्यंतरण, आसान अर्थ, दो हफ़्ते की योजना और प्रिंट कार्ड के साथ पढ़ें।',
    heading: 'छह कलमे', intro: 'सभी छह कलमे अरबी में पढ़ें। लिप्यंतरण और आसान अर्थ की मदद से हर कलमा समझें और शिक्षक से उसके बारे में बात करें।',
    meanings: 'समझने के लिए अर्थ', glossary: 'ज़रूरी शब्द और वाक्यांश', transliteration: 'लिप्यंतरण', jump: 'कलमा चुनें',
    poster: 'पोस्टर प्रिंट करें', cards: 'फ़्लैशकार्ड प्रिंट करें', class: 'इस्लामी तालीम की कक्षाएँ देखें',
    review: 'अर्थ और पढ़ने की मदद शिक्षकों की समीक्षा के लिए मसौदा हैं। समीक्षा किया हुआ ऑडियो अभी उपलब्ध नहीं है।',
    sources: 'संदर्भ', sourceNames: ['छह कलमे, इस्लामिक अकादमी', 'तुलना के लिए अरबी पाठ, छह कलमे']
  }
};

const references = ['https://www.islamicacademy.org/html/Children/Six%20Kalima.htm', 'https://en.wikipedia.org/wiki/Six_Kalimas'];

export function sixKalimasPage(language, pathFor, escape) {
  const labels = copy[language];
  const meanings = kalimaMeanings[language];
  return [labels, `<section class="wrap maktab-intro kalima-page">
    <header>
      <h1>${escape(labels.heading)}</h1><p class="intro">${escape(labels.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/classes/islamic-studies/')}">${escape(labels.class)}</a>
        <button class="button" type="button" data-kalima-print="poster" hidden>${escape(labels.poster)}</button>
        <button class="button" type="button" data-kalima-print="cards" hidden>${escape(labels.cards)}</button>
      </div>
    </header>
    <p class="kalima-review">${escape(labels.review)}</p>
    <nav aria-label="${escape(labels.jump)}" class="kalima-index">
      ${meanings.map(([name], i) => `<a class="jump-link" href="#kalima-${i+1}">${escape(name)}<span aria-hidden="true">↓</span></a>`).join('')}
    </nav>
    <div class="kalima-grid">
      ${kalimaText.map(([arabic, transliteration, terms], i) => {
        const [name, meaning, use, keys] = meanings[i];
        return `<article class="class-card kalima-card" id="kalima-${i+1}">
          <h2>${escape(name)}</h2>
          <p class="kalima-arabic" lang="ar" dir="rtl">${escape(arabic)}</p>
          <p class="kalima-transliteration" lang="ar-Latn" dir="ltr" aria-label="${escape(labels.transliteration)}">${escape(transliteration)}</p>
          <p class="kalima-meaning"><strong>${escape(labels.meanings)}</strong> ${escape(meaning)}</p>
          <p class="kalima-use">${escape(use)}</p>
          <details><summary>${escape(labels.glossary)}</summary>
            <dl>${terms.map((term, index) => `<div><dt lang="ar" dir="rtl">${escape(term)}</dt><dd>${escape(keys[index])}</dd></div>`).join('')}</dl>
          </details>
        </article>`;
      }).join('')}
    </div>
    <section class="course-references" aria-label="${escape(labels.sources)}">
      <h2>${escape(labels.sources)}</h2>
      <ul>${references.map((url, i) => `<li><a href="${url}">${escape(labels.sourceNames[i])}</a></li>`).join('')}</ul>
    </section>
    <script type="module" src="/assets/kalima-print.mjs"></script>
  </section>`];
}
