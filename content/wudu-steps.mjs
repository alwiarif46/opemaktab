const testimony = 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا عَبْدُ اللَّهِ وَرَسُولُهُ';
const references = ['https://quran.com/al-maidah/6', 'https://sunnah.com/bukhari:159', 'https://sunnah.com/muslim:234a', 'https://seekersguidance.org/answers/hanafi-fiqh/the-limits-of-washing-the-hair-of-the-face-in-wudu/'];

const wudu = {
  en: {
    title: 'Wudu Steps for Kids: How to Do Wudu, With Printable Chart',
    description: 'Learn how to do wudu step by step in the Hanafi school, with a printable chart for kids, the four obligatory acts and washing counts.',
    heading: 'Wudu steps for kids', intro: 'Wudu is the ritual washing for prayer. Follow this Hanafi learning chart to practise washing the face, arms and feet and wiping the head.',
    chart: 'The wudu sequence', print: 'Print the wudu chart', classes: 'Explore Islamic studies', prayer: 'Learn how to pray', quiz: 'Try the wudu quiz',
    counts: 'The chart shows a complete practice sequence. One complete wash of each required area fulfils the washing requirement. Wipe the head once.',
    steps: [['Begin with intention','Say Bismillah as you begin.'], ['Wash the hands','Wash both hands to the wrists three times.'], ['Rinse the mouth and nose','Rinse the mouth and gently rinse the nose, three times each.'], ['Wash the face','Wash the entire required area of the face three times.'], ['Wash the arms','Wash each arm including the elbow three times, right first.'], ['Wipe the head and ears','With wet hands, wipe the head once. Wipe the ears.'], ['Wash the feet','Wash each foot including the ankle three times, right first.']],
    dua: 'After wudu', meaning: 'I testify that there is no god worthy of worship except Allah, and that Muhammad is the servant of Allah and His messenger.',
    sources: 'References', sourceNames: ['Quran 5:6, the washing and wiping acts', 'Sahih al-Bukhari 159, an example of the washing sequence', 'Sahih Muslim 234a, testimony after wudu', 'SeekersGuidance, Hanafi guidance on washing the face'],
    review: 'Hanafi teaching notes and learning meanings are for teacher review.'
  },
  ur: {
    title: 'بچوں کے لیے وضو کا حنفی طریقہ | اوپن مکتب',
    description: 'پرنٹ چارٹ، چار فرض، دھونے کی تعداد اور گھر پر مشق کے مشوروں کے ساتھ وضو کا حنفی طریقہ سیکھیں۔',
    heading: 'بچوں کے لیے وضو کا طریقہ', intro: 'وضو نماز کی طہارت ہے۔ حنفی مشقی چارٹ سے چہرہ، بازو اور پاؤں دھونے اور سر کا مسح کرنے کی مشق کریں۔',
    chart: 'وضو کی ترتیب', print: 'وضو کا چارٹ پرنٹ کریں', classes: 'اسلامیات کی کلاسیں دیکھیں', prayer: 'نماز کا طریقہ سیکھیں', quiz: 'وضو کا کوئز حل کریں',
    counts: 'چارٹ مکمل مشقی ترتیب دکھاتا ہے۔ ہر فرض حصے کو ایک بار مکمل دھونا کافی ہے۔ سر کا مسح ایک بار کریں۔',
    steps: [['نیت سے شروع کریں','شروع کرتے وقت بسم اللہ کہیں۔'], ['ہاتھ دھوئیں','دونوں ہاتھ کلائیوں تک تین بار دھوئیں۔'], ['کلی کریں اور ناک میں پانی ڈالیں','منہ کی کلی اور ناک کی صفائی نرمی سے تین تین بار کریں۔'], ['چہرہ دھوئیں','چہرے کا پورا ضروری حصہ تین بار دھوئیں۔'], ['بازو دھوئیں','کہنی سمیت ہر بازو تین بار دھوئیں۔ دائیں سے شروع کریں۔'], ['سر اور کانوں کا مسح کریں','گیلے ہاتھوں سے ایک بار سر کا مسح کریں۔ کانوں کا بھی مسح کریں۔'], ['پاؤں دھوئیں','ٹخنے سمیت ہر پاؤں تین بار دھوئیں۔ دائیں سے شروع کریں۔']],
    dua: 'وضو کے بعد', meaning: 'میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی عبادت کے لائق نہیں اور محمد اللہ کے بندے اور رسول ہیں۔',
    sources: 'حوالے', sourceNames: ['قرآن ۵:۶، دھونے اور مسح کے اعمال','صحیح بخاری ۱۵۹، وضو کے عمل کی مثال','صحیح مسلم ۲۳۴ الف، وضو کے بعد شہادت','سیکرز گائیڈنس، چہرہ دھونے کی حنفی رہنمائی'],
    review: 'حنفی تدریسی وضاحت اور آسان معنی اساتذہ کے جائزے کے لیے ہیں۔'
  },
  hi: {
    title: 'बच्चों के लिए हनफ़ी तरीक़े से वुज़ू के चरण | ओपन मकतब',
    description: 'प्रिंट चार्ट, चार फ़र्ज़, धोने की गिनती और घर पर अभ्यास की मदद से हनफ़ी तरीक़े से वुज़ू सीखें।',
    heading: 'बच्चों के लिए वुज़ू का तरीक़ा', intro: 'वुज़ू नमाज़ के लिए पाकी हासिल करने का तरीक़ा है। हनफ़ी चार्ट से चेहरा, बाज़ू और पैर धोने और सिर का मसह करने का अभ्यास करें।',
    chart: 'वुज़ू के चरण', print: 'वुज़ू चार्ट प्रिंट करें', classes: 'इस्लामी तालीम की कक्षाएँ देखें', prayer: 'नमाज़ पढ़ना सीखें', quiz: 'वुज़ू का क्विज़ हल करें',
    counts: 'चार्ट पूरा अभ्यास दिखाता है। जिन हिस्सों को धोना ज़रूरी है उन्हें एक बार पूरा धोना काफ़ी है। सिर का मसह एक बार करें।',
    steps: [['नीयत से शुरू करें','शुरू करते समय बिस्मिल्लाह कहें।'], ['हाथ धोएँ','दोनों हाथ कलाइयों तक तीन बार धोएँ।'], ['मुँह और नाक साफ़ करें','कुल्ली करें और नाक को आराम से धोएँ। दोनों काम तीन बार करें।'], ['चेहरा धोएँ','चेहरे का पूरा ज़रूरी हिस्सा तीन बार धोएँ।'], ['बाज़ू धोएँ','कोहनी समेत हर बाज़ू तीन बार धोएँ। दाएँ से शुरू करें।'], ['सिर और कानों का मसह करें','गीले हाथ से सिर का मसह एक बार करें। कानों का भी मसह करें।'], ['पैर धोएँ','टखने समेत हर पैर तीन बार धोएँ। दाएँ से शुरू करें।']],
    dua: 'वुज़ू के बाद', meaning: 'मैं गवाही देता हूँ कि अल्लाह के सिवा कोई इबादत के लायक़ नहीं और मुहम्मद अल्लाह के बंदे और रसूल हैं।',
    sources: 'संदर्भ', sourceNames: ['क़ुरआन 5:6, धोने और मसह के काम','सहीह अल-बुख़ारी 159, वुज़ू के क्रम का उदाहरण','सहीह मुस्लिम 234a, वुज़ू के बाद गवाही','सीकर्स गाइडेंस, चेहरा धोने पर हनफ़ी जानकारी'],
    review: 'हनफ़ी पढ़ाई की जानकारी और आसान अर्थ शिक्षकों की समीक्षा के लिए हैं।'
  }
};

export function wuduPage(language, pathFor, escape) {
  const copy = wudu[language];
  return [copy, `<section class="wrap maktab-intro">
    <header><h1>${escape(copy.heading)}</h1><p class="intro">${escape(copy.intro)}</p>
      <div class="actions"><a class="button" href="${pathFor(language,'/classes/islamic-studies/')}">${escape(copy.classes)}</a><a class="text-link" href="${pathFor(language, '/learn/how-to-pray/')}">${escape(copy.prayer)}</a><a class="text-link" href="${pathFor(language, '/quizzes/wudu/')}">${escape(copy.quiz)}</a></div>
    </header>
    <section class="course-exercise printable-practice" aria-labelledby="wudu-chart">
      <h2 id="wudu-chart">${escape(copy.chart)}</h2><p>${escape(copy.counts)}</p>
      <ol class="wudu-chart">
        ${copy.steps.map(([step, action]) => `<li><strong>${escape(step)}</strong><p>${escape(action)}</p></li>`).join('')}
      </ol>
      <h3>${escape(copy.dua)}</h3><p class="wudu-arabic" lang="ar" dir="rtl">${testimony}</p><p>${escape(copy.meaning)}</p>
      <button type="button" class="button print-practice" hidden>${escape(copy.print)}</button>
    </section>
    <p>${escape(copy.review)}</p>
    <section class="course-references"><h2>${escape(copy.sources)}</h2>
      <ul>${references.map((url,i) => `<li><a href="${url}">${escape(copy.sourceNames[i])}</a></li>`).join('')}</ul>
    </section>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
