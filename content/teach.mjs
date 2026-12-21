export const teach = {
  en: {
    title: 'Teach Quran Online to Children with Open Maktab',
    description: 'Find out what it takes to teach live Quran and Islamic studies to children ages 4–16 with Open Maktab, including languages and teacher checks.',
    heading: 'Teach Quran online to children',
    intro: 'Help children ages 4–16 learn Quran and Islamic studies from home. Open Maktab teachers work with small live groups and give practical feedback children can use between classes.',
    action: 'Ask about teaching', safety: 'View teacher checks',
    outline: 'What the role involves',
    points: [['Live lessons', 'One group meets for 30 minutes, three times a week.'], ['Small groups', 'Teach up to eight children at a time.'], ['Teaching languages', 'English and Urdu first, then Hindi and German as groups open.'], ['Selection', 'Interview, recitation assessment, criminal record check and two references.']],
    source: 'Read the hadith on learning and teaching Quran (Sahih al-Bukhari 5027)'
  },
  ur: {
    title: 'اوپن مکتب کے ساتھ بچوں کو آن لائن قرآن پڑھائیں',
    description: '۴ سے ۱۶ سال کے بچوں کو براہِ راست قرآن اور اسلامیات پڑھانے کی ذمہ داریوں، زبانوں اور اساتذہ کی جانچ کے بارے میں جانیں۔',
    heading: 'بچوں کو آن لائن قرآن پڑھائیں',
    intro: '۴ سے ۱۶ سال کے بچوں کو گھر سے قرآن اور اسلامیات سیکھنے میں مدد دیں۔ اوپن مکتب کے اساتذہ چھوٹے گروپ پڑھاتے ہیں اور مشق کے لیے قابلِ عمل رہنمائی دیتے ہیں۔',
    action: 'تدریس کے بارے میں پوچھیں', safety: 'اساتذہ کی جانچ دیکھیں',
    outline: 'تدریس کی ذمہ داریاں',
    points: [['براہِ راست کلاسیں', 'ایک گروپ ۳۰ منٹ کے لیے ہفتے میں تین بار ملتا ہے۔'], ['چھوٹے گروپ', 'ایک وقت میں زیادہ سے زیادہ آٹھ بچے پڑھتے ہیں۔'], ['تدریسی زبانیں', 'ابتدا میں انگریزی اور اردو، پھر گروپ کھلنے پر ہندی اور جرمن۔'], ['انتخاب', 'انٹرویو، قراءت کا جائزہ، مجرمانہ ریکارڈ کی جانچ اور دو حوالے۔']],
    source: 'قرآن سیکھنے اور سکھانے سے متعلق حدیث پڑھیں (صحیح بخاری ۵۰۲۷)'
  },
  hi: {
    title: 'ओपन मकतब के साथ बच्चों को ऑनलाइन क़ुरआन पढ़ाएँ',
    description: 'जानें कि ओपन मकतब में 4 से 16 साल के बच्चों को लाइव क़ुरआन और इस्लामी तालीम पढ़ाने के लिए क्या चाहिए।',
    heading: 'बच्चों को ऑनलाइन क़ुरआन पढ़ाएँ',
    intro: '4 से 16 साल के बच्चों को घर से क़ुरआन और इस्लामी तालीम सीखने में मदद करें। ओपन मकतब के शिक्षक छोटे समूह पढ़ाते हैं और अभ्यास के लिए आसान सुझाव देते हैं।',
    action: 'पढ़ाने के बारे में पूछें', safety: 'शिक्षकों की जाँच देखें',
    outline: 'पढ़ाने की ज़िम्मेदारियाँ',
    points: [['लाइव कक्षाएँ', 'एक समूह हफ़्ते में तीन बार 30 मिनट के लिए मिलता है।'], ['छोटे समूह', 'एक बार में अधिकतम आठ बच्चों को पढ़ाएँ।'], ['पढ़ाई की भाषाएँ', 'पहले अंग्रेज़ी और उर्दू, फिर समूह बनने पर हिन्दी और जर्मन।'], ['चयन', 'साक्षात्कार, तिलावत की समीक्षा, आपराधिक रिकॉर्ड की जाँच और दो संदर्भ।']],
    source: 'क़ुरआन सीखने और सिखाने की हदीस पढ़ें (सहीह अल-बुख़ारी 5027)'
  }
};

export function teachPage(language, pathFor, escape) {
  const copy = teach[language];
  return [copy, `<section class="wrap course-detail">
    <div class="course-detail-copy">
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/contact/')}">${escape(copy.action)}</a>
        <a class="text-link" href="${pathFor(language, '/teachers/')}">${escape(copy.safety)}</a>
      </div>
    </div>
    <section class="course-outline" aria-labelledby="teach-role">
      <h2 id="teach-role">${escape(copy.outline)}</h2>
      <ul>${copy.points.map(([title, description]) => `<li><strong>${escape(title)}</strong><span>${escape(description)}</span></li>`).join('')}</ul>
    </section>
  </section>
  <div class="wrap course-references"><p><a href="https://sunnah.com/bukhari:5027">${escape(copy.source)}</a></p></div>`];
}
