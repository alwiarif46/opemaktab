import activities from './ramadan-activities.json' with { type: 'json' };
import { dailyDuaMeanings } from './daily-dua-meanings.mjs';

const focus = [0,13,21,5,24,10,23,3,16,15,19,16,3,18,24,13,5,15,14,21,20,18,23,16,22,24,19,11,13,21];
const iftar = 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ';
const references = [
  'https://quran.com/al-baqarah/183-185', 'https://sunnah.com/bukhari:1923', 'https://sunnah.com/abudawud:2357',
  'https://quran.com/al-qadr', 'https://sunnah.com/bukhari:2017', 'https://sunnah.com/tirmidhi:3513'
];

const copy = {
  en: {
    title: '30-Day Ramadan Plan for Kids and Families | Open Maktab',
    description: 'A printable Ramadan plan for families with 30 daily activities, good deeds, dua prompts and guidance on suhoor, iftar, taraweeh and Eid.',
    heading: 'A 30-day Ramadan plan for kids', intro: 'Choose a small good deed, dua and activity each day. Adapt the plan for your children’s ages and follow your local Ramadan dates.',
    label: 'Ramadan family planner', print: 'Print the 30-day plan', duas: 'Explore daily duas', quiz: 'Try the Ramadan quiz',
    note: 'The duas are study prompts. They are not assigned to particular dates. If your month has 29 days, use the last row as an Eid reflection.',
    columns: ['Day','Good deed','Dua to practise','Family activity'],
    iftar: 'Dua after breaking the fast', meaning: 'The thirst is gone, the veins are moistened, and the reward is assured, if Allah wills.',
    sources: 'References', sourceNames: ['Quran 2:183–185, fasting and Ramadan','Sahih al-Bukhari 1923, suhoor','Sunan Abi Dawud 2357, after breaking the fast','Surah Al-Qadr, Quran 97','Sahih al-Bukhari 2017, the last ten nights','Jami at-Tirmidhi 3513, asking for pardon'],
    review: 'The learning notes and dua meaning are for teacher review.'
  },
  ur: {
    title: 'بچوں اور خاندانوں کے لیے رمضان کا ۳۰ روزہ منصوبہ | اوپن مکتب',
    description: 'رمضان کے ۳۰ دنوں کی سرگرمیوں، نیک اعمال، دعاؤں، سحری، افطار، تراویح اور عید کے لیے پرنٹ منصوبہ۔',
    heading: 'بچوں کے لیے رمضان کا ۳۰ روزہ منصوبہ', intro: 'روزانہ ایک چھوٹا نیک کام، ایک دعا اور ایک سرگرمی چنیں۔ منصوبہ بچوں کی عمر اور مقامی تاریخوں کے مطابق اپنائیں۔',
    label: 'خاندان کے لیے رمضان کا منصوبہ', print: '۳۰ روزہ منصوبہ پرنٹ کریں', duas: 'روزمرہ دعائیں دیکھیں', quiz: 'رمضان کا کوئز حل کریں',
    note: 'دعائیں مشق کے لیے ہیں اور مخصوص تاریخوں کے لیے مقرر نہیں۔ اگر مہینہ ۲۹ دن کا ہو تو آخری سرگرمی عید پر کریں۔',
    columns: ['دن','نیک کام','مشق کی دعا','خاندانی سرگرمی'],
    iftar: 'افطار کے بعد کی دعا', meaning: 'پیاس ختم ہوگئی، رگیں تر ہوگئیں اور اگر اللہ چاہے تو اجر ثابت ہوگیا۔',
    sources: 'حوالے', sourceNames: ['قرآن ۲:۱۸۳–۱۸۵، روزہ اور رمضان','صحیح بخاری ۱۹۲۳، سحری','سنن ابی داؤد ۲۳۵۷، افطار کے بعد','قرآن ۹۷، سورۃ القدر','صحیح بخاری ۲۰۱۷، آخری دس راتیں','جامع ترمذی ۳۵۱۳، معافی کی دعا'],
    review: 'تعلیمی وضاحت اور دعا کے معنی اساتذہ کے جائزے کے لیے ہیں۔'
  },
  hi: {
    title: 'बच्चों और परिवारों के लिए रमज़ान की 30 दिन की योजना | ओपन मकतब',
    description: 'रमज़ान के 30 दिन के काम, दुआएँ, पारिवारिक गतिविधियाँ, सहरी, इफ़्तार, तरावीह और ईद के लिए प्रिंट योजना।',
    heading: 'बच्चों के लिए रमज़ान की 30 दिन की योजना', intro: 'हर दिन एक नेक काम, एक दुआ और एक गतिविधि चुनें। अपने बच्चों की उम्र और स्थानीय रमज़ान की तारीख़ों के अनुसार योजना बदलें।',
    label: 'रमज़ान की पारिवारिक योजना', print: '30 दिन की योजना प्रिंट करें', duas: 'रोज़ की दुआएँ देखें', quiz: 'रमज़ान का क्विज़ हल करें',
    note: 'दुआएँ अभ्यास के लिए हैं और किसी ख़ास तारीख़ के लिए तय नहीं हैं। महीना 29 दिन का हो तो आख़िरी गतिविधि ईद पर कर सकते हैं।',
    columns: ['दिन','नेक काम','अभ्यास की दुआ','पारिवारिक गतिविधि'],
    iftar: 'इफ़्तार के बाद की दुआ', meaning: 'प्यास चली गई, रगें तर हो गईं और अल्लाह चाहे तो सवाब पक्का हो गया।',
    sources: 'संदर्भ', sourceNames: ['क़ुरआन 2:183–185, रोज़ा और रमज़ान','सहीह अल-बुख़ारी 1923, सहरी','सुनन अबू दाऊद 2357, इफ़्तार के बाद','क़ुरआन 97, सूरह अल-क़द्र','सहीह अल-बुख़ारी 2017, आख़िरी दस रातें','जामिअ अत-तिर्मिज़ी 3513, माफ़ी की दुआ'],
    review: 'सीखने की जानकारी और दुआ का अर्थ शिक्षक की समीक्षा के लिए हैं।'
  }
};

export function ramadanPage(language, pathFor, escape) {
  const labels = copy[language];
  const number = new Intl.NumberFormat(language);
  // Each entry is one string: the good deed, a line break, then the activity.
  const rows = activities[language].map(([entry]) => entry.split('\n')).map(([deed, activity], i) => [
    number.format(i+1), escape(deed),
    `<a href="${pathFor(language, '/learn/duas/')}#dua-${focus[i]+1}">${escape(dailyDuaMeanings[language][focus[i]][0])}</a>`, escape(activity)
  ]);
  return [labels, `<section class="wrap maktab-intro ramadan-page">
    <header><h1>${escape(labels.heading)}</h1><p class="intro">${escape(labels.intro)}</p>
      <div class="actions"><a class="button" href="${pathFor(language, '/learn/duas/')}">${escape(labels.duas)}</a><a class="text-link" href="${pathFor(language, '/quizzes/ramadan/')}">${escape(labels.quiz)}</a></div>
    </header>
    <section class="course-exercise printable-practice" aria-labelledby="ramadan-chart">
      <h2 id="ramadan-chart">${escape(labels.label)}</h2><p>${escape(labels.note)}</p>
      <button type="button" class="button print-practice" hidden>${escape(labels.print)}</button>
      <table class="rakah-table ramadan-table" aria-labelledby="ramadan-chart">
        <thead><tr>${labels.columns.map(column=>`<th scope="col">${escape(column)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([day,deed,dua,activity])=>`<tr><th scope="row">${day}</th><td>${deed}</td><td>${dua}</td><td>${activity}</td></tr>`).join('')}</tbody>
      </table>
      <ol class="ramadan-cards">${rows.map(([day,deed,dua,activity])=>`<li><h3>${escape(labels.columns[0])} ${day} · ${deed}</h3><p>${activity}</p><p>${escape(labels.columns[2])} · ${dua}</p></li>`).join('')}</ol>
      <h3>${escape(labels.iftar)}</h3><p class="wudu-arabic" lang="ar" dir="rtl">${iftar}</p><p>${escape(labels.meaning)}</p>
    </section>
    <p>${escape(labels.review)}</p>
    <section class="course-references"><h2>${escape(labels.sources)}</h2><ul>
    ${references.map((url,i)=>`<li><a href="${url}">${escape(labels.sourceNames[i])}</a></li>`).join('')}
    </ul></section>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
