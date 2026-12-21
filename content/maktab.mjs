const historySource = 'https://www.britannica.com/topic/maktab';
const dictionarySource = 'https://www.rekhtadictionary.com/meaning-of-maktab';

export const maktab = {
  en: {
    title: 'What Is a Maktab? Meaning and What Kids Learn | Open Maktab',
    description: 'Learn the meaning of maktab, how it differs from a madrasah or Islamic school, what children study and how to choose an online or in-person programme.',
    heading: 'What is a maktab?',
    intro: 'A maktab is an elementary school or programme where children typically learn Quran reading and the foundations of Islamic practice. The term and curriculum vary by community.',
    comparison: 'Maktab, madrasah and Islamic school',
    columns: ['Term', 'Common meaning today'],
    rows: [['Maktab', 'Foundational Quran and Islamic studies, often after school or at weekends.'], ['Madrasah', 'A word for school in Arabic that can also refer to a structured Islamic studies programme. Local usage varies.'], ['Islamic school', 'Often a full-time school that teaches general academic subjects alongside Islamic education.']],
    sources: 'References for the word and its history', britannica: 'Britannica’s entry on the maktab', rekhta: 'Rekhta Dictionary entry for maktab',
    classes: 'Explore live classes', syllabus: 'See the syllabus'
  },
  ur: {
    title: 'مکتب کیا ہے؟ معنی اور بچوں کی تعلیم | اوپن مکتب',
    description: 'مکتب کے معنی، مدرسے اور اسلامی اسکول سے فرق، بچوں کی تعلیم اور آن لائن یا بالمشافہ پروگرام چننے کا طریقہ جانیں۔',
    heading: 'مکتب کیا ہے؟',
    intro: 'مکتب ایک ابتدائی مدرسہ یا پروگرام ہے جہاں عموماً بچے قرآن پڑھنا اور اسلامی عمل کی بنیادی باتیں سیکھتے ہیں۔ اصطلاح اور نصاب مختلف علاقوں میں مختلف ہو سکتے ہیں۔',
    comparison: 'مکتب، مدرسہ اور اسلامی اسکول',
    columns: ['اصطلاح', 'آج کا عام مطلب'],
    rows: [['مکتب', 'قرآن اور اسلامیات کی ابتدائی تعلیم، عموماً اسکول کے بعد یا ہفتے کے آخر میں۔'], ['مدرسہ', 'عربی میں اسکول کا لفظ، جو منظم اسلامی تعلیم کے پروگرام کے لیے بھی استعمال ہوتا ہے۔ مقامی استعمال مختلف ہے۔'], ['اسلامی اسکول', 'عموماً پورے وقت کا اسکول جہاں عام تعلیمی مضامین کے ساتھ اسلامی تعلیم دی جاتی ہے۔']],
    sources: 'لفظ اور اس کی تاریخ کے حوالے', britannica: 'بریٹانیکا میں مکتب کا تعارف', rekhta: 'ریختہ لغت میں مکتب کا معنی',
    classes: 'براہِ راست کلاسیں دیکھیں', syllabus: 'نصاب دیکھیں'
  },
  hi: {
    title: 'मकतब क्या है? अर्थ और बच्चों की पढ़ाई | ओपन मकतब',
    description: 'मकतब का अर्थ, मदरसे और इस्लामी स्कूल से अंतर, बच्चों के विषय और ऑनलाइन या आमने-सामने की कक्षा चुनने का तरीका जानें।',
    heading: 'मकतब क्या है?',
    intro: 'मकतब एक प्राथमिक विद्यालय या कार्यक्रम है जहाँ बच्चे आम तौर पर क़ुरआन पढ़ना और इस्लामी जीवन की बुनियादी बातें सीखते हैं। नाम का इस्तेमाल और पाठ्यक्रम समुदाय के अनुसार बदलता है।',
    comparison: 'मकतब, मदरसा और इस्लामी स्कूल',
    columns: ['शब्द', 'आज का प्रचलित अर्थ'],
    rows: [['मकतब', 'क़ुरआन और इस्लामी तालीम की बुनियादी पढ़ाई, अक्सर स्कूल के बाद या सप्ताहांत में।'], ['मदरसा', 'अरबी में स्कूल के लिए शब्द। इस्लामी तालीम के एक व्यवस्थित कार्यक्रम के लिए भी इस्तेमाल होता है। स्थानीय इस्तेमाल अलग हो सकता है।'], ['इस्लामी स्कूल', 'अक्सर पूरे समय का स्कूल जो सामान्य विषयों के साथ इस्लामी तालीम देता है।']],
    sources: 'शब्द और इसके इतिहास के संदर्भ', britannica: 'ब्रिटानिका में मकतब', rekhta: 'रेख़्ता शब्दकोश में मकतब का अर्थ',
    classes: 'लाइव कक्षाएँ देखें', syllabus: 'पाठ्यक्रम देखें'
  }
};

export function maktabPage(language, pathFor, escape) {
  const copy = maktab[language];
  return [copy, `<article class="wrap maktab-intro">
    <header>
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/classes/')}">${escape(copy.classes)}</a>
        <a class="text-link" href="${pathFor(language, '/syllabus/')}">${escape(copy.syllabus)}</a>
      </div>
    </header>
    <section class="maktab-comparison" aria-labelledby="comparison">
      <h2 id="comparison">${escape(copy.comparison)}</h2>
      <table aria-labelledby="comparison">
        <thead><tr>${copy.columns.map((cell) => `<th scope="col">${escape(cell)}</th>`).join('')}</tr></thead>
        <tbody>${copy.rows.map(([name, meaning]) => `<tr><th scope="row">${escape(name)}</th><td>${escape(meaning)}</td></tr>`).join('')}</tbody>
      </table>
    </section>
    <section class="maktab-references">
      <h2>${escape(copy.sources)}</h2>
      <ul>
        <li><a href="${historySource}">${escape(copy.britannica)}</a></li>
        <li><a href="${dictionarySource}">${escape(copy.rekhta)}</a></li>
      </ul>
    </section>
  </article>`];
}
