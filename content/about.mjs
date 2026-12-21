export const about = {
  en: {
    title: 'About Open Maktab: From the Classroom to Online',
    description: 'Learn about Open Maktab’s in-person teaching roots, free live classes, small groups and US nonprofit status.',
    heading: 'About Open Maktab',
    intro: 'Open Maktab is a US 501(c)(3) nonprofit offering free live Quran and Islamic studies for children. The programme builds on more than ten years of teaching children in person.',
    outline: 'The programme at a glance',
    facts: [['Ages 4–16', 'Quran and Islamic studies by age and reading level.'], ['Small live groups', 'Up to eight children with a teacher.'], ['Free to families', 'Donations support the cost of running classes.']],
    classes: 'Explore the classes', nonprofit: 'See why classes are free', contact: 'Contact Open Maktab'
  },
  ur: {
    title: 'اوپن مکتب کا تعارف، کلاس روم سے آن لائن تدریس تک',
    description: 'اوپن مکتب کے بالمشافہ تدریسی تجربے، مفت آن لائن کلاسوں، چھوٹے گروپوں اور امریکی غیر منافع بخش حیثیت کے بارے میں جانیں۔',
    heading: 'اوپن مکتب کا تعارف',
    intro: 'اوپن مکتب ایک امریکی 501(c)(3) غیر منافع بخش تنظیم ہے، جو بچوں کو براہِ راست قرآن اور اسلامیات مفت پڑھاتی ہے۔ پروگرام کی بنیاد بچوں کو بالمشافہ پڑھانے کے دس سال سے زیادہ کے تجربے پر ہے۔',
    outline: 'ایک نظر میں پروگرام',
    facts: [['۴ سے ۱۶ سال', 'عمر اور پڑھنے کی سطح کے مطابق قرآن اور اسلامیات۔'], ['چھوٹے براہِ راست گروپ', 'ایک استاد کے ساتھ زیادہ سے زیادہ آٹھ بچے۔'], ['خاندانوں کے لیے مفت', 'عطیات سے کلاسیں چلانے کے اخراجات پورے ہوتے ہیں۔']],
    classes: 'کلاسیں دیکھیں', nonprofit: 'جانیں کہ کلاسیں مفت کیوں ہیں', contact: 'اوپن مکتب سے رابطہ کریں'
  },
  hi: {
    title: 'ओपन मकतब के बारे में, कक्षा से ऑनलाइन तक',
    description: 'ओपन मकतब के आमने-सामने पढ़ाने के अनुभव, मुफ़्त लाइव कक्षाओं, छोटे समूहों और अमेरिकी गैर-लाभकारी दर्जे के बारे में जानें।',
    heading: 'ओपन मकतब के बारे में',
    intro: 'ओपन मकतब अमेरिका की 501(c)(3) गैर-लाभकारी संस्था है जो बच्चों को मुफ़्त लाइव क़ुरआन और इस्लामी तालीम देती है। कार्यक्रम बच्चों को आमने-सामने पढ़ाने के दस साल से अधिक के अनुभव पर आधारित है।',
    outline: 'एक नज़र में कार्यक्रम',
    facts: [['4 से 16 साल', 'उम्र और पढ़ने के स्तर के अनुसार क़ुरआन और इस्लामी तालीम।'], ['छोटे लाइव समूह', 'एक शिक्षक के साथ अधिकतम आठ बच्चे।'], ['परिवारों के लिए मुफ़्त', 'दान से कक्षाएँ चलाने का ख़र्च पूरा होता है।']],
    classes: 'कक्षाएँ देखें', nonprofit: 'जानें कक्षाएँ मुफ़्त क्यों हैं', contact: 'ओपन मकतब से संपर्क करें'
  }
};

export function aboutPage(language, pathFor, escape) {
  const copy = about[language];
  return [copy, `<section class="wrap course-detail">
    <div class="course-detail-copy">
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/classes/')}">${escape(copy.classes)}</a>
        <a class="text-link" href="${pathFor(language, '/why-free/')}">${escape(copy.nonprofit)}</a>
      </div>
    </div>
    <section class="course-outline" aria-labelledby="about-programme">
      <h2 id="about-programme">${escape(copy.outline)}</h2>
      <ul>${copy.facts.map(([title, description]) => `<li><strong>${escape(title)}</strong><span>${escape(description)}</span></li>`).join('')}</ul>
    </section>
  </section>`];
}
