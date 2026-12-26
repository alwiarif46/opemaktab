import entries from './daily-dua-text.json' with { type: 'json' };
import { dailyDuaMeanings } from './daily-dua-meanings.mjs';

const controls = {
  en: { back: 'All daily duas', cards: 'Practice cards', print: 'Print the cards', meaning: 'Learning meaning', source: 'Source', audio: 'Reviewed audio is not available yet. Ask a teacher to model the Arabic pronunciation.' },
  ur: { back: 'تمام روزمرہ دعائیں', cards: 'مشقی کارڈ', print: 'کارڈ پرنٹ کریں', meaning: 'سمجھنے کے لیے معنی', source: 'حوالہ', audio: 'جانچ شدہ آڈیو ابھی دستیاب نہیں۔ عربی تلفظ کسی استاد سے سنیں۔' },
  hi: { back: 'सभी रोज़मर्रा की दुआएँ', cards: 'अभ्यास कार्ड', print: 'कार्ड प्रिंट करें', meaning: 'समझने के लिए अर्थ', source: 'संदर्भ', audio: 'समीक्षा किया गया ऑडियो अभी उपलब्ध नहीं है। अरबी उच्चारण किसी शिक्षक से सुनें।' }
};

export function duaDetailPage(language, copy, examples, pathFor, escape) {
  const labels = controls[language];
  return [copy, `<section class="wrap maktab-intro dua-library">
    <header><h1>${escape(copy.heading)}</h1><p class="intro">${escape(copy.intro)}</p>
      <div class="actions"><a class="button" href="${pathFor(language,'/learn/duas/')}">${escape(labels.back)}</a></div>
    </header>
    <section class="course-exercise printable-practice" aria-labelledby="dua-practice">
      <h2 id="dua-practice">${escape(labels.cards)}</h2>
      <div class="kalima-grid" data-card-count="${examples.length}">
        ${examples.map(([index, transliteration])=>{
          const [arabic,url,ref] = entries[index];
          const [title,meaning] = dailyDuaMeanings[language][index];
          return `<article class="class-card kalima-card dua-card">
            <h3>${escape(title)}</h3>
            <p class="kalima-arabic" lang="ar" dir="rtl">${escape(arabic)}</p>
            <p class="kalima-transliteration" lang="ar-Latn" dir="ltr">${escape(transliteration)}</p>
            <p class="kalima-meaning"><strong>${escape(labels.meaning)}</strong> ${escape(meaning)}</p>
            <a href="${url}" class="dua-source">${escape(labels.source)} · <bdi>${escape(ref)}</bdi></a>
          </article>`;
        }).join('')}
      </div>
      <button type="button" class="button print-practice" hidden>${escape(labels.print)}</button>
    </section>
    <p>${escape(labels.audio)} ${escape(copy.review)}</p>
    ${copy.related ? `<div class="actions">${copy.related.map(([url, label]) => {
      const href = url.startsWith('/') ? pathFor(language, url) : url;
      return `<a class="text-link" href="${escape(href)}">${escape(label)}</a>`;
    }).join('')}</div>` : ''}
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
