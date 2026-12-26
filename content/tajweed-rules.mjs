const examples = [
  ['قُلْ', '112:1'], ['مِنْ أَلْفِ', '97:3'], ['تَرْمِيهِم بِحِجَارَةٍ', '105:4'],
  ['أَحَدٌ', '112:1'], ['لَا', '109:2'], ['الْخَنَّاسِ', '114:4'], ['لَا رَيْبَ فِيهِ', '2:2']
];

export const tajweed = {
  en: {
    title: 'Tajweed Rules for Beginners and Kids | Open Maktab',
    description: 'Learn where to start with tajweed. Use a printable rule chart and Quran examples for makharij, noon and meem sākinah, qalqalah, madd, ghunnah and stopping.',
    heading: 'Tajweed rules for beginners',
    intro: 'Find the letter, mark or junction in the printed verse. Then listen to a teacher read that part and practise one correction at a time.',
    chart: 'Printable tajweed rule chart', print: 'Print the rule chart',
    quran: 'Quran classes', qaida: 'Review Qaida reading', next: 'Read short surahs',
    references: 'Sources', foundation: 'Quran 73:4 · measured recitation',
    ruleSource: 'About Tajweed · teaching reference', verse: 'Open Quran',
    review: 'The teaching notes await teacher review. Approved audio examples are pending.',
    rules: [
      ['Makharij', 'Listen to the first qaf. Compare its articulation with kaf using a teacher’s model.'],
      ['Noon sākinah and tanwīn', 'Read across the word boundary. Hamzah follows noon sākinah, so this is a clear-noon example.'],
      ['Meem sākinah', 'The last meem of the first word meets baa in continued reading. Listen for ikhfāʾ shafawī.'],
      ['Qalqalah', 'Stop at the verse end and listen to the release of the final dal without an added vowel.'],
      ['Madd', 'Listen to the natural length of alif in the opening word. Follow the teacher’s steady pace.'],
      ['Ghunnah', 'Find the doubled noon in the last word and listen for nasal resonance.'],
      ['Stopping and restarting', 'Open the full verse to find the paired stop signs in your edition. Look for them around this excerpt.']
    ]
  },
  ur: {
    title: 'بچوں اور ابتدائی طلبہ کے لیے تجوید کے قواعد | اوپن مکتب',
    description: 'تجوید کے بنیادی قواعد پڑھیں۔ مخارج، نون و میم ساکن، قلقلہ، مد، غنہ اور وقف کی قرآنی مثالوں کا پرنٹ چارٹ دیکھیں۔',
    heading: 'تجوید کے ابتدائی قواعد',
    intro: 'آیت میں حرف، نشان یا دو لفظوں کا جوڑ تلاش کریں۔ استاد سے متعلقہ حصہ سنیں اور ایک وقت میں ایک اصلاح کی مشق کریں۔',
    chart: 'تجوید کے قواعد کا پرنٹ چارٹ', print: 'قواعد کا چارٹ پرنٹ کریں',
    quran: 'قرآن کی کلاسیں', qaida: 'قاعدے کی دہرائی کریں', next: 'مختصر سورتیں پڑھیں',
    references: 'حوالے', foundation: 'قرآن ۷۳:۴، ٹھہر ٹھہر کر تلاوت',
    ruleSource: 'اباؤٹ تجوید، تدریسی حوالہ', verse: 'قرآن کھولیں',
    review: 'تدریسی رہنمائی اساتذہ کے جائزے کے لیے ہے۔ منظور شدہ آڈیو مثالیں ابھی دستیاب نہیں۔',
    rules: [
      ['مخارج', 'پہلے قاف کو سنیں۔ استاد کے نمونے سے اس کا مخرج کاف کے ساتھ ملائیں اور فرق دیکھیں۔'],
      ['نون ساکن اور تنوین', 'دونوں لفظ ملا کر پڑھیں۔ نون ساکن کے بعد ہمزہ ہے، اس لیے نون واضح پڑھی جاتی ہے۔'],
      ['میم ساکن', 'ملا کر پڑھنے پر پہلے لفظ کے آخر میں میم کے بعد با ہے۔ اخفا شفوی سنیں۔'],
      ['قلقلہ', 'آیت کے آخر پر رکیں اور آخری دال کو نئی حرکت بڑھائے بغیر سنیں۔'],
      ['مد', 'پہلے لفظ میں الف کی قدرتی لمبائی سنیں۔ استاد کی برابر رفتار کے ساتھ پڑھیں۔'],
      ['غنہ', 'آخری لفظ میں تشدید والی نون دکھائیں اور ناک کی آواز سنیں۔'],
      ['وقف اور ابتدا', 'مکمل آیت میں اپنے نسخے کے دونوں نشان تلاش کریں۔ انہیں اس عبارت کے آس پاس دیکھیں۔']
    ]
  },
  hi: {
    title: 'बच्चों और शुरुआती पाठकों के लिए तजवीद के नियम | ओपन मकतब',
    description: 'मख़ारिज़, नून और मीम साकिन, क़लक़ला, मद्द, ग़ुन्ना और वक़्फ़ की क़ुरआनी मिसालें और प्रिंट चार्ट देखें।',
    heading: 'तजवीद के शुरुआती नियम',
    intro: 'आयत में अक्षर, निशान या दो शब्दों का जोड़ पहचानें। फिर वह हिस्सा शिक्षक से सुनें और एक समय में एक सुधार की मश्क करें।',
    chart: 'तजवीद के नियमों का प्रिंट चार्ट', print: 'नियमों का चार्ट प्रिंट करें',
    quran: 'क़ुरआन की कक्षाएँ', qaida: 'क़ायदा दोहराएँ', next: 'छोटी सूरतें पढ़ें',
    references: 'संदर्भ', foundation: 'क़ुरआन 73:4 · ठहरकर पढ़ना',
    ruleSource: 'अबाउट तजवीद · पढ़ाई का संदर्भ', verse: 'क़ुरआन खोलें',
    review: 'पढ़ाई के लिखित संकेत शिक्षक समीक्षा के लिए हैं। मंज़ूर की गई ऑडियो मिसालें अभी उपलब्ध नहीं हैं।',
    rules: [
      ['मख़ारिज़', 'पहला क़ाफ़ सुनें। शिक्षक के नमूने से उसके उच्चारण की तुलना काफ़ से करें।'],
      ['नून साकिन और तनवीन', 'दोनों शब्द जोड़कर पढ़ें। नून साकिन के बाद हम्ज़ा है, इसलिए नून साफ़ पढ़ा जाता है।'],
      ['मीम साकिन', 'आगे पढ़ने पर पहले शब्द के आख़िरी मीम के बाद बा है। इख़फ़ा शफ़वी को सुनें।'],
      ['क़लक़ला', 'आयत पर रुकें और आख़िरी दाल की आवाज़ सुनें। नई हरकत न जोड़ें।'],
      ['मद्द', 'पहले शब्द में अलिफ़ की प्राकृतिक लंबाई सुनें। शिक्षक की स्थिर गति के साथ पढ़ें।'],
      ['ग़ुन्ना', 'आख़िरी शब्द में शद्दा वाला नून ढूँढ़ें और नाक की गूँज सुनें।'],
      ['रुकना और फिर शुरू करना', 'पूरी आयत खोलकर अपने संस्करण में दोनों वक़्फ़ के निशान देखें। इस अंश के आस-पास उन्हें ढूँढ़ें।']
    ]
  }
};

export function tajweedPage(language, pathFor, escape) {
  const copy = tajweed[language];
  return `<section class="wrap maktab-intro tajweed-page">
    <header>
      <h1>${escape(copy.heading)}</h1><p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/classes/quran/')}">${escape(copy.quran)}</a>
        <a class="text-link" href="${pathFor(language, '/learn/noorani-qaida/lesson-14/')}">${escape(copy.qaida)}</a>
        <a class="text-link" href="${pathFor(language, '/learn/short-surahs/')}">${escape(copy.next)}</a>
      </div>
    </header>
    <section class="course-exercise printable-practice tajweed-chart" aria-labelledby="tajweed-chart">
      <h2 id="tajweed-chart">${escape(copy.chart)}</h2>
      <div class="class-grid">${copy.rules.map(([rule, explanation], i) => {
        const [arabic, verse] = examples[i];
        return `<article class="class-card tajweed-rule">
          <h3>${escape(rule)}</h3><p class="tajweed-example" lang="ar" dir="rtl">${escape(arabic)}</p>
          <p>${escape(explanation)}</p>
          <a class="text-link" href="https://quran.com/${verse}">${escape(copy.verse)} <bdi>${verse}</bdi></a>
        </article>`;
      }).join('')}</div>
      <button class="button print-practice" type="button" hidden>${escape(copy.print)}</button>
    </section>
    <p>${escape(copy.review)}</p>
    <section class="course-references" aria-labelledby="tajweed-sources">
      <h2 id="tajweed-sources">${escape(copy.references)}</h2>
      <ul><li><a href="https://quran.com/73/4">${escape(copy.foundation)}</a></li>
      <li><a href="https://www.abouttajweed.com/">${escape(copy.ruleSource)}</a></li></ul>
    </section>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`;
}
