import questions from './quiz-data/pillars-of-islam.json' with { type: 'json' };

const foundation = 'https://sunnah.com/bukhari:8';

export const pillarsQuiz = {
  slug: 'pillars-of-islam',
  lessonPath: '/classes/islamic-studies/',
  copy: {
    en: {
      title: 'Five Pillars of Islam Quiz for Kids | Open Maktab',
      description: 'Take 15 questions on shahadah, salah, zakat, fasting and Hajj. Check the answers with Quran and hadith references or print the quiz.',
      heading: 'Five pillars of Islam quiz', topic: 'Five pillars of Islam',
      intro: 'Explain the five pillars in your own words. Try 15 questions on the testimony of faith, prayer, zakat, Ramadan fasting and pilgrimage.',
      lesson: 'Explore the Islamic Studies lessons'
    },
    ur: {
      title: 'بچوں کے لیے اسلام کے پانچ ارکان کا کوئز | اوپن مکتب',
      description: 'شہادت، نماز، زکوٰۃ، روزے اور حج پر ۱۵ سوالات حل کریں۔ قرآن و حدیث کے حوالے دیکھیں یا کوئز پرنٹ کریں۔',
      heading: 'اسلام کے پانچ ارکان کا کوئز', topic: 'اسلام کے پانچ ارکان',
      intro: 'اسلام کے پانچ ارکان اپنے الفاظ میں بیان کریں۔ شہادت، نماز، زکوٰۃ، رمضان کے روزوں اور حج پر ۱۵ سوالات حل کریں۔',
      lesson: 'اسلامی تعلیمات کے اسباق دیکھیں'
    },
    hi: {
      title: 'बच्चों के लिए इस्लाम के पाँच स्तंभों का क्विज़ | ओपन मकतब',
      description: 'शहादत, नमाज़, ज़कात, रोज़े और हज पर 15 सवाल हल करें। क़ुरआन और हदीस में जवाब देखें या क्विज़ प्रिंट करें।',
      heading: 'इस्लाम के पाँच स्तंभों का क्विज़', topic: 'इस्लाम के पाँच स्तंभ',
      intro: 'इस्लाम के पाँच स्तंभ अपने शब्दों में समझाएँ। शहादत, नमाज़, ज़कात, रमज़ान के रोज़े और हज पर 15 सवाल हल करें।',
      lesson: 'इस्लामी अध्ययन के पाठ देखें'
    }
  },
  questions,
  answers: [2, 0, 2, 1, 2, 0, 1, 1, 0, 2, 0, 1, 2, 0, 1],
  sources: [
    foundation, foundation, foundation, foundation, 'https://quran.com/24:58',
    foundation, 'https://quran.com/9:60', foundation, 'https://quran.com/2:185',
    'https://quran.com/2:187', 'https://quran.com/3:97', 'https://quran.com/3:97',
    foundation, 'https://quran.com/9:60', foundation
  ]
};
