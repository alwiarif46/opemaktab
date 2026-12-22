import { quizPath } from './quiz-page.mjs';

const copies = {
  en: {
    title: 'Free Islamic Quizzes for Kids | Open Maktab',
    description: 'Find Islamic quiz practice for ages 4–9 and 10–16 and prepare with free lessons on wudu, salah, Ramadan and daily duas.',
    heading: 'Islamic quizzes for kids',
    intro: 'Explore topics from the Learning Library, then use a quiz to recall what you learned and talk through the answers together.',
    ages: 'Find your age group', younger: 'Ages 4–9', older: 'Ages 10–16',
    youngerText: 'Read the questions aloud together. Let your child explain one answer in their own words.',
    olderText: 'Try the questions independently, then use the answer notes to revisit an unfamiliar topic.',
    available: 'Quizzes by topic', ageGuide: 'Read the practice guide', topics: 'Study by topic', library: 'Browse the Learning Library',
    lessons: [['Wudu', 'Review washing steps and practise the sequence.'], ['Salah', 'Learn the movements and what comes next in prayer.'], ['Ramadan', 'Plan reading, reflection and good deeds as a family.'], ['Daily duas', 'Match short supplications to familiar moments.']]
  },
  ur: {
    title: 'بچوں کے لیے مفت اسلامی کوئز | اوپن مکتب',
    description: '۴ سے ۹ اور ۱۰ سے ۱۶ سال کے بچوں کے لیے اسلامی کوئز کی تیاری کریں اور وضو، نماز، رمضان اور دعاؤں کے مفت اسباق پڑھیں۔',
    heading: 'بچوں کے لیے اسلامی کوئز',
    intro: 'تعلیمی لائبریری کے موضوعات پڑھیں، پھر کوئز کے ذریعے یاد کریں کہ کیا سیکھا اور جوابات پر مل کر بات کریں۔',
    ages: 'اپنی عمر کا گروپ منتخب کریں', younger: '۴ سے ۹ سال', older: '۱۰ سے ۱۶ سال',
    youngerText: 'سوالات ساتھ مل کر بلند آواز میں پڑھیں۔ بچے کو ایک جواب اپنے الفاظ میں سمجھانے دیں۔',
    olderText: 'سوالات خود حل کریں۔ پھر جواب کے ساتھ دی گئی وضاحت کی مدد سے اجنبی موضوع دوبارہ پڑھیں۔',
    available: 'موضوع کے مطابق کوئز', ageGuide: 'مشق کی رہنمائی پڑھیں', topics: 'موضوع کے مطابق پڑھیں', library: 'تعلیمی لائبریری دیکھیں',
    lessons: [['وضو', 'وضو کے مراحل پڑھیں اور ان کی ترتیب کی مشق کریں۔'], ['نماز', 'نماز کی حرکات اور ان کی ترتیب سیکھیں۔'], ['رمضان', 'گھر والوں کے ساتھ تلاوت، غور اور نیک کاموں کا منصوبہ بنائیں۔'], ['روزمرہ کی دعائیں', 'مختصر دعاؤں کو روزمرہ مواقع کے ساتھ ملائیں۔']]
  },
  hi: {
    title: 'बच्चों के लिए मुफ़्त इस्लामी क्विज़ | ओपन मकतब',
    description: '4–9 और 10–16 साल के बच्चों के लिए इस्लामी क्विज़ की तैयारी करें। वुज़ू, नमाज़, रमज़ान और रोज़ की दुआओं के मुफ़्त पाठ पढ़ें।',
    heading: 'बच्चों के लिए इस्लामी क्विज़',
    intro: 'लर्निंग लाइब्रेरी के विषय पढ़ें, फिर क्विज़ के ज़रिए याद करें कि आपने क्या सीखा। जवाबों पर साथ बैठकर बात करें।',
    ages: 'अपनी उम्र का समूह चुनें', younger: '4–9 साल', older: '10–16 साल',
    youngerText: 'सवाल साथ मिलकर ज़ोर से पढ़ें। बच्चे को एक जवाब अपने शब्दों में समझाने दें।',
    olderText: 'सवाल पहले ख़ुद हल करें। फिर जवाब के साथ दी गई जानकारी से किसी नए विषय को दोबारा पढ़ें।',
    available: 'विषय के अनुसार क्विज़', ageGuide: 'अभ्यास की मार्गदर्शिका पढ़ें', topics: 'विषय के अनुसार पढ़ें', library: 'लर्निंग लाइब्रेरी देखें',
    lessons: [['वुज़ू', 'वुज़ू के तरीक़े और सही क्रम का अभ्यास करें।'], ['नमाज़', 'नमाज़ की मुद्राएँ और उनका क्रम सीखें।'], ['रमज़ान', 'परिवार के साथ पढ़ने, सोचने और अच्छे काम करने की योजना बनाएँ।'], ['रोज़ की दुआएँ', 'छोटी दुआओं को रोज़मर्रा के मौक़ों से जोड़ें।']]
  }
};

const lessonPaths = ['/learn/wudu-steps/', '/learn/how-to-pray/', '/learn/ramadan/', '/learn/duas/'];

export function quizzesPage(language, pathFor, escape, quizzes) {
  const copy = copies[language];
  return [copy, `<section class="wrap maktab-intro">
    <header>
      <h1>${escape(copy.heading)}</h1><p class="intro">${escape(copy.intro)}</p>
      <a class="text-link" href="${pathFor(language, '/learn/')}">${escape(copy.library)}</a>
    </header>
    <section class="class-tracks" aria-labelledby="quiz-age-heading">
      <h2 id="quiz-age-heading">${escape(copy.ages)}</h2>
      <div class="class-grid">
        ${[[copy.younger, copy.youngerText, '#guide-4'], [copy.older, copy.olderText, '#guide-5']].map(([title, description, guide]) => `<article class="class-card">
          <h3>${escape(title)}</h3><p>${escape(description)}</p>
          <div class="actions"><a class="text-link" href="#quiz-directory">${escape(copy.available)}</a><a class="text-link" href="${guide}">${escape(copy.ageGuide)}</a></div>
        </article>`).join('')}
      </div>
    </section>
    <section id="quiz-directory" class="class-tracks">
      <h2>${escape(copy.available)}</h2>
      <ul class="class-grid quiz-topic-list" role="list">${quizzes.map(topic => `<li class="class-card">
        <h3>${escape(topic.copy[language].topic)}</h3><p>${escape(topic.copy[language].intro)}</p>
        <a class="button" href="${pathFor(language, quizPath(topic))}">${escape(topic.copy[language].heading)}</a>
      </li>`).join('')}</ul>
    </section>
    <section id="quiz-topics" class="class-tracks">
      <h2>${escape(copy.topics)}</h2>
      <ul class="class-grid quiz-topic-list" role="list">${copy.lessons.map(([title, description], index) => `<li class="class-card">
        <h3><a class="text-link" href="${pathFor(language, lessonPaths[index])}">${escape(title)}</a></h3><p>${escape(description)}</p>
      </li>`).join('')}</ul>
    </section>
  </section>`];
}
