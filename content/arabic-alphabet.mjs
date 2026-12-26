const letters = [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];

export const arabicAlphabet = {
  en: {
    title: 'Learn the Arabic Alphabet for Kids | Open Maktab',
    description: 'Learn all 28 Arabic letters with a printable alphabet chart, letter names, dot comparisons and practice for reading from right to left.',
    heading: 'Learn the Arabic alphabet for kids',
    intro: 'Start with a few letters. Compare their shapes and dots, then practise recognising them in a new order.',
    chart: 'Printable chart of the 28 Arabic letters', print: 'Print the alphabet chart',
    qaida: 'Open the Qaida lessons', joins: 'Practise joined forms', review: 'The names are reading cues. Pronunciation notes are pending teacher review, and approved audio is not yet available.',
    source: 'Arabic alphabet reference from Encyclopaedia Britannica',
    names: ['Alif','Baa','Taa','Thaa','Jeem','Ḥaa','Khaa','Daal','Dhaal','Raa','Zaay','Seen','Sheen','Ṣaad','Ḍaad','Ṭaa','Ẓaa','Ayn','Ghayn','Faa','Qaaf','Kaaf','Laam','Meem','Noon','Haa','Waw','Yaa']
  },
  ur: {
    title: 'بچوں کے لیے عربی حروفِ تہجی | اوپن مکتب',
    description: 'عربی کے ۲۸ حروف، نام، نقطوں کی پہچان اور دائیں سے بائیں پڑھنے کی مشق کے لیے پرنٹ چارٹ۔',
    heading: 'بچوں کے لیے عربی حروفِ تہجی',
    intro: 'چند حروف سے آغاز کریں۔ شکلوں اور نقطوں کا فرق دیکھیں، پھر ان حروف کو نئی ترتیب میں پہچاننے کی مشق کریں۔',
    chart: 'عربی کے ۲۸ حروف کا پرنٹ چارٹ', print: 'حروف کا چارٹ پرنٹ کریں',
    qaida: 'قاعدے کے اسباق کھولیں', joins: 'جڑی ہوئی شکلوں کی مشق کریں', review: 'نام پہچان میں مدد کے لیے ہیں۔ تلفظ کی رہنمائی اساتذہ کے جائزے کے لیے ہے اور منظور شدہ آڈیو ابھی دستیاب نہیں۔',
    source: 'بریٹانیکا میں عربی حروفِ تہجی کا حوالہ',
    names: ['الف','با','تا','ثا','جیم','حا','خا','دال','ذال','را','زا','سین','شین','صاد','ضاد','طا','ظا','عین','غین','فا','قاف','کاف','لام','میم','نون','ہا','واو','یا']
  },
  hi: {
    title: 'बच्चों के लिए अरबी वर्णमाला सीखें | ओपन मकतब',
    description: 'अरबी के 28 अक्षर नामों और प्रिंट चार्ट के साथ सीखें। बिंदुओं का फ़र्क़ और दाईं से बाईं ओर पढ़ने की मश्क करें।',
    heading: 'बच्चों के लिए अरबी वर्णमाला',
    intro: 'कुछ अक्षरों से शुरू करें। उनकी आकृतियों और बिंदुओं की तुलना करें, फिर नया क्रम रखकर पहचानने की मश्क करें।',
    chart: 'अरबी के 28 अक्षरों का प्रिंट चार्ट', print: 'वर्णमाला का चार्ट प्रिंट करें',
    qaida: 'क़ायदा के पाठ खोलें', joins: 'जुड़े हुए अक्षरों का अभ्यास करें', review: 'नाम अक्षर पहचानने में मदद देते हैं। उच्चारण के संकेत शिक्षक समीक्षा के लिए हैं और मंज़ूर की गई ऑडियो अभी उपलब्ध नहीं है।',
    source: 'एनसाइक्लोपीडिया ब्रिटानिका में अरबी वर्णमाला',
    names: ['अलिफ़','बा','ता','था','जीम','हा-ए-हुत्ती','ख़ा','दाल','धाल','रा','ज़ाय','सीन','शीन','साद','दाद','तोए','ज़ोए','ऐन','ग़ैन','फ़ा','क़ाफ़','काफ़','लाम','मीम','नून','हा-ए-हव्वज़','वाव','या']
  }
};

export function arabicAlphabetPage(language, pathFor, escape) {
  const copy = arabicAlphabet[language];
  return `<section class="wrap maktab-intro alphabet-page">
    <header>
      <h1>${escape(copy.heading)}</h1><p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/learn/noorani-qaida/')}">${escape(copy.qaida)}</a>
        <a class="text-link" href="${pathFor(language, '/learn/noorani-qaida/lesson-8/')}">${escape(copy.joins)}</a>
      </div>
    </header>
    <section class="course-exercise printable-practice alphabet-chart" aria-labelledby="alphabet-chart">
      <h2 id="alphabet-chart">${escape(copy.chart)}</h2>
      <dl class="practice-letters alphabet-letters" dir="rtl">
        ${letters.map((letter, i) => `<div><dt lang="ar" dir="rtl">${letter}</dt><dd dir="${language === 'ur' ? 'rtl' : 'ltr'}">${escape(copy.names[i])}</dd></div>`).join('')}
      </dl>
      <button type="button" class="button print-practice" hidden>${escape(copy.print)}</button>
    </section>
    <p>${escape(copy.review)}</p>
    <div class="course-references"><p><a href="https://www.britannica.com/topic/Arabic-alphabet">${escape(copy.source)}</a></p></div>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`;
}
