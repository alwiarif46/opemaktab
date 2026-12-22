const rakahs = [2,4,4,3,4];
const sayings = ['اللَّهُ أَكْبَرُ', 'سُبْحَانَ رَبِّيَ الْعَظِيمِ', 'سُبْحَانَ رَبِّيَ الْأَعْلَى', 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ'];
const references = ['https://quran.com/al-baqarah/144','https://sunnah.com/bukhari:757','https://sunnah.com/bukhari:831','https://sunnah.com/muslim:479a'];

const copy = {
  en: {
    title: 'How to Pray Salah for Kids: Hanafi Steps and Rakahs | Open Maktab',
    description: 'Learn Hanafi salah with a two-rakah practice guide, daily fard rakah counts, key Arabic phrases and a printable guide for families.',
    heading: 'How to pray salah', intro: 'Learn the order of a two-rakah prayer with this Hanafi practice guide. Check how many obligatory rakahs are in each daily prayer.',
    print: 'Print the prayer guide', wudu: 'Learn the steps of wudu', qunoot: 'Read dua qunoot', quiz: 'Try the salah quiz', girls: 'Hanafi prayer guide for girls', chart: 'Practise two rakahs in order',
    steps: [['Begin standing','Face the qiblah and begin with the opening takbir. Recite al-Fatihah and another passage as taught.'], ['Bow and stand','Bow in ruku. Become still, then return upright.'], ['Make two prostrations','Prostrate, sit briefly, and make the second prostration.'], ['Repeat for the second rakah','Stand again, recite, bow, rise and complete two prostrations.'], ['Complete the final sitting','Recite tashahhud and the closing recitations with your teacher’s guidance, then end with salam.']],
    table: 'Obligatory rakahs in the five daily prayers', prayer: 'Prayer', fard: 'Fard rakahs', prayers: ['Fajr','Dhuhr','Asr','Maghrib','Isha'],
    words: 'Words you will hear in prayer', meanings: [['Opening takbir','Allah is greatest.'], ['Bowing','Glory be to my Lord, the Magnificent.'], ['Prostration','Glory be to my Lord, the Most High.'], ['Closing greeting','Peace and Allah’s mercy be upon you.']],
    sources: 'References', sourceNames: ['Quran 2:144, facing the qiblah','Sahih al-Bukhari 757, the movements of prayer','Sahih al-Bukhari 831, tashahhud','Sahih Muslim 479a, what is said in bowing and prostration'],
    review: 'Hanafi teaching notes and learning meanings are for teacher review. Use a qualified teacher for pronunciation and posture.'
  },
  ur: {
    title: 'بچوں کے لیے حنفی نماز کا طریقہ اور رکعتیں | اوپن مکتب',
    description: 'دو رکعت کی مشق، روزانہ فرض رکعتوں کے جدول، اہم عربی الفاظ اور پرنٹ رہنمائی سے حنفی نماز کا طریقہ سیکھیں۔',
    heading: 'نماز کیسے پڑھیں؟', intro: 'حنفی مشقی رہنمائی سے دو رکعت نماز کی ترتیب سیکھیں اور ہر نماز کی فرض رکعتوں کی تعداد دیکھیں۔',
    print: 'نماز کی رہنمائی پرنٹ کریں', wudu: 'وضو کا طریقہ سیکھیں', qunoot: 'دعائے قنوت پڑھیں', quiz: 'نماز کا کوئز حل کریں', girls: 'لڑکیوں کی حنفی نماز کی رہنمائی', chart: 'دو رکعت کی مشق کریں',
    steps: [['کھڑے ہو کر شروع کریں','قبلے کی طرف رخ کریں اور تکبیرِ تحریمہ سے شروع کریں۔ استاد کی ہدایت کے مطابق فاتحہ اور مزید قراءت کریں۔'], ['رکوع کریں اور کھڑے ہوں','رکوع میں ٹھہرنے کے بعد سیدھے کھڑے ہوں۔'], ['دو سجدے کریں','سجدہ کریں، تھوڑی دیر بیٹھیں اور دوسرا سجدہ کریں۔'], ['دوسری رکعت دہرائیں','دوبارہ کھڑے ہوں، قراءت کریں، رکوع سے اٹھیں اور دو سجدے کریں۔'], ['آخری نشست مکمل کریں','استاد کی رہنمائی سے تشہد اور آخری اذکار پڑھیں، پھر سلام پھیریں۔']],
    table: 'پانچ نمازوں کی فرض رکعتیں', prayer: 'نماز', fard: 'فرض رکعتیں', prayers: ['فجر','ظہر','عصر','مغرب','عشا'],
    words: 'نماز کے بعض الفاظ', meanings: [['ابتدائی تکبیر','اللہ سب سے بڑا ہے۔'], ['رکوع','میرا عظمت والا رب پاک ہے۔'], ['سجدہ','میرا بلند ترین رب پاک ہے۔'], ['اختتامی سلام','تم پر سلامتی اور اللہ کی رحمت ہو۔']],
    sources: 'حوالے', sourceNames: ['قرآن ۲:۱۴۴، قبلہ کی طرف رخ','صحیح بخاری ۷۵۷، نماز کے اعمال','صحیح بخاری ۸۳۱، تشہد','صحیح مسلم ۴۷۹ الف، رکوع اور سجدے کے اذکار'],
    review: 'حنفی تدریسی وضاحت اور آسان معنی اساتذہ کے جائزے کے لیے ہیں۔ ادائیگی اور طریقہ کسی مستند استاد سے سیکھیں۔'
  },
  hi: {
    title: 'बच्चों के लिए हनफ़ी नमाज़ का तरीक़ा और रकअतें | ओपन मकतब',
    description: 'दो रकअत का अभ्यास, रोज़ की फ़र्ज़ रकअतों की तालिका, अरबी वाक्य और परिवारों के लिए प्रिंट गाइड।',
    heading: 'नमाज़ कैसे पढ़ें?', intro: 'इस हनफ़ी मार्गदर्शिका से दो रकअत नमाज़ का क्रम सीखें और पाँचों नमाज़ों की फ़र्ज़ रकअतों की संख्या देखें।',
    print: 'नमाज़ की गाइड प्रिंट करें', wudu: 'वुज़ू के चरण सीखें', qunoot: 'दुआ क़ुनूत पढ़ें', quiz: 'नमाज़ का क्विज़ हल करें', girls: 'लड़कियों की हनफ़ी नमाज़ की गाइड', chart: 'दो रकअत की क्रम से मश्क करें',
    steps: [['खड़े होकर शुरू करें','क़िबले की ओर मुड़ें और शुरुआती तकबीर कहें। शिक्षक के बताए अनुसार अल-फ़ातिहा और एक और सूरह या अंश पढ़ें।'], ['रुकू करें और खड़े हों','रुकू में ठहरें, फिर सीधे खड़े हों।'], ['दो सजदे करें','सजदा करें, थोड़ी देर बैठें और दूसरा सजदा करें।'], ['दूसरी रकअत दोहराएँ','फिर खड़े होकर पढ़ें, रुकू करें, सीधे हों और दो सजदे करें।'], ['आख़िरी बैठक पूरी करें','शिक्षक के बताए अनुसार तशह्हुद और आख़िरी दुआएँ पढ़ें, फिर सलाम फेरें।']],
    table: 'पाँच वक़्त की नमाज़ की फ़र्ज़ रकअतें', prayer: 'नमाज़', fard: 'फ़र्ज़ रकअतें', prayers: ['फ़ज्र','ज़ुहर','अस्र','मग़रिब','इशा'],
    words: 'नमाज़ में पढ़े जाने वाले कुछ शब्द', meanings: [['शुरुआती तकबीर','अल्लाह सबसे बड़ा है।'], ['रुकू','मेरा महान रब पाक है।'], ['सजदा','मेरा सबसे बुलंद रब पाक है।'], ['आख़िरी सलाम','तुम पर सलामती और अल्लाह की रहमत हो।']],
    sources: 'संदर्भ', sourceNames: ['क़ुरआन 2:144, क़िबले की ओर रुख़','सहीह अल-बुख़ारी 757, नमाज़ के काम','सहीह अल-बुख़ारी 831, तशह्हुद','सहीह मुस्लिम 479a, रुकू और सजदे के शब्द'],
    review: 'हनफ़ी पढ़ाई की जानकारी और आसान अर्थ शिक्षकों की समीक्षा के लिए हैं। उच्चारण और मुद्राएँ किसी योग्य शिक्षक से सीखें।'
  }
};

export function prayerPage(language, pathFor, escape) {
  const labels = copy[language];
  const number = new Intl.NumberFormat(language);
  return [labels, `<section class="wrap maktab-intro">
    <header><h1>${escape(labels.heading)}</h1><p class="intro">${escape(labels.intro)}</p>
      <div class="actions"><a class="button" href="${pathFor(language, '/learn/wudu-steps/')}">${escape(labels.wudu)}</a><a class="text-link" href="${pathFor(language, '/learn/dua-qunoot/')}">${escape(labels.qunoot)}</a><a class="text-link" href="${pathFor(language, '/learn/how-to-pray/girls/')}">${escape(labels.girls)}</a><a class="text-link" href="${pathFor(language, '/quizzes/salah/')}">${escape(labels.quiz)}</a></div>
    </header>
    <section class="course-exercise printable-practice" aria-labelledby="salah-chart">
      <h2 id="salah-chart">${escape(labels.chart)}</h2>
      <ol class="wudu-chart">${labels.steps.map(([name,text])=>`<li><strong>${escape(name)}</strong><p>${escape(text)}</p></li>`).join('')}</ol>
      <table class="rakah-table">
        <caption>${escape(labels.table)}</caption>
        <thead><tr><th scope="col">${escape(labels.prayer)}</th><th scope="col">${escape(labels.fard)}</th></tr></thead>
        <tbody>${labels.prayers.map((prayer,i)=>`<tr><th scope="row">${escape(prayer)}</th><td>${number.format(rakahs[i])}</td></tr>`).join('')}</tbody>
      </table>
      <h3>${escape(labels.words)}</h3>
      <dl class="prayer-words">${sayings.map((arabic,i)=>`<div><dt><strong>${escape(labels.meanings[i][0])}</strong><span lang="ar" dir="rtl">${arabic}</span></dt><dd>${escape(labels.meanings[i][1])}</dd></div>`).join('')}</dl>
      <button type="button" class="button print-practice" hidden>${escape(labels.print)}</button>
    </section>
    <p>${escape(labels.review)}</p>
    <section class="course-references"><h2>${escape(labels.sources)}</h2><ul>${references.map((url,i)=>`<li><a href="${url}">${escape(labels.sourceNames[i])}</a></li>`).join('')}</ul></section>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
