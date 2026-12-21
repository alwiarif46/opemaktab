export const teachers = {
  en: {
    title: 'Meet Our Online Quran Teachers | Open Maktab',
    description: 'Learn how Open Maktab screens and selects online Quran teachers, including criminal record checks, two references and a recitation assessment.',
    heading: 'Online Quran teachers at Open Maktab',
    intro: 'Teachers lead live Quran and Islamic studies for children ages 4–16. Each teacher must complete safeguarding checks and demonstrate the reading and teaching skills for their group.',
    checks: 'How teachers are selected',
    steps: [['Criminal record check', 'Required in the country where the teacher lives.'], ['Two references', 'References help us check the applicant’s suitability and experience.'], ['Interview', 'Discuss teaching children, class languages and time zones.'], ['Recitation assessment', 'Hear the teacher read before matching them with a level.']],
    status: 'Teacher profiles',
    availability: 'We’ll publish profiles when checks are complete and teachers have agreed to share their details.',
    safety: 'Read the child safety policy', contact: 'Ask about teaching'
  },
  ur: {
    title: 'ہمارے آن لائن قرآن اساتذہ سے ملیں | اوپن مکتب',
    description: 'جانیں کہ اوپن مکتب آن لائن قرآن اساتذہ کو مجرمانہ ریکارڈ کی جانچ، دو حوالوں اور قراءت کے جائزے سے کیسے منتخب کرتا ہے۔',
    heading: 'اوپن مکتب کے آن لائن قرآن اساتذہ',
    intro: 'اساتذہ ۴ سے ۱۶ سال کے بچوں کو براہِ راست قرآن اور اسلامیات پڑھاتے ہیں۔ ہر استاد کے لیے حفاظتی جانچ مکمل کرنا اور اپنے گروپ کے مطابق قراءت اور تدریس کی مہارت دکھانا ضروری ہے۔',
    checks: 'اساتذہ کیسے منتخب ہوتے ہیں؟',
    steps: [['مجرمانہ ریکارڈ کی جانچ', 'استاد کے رہائشی ملک کی جانچ ضروری ہے۔'], ['دو حوالے', 'حوالوں سے امیدوار کی موزونیت اور تجربے کو سمجھنے میں مدد ملتی ہے۔'], ['انٹرویو', 'بچوں کی تدریس، کلاس کی زبانوں اور اوقات پر بات ہوتی ہے۔'], ['قراءت کا جائزہ', 'سطح منتخب کرنے سے پہلے استاد کی قراءت سنی جاتی ہے۔']],
    status: 'اساتذہ کا تعارف',
    availability: 'جانچ مکمل ہونے اور اساتذہ کی اجازت ملنے پر ان کا تعارف شائع کیا جائے گا۔',
    safety: 'بچوں کی حفاظت کی پالیسی پڑھیں', contact: 'تدریس کے بارے میں پوچھیں'
  },
  hi: {
    title: 'हमारे ऑनलाइन क़ुरआन शिक्षकों से मिलें | ओपन मकतब',
    description: 'जानें कि ओपन मकतब ऑनलाइन क़ुरआन शिक्षकों का चयन आपराधिक रिकॉर्ड की जाँच, दो संदर्भ और तिलावत की समीक्षा से कैसे करता है।',
    heading: 'ओपन मकतब के ऑनलाइन क़ुरआन शिक्षक',
    intro: 'शिक्षक 4 से 16 साल के बच्चों को लाइव क़ुरआन और इस्लामी तालीम पढ़ाते हैं। हर शिक्षक को सुरक्षा जाँच पूरी करनी है और अपने समूह के लिए पढ़ने और पढ़ाने का कौशल दिखाना है।',
    checks: 'शिक्षकों का चयन कैसे होता है?',
    steps: [['आपराधिक रिकॉर्ड की जाँच', 'शिक्षक जिस देश में रहते हैं वहाँ की जाँच चाहिए।'], ['दो संदर्भ', 'संदर्भों से योग्यता और अनुभव समझने में मदद मिलती है।'], ['साक्षात्कार', 'बच्चों को पढ़ाने, भाषाओं और समय क्षेत्रों पर बात होती है।'], ['तिलावत की समीक्षा', 'समूह का स्तर तय करने से पहले शिक्षक की तिलावत सुनी जाती है।']],
    status: 'शिक्षकों का परिचय',
    availability: 'जाँच पूरी होने और शिक्षकों की अनुमति मिलने पर हम उनका परिचय प्रकाशित करेंगे।',
    safety: 'बच्चों की सुरक्षा नीति पढ़ें', contact: 'पढ़ाने के बारे में पूछें'
  }
};

export function teachersPage(language, pathFor, escape) {
  const copy = teachers[language];
  return [copy, `<section class="wrap timetable-intro">
    <h1>${escape(copy.heading)}</h1>
    <p class="intro">${escape(copy.intro)}</p>
    <section class="class-tracks" aria-labelledby="teacher-checks">
      <h2 id="teacher-checks">${escape(copy.checks)}</h2>
      <div class="class-grid">${copy.steps.map(([title, text]) => `<article class="class-card"><h3>${escape(title)}</h3><p>${escape(text)}</p></article>`).join('')}</div>
    </section>
    <section class="timetable-status" aria-labelledby="teacher-profiles">
      <h2 id="teacher-profiles">${escape(copy.status)}</h2>
      <p>${escape(copy.availability)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/child-safety/')}">${escape(copy.safety)}</a>
        <a class="text-link" href="${pathFor(language, '/contact/')}">${escape(copy.contact)}</a>
      </div>
    </section>
  </section>`];
}
