import questions from './quiz-data/quran-facts.json' with { type: 'json' };

const verses = [
  '1/1', '24/1', '112/1', '12/2', '2/185', '97/3', '2/97', '47/2',
  '16/98', '112/1', '1/6', '113/1', '114/1', '96/1', '20/114'
];

export const quranFactsQuiz = {
  slug: 'quran-facts',
  lessonPath: '/learn/short-surahs/',
  copy: {
    en: {
      title: 'Quran Facts Quiz for Kids | Open Maktab',
      description: 'Try 15 questions on surahs, ayahs, revelation and familiar Quran passages. Check explained answers with verse links, or print the quiz.',
      heading: 'Quran facts quiz',
      topic: 'Quran facts',
      intro: 'See what you know about the Quran and practise finding passages by surah and verse. Each answer links to a passage you can return to.',
      lesson: 'Study the short surahs'
    },
    ur: {
      title: 'بچوں کے لیے قرآن کی معلومات کا کوئز | اوپن مکتب',
      description: 'سورتوں، آیات، وحی اور مانوس قرآنی حصوں کے ۱۵ سوالات حل کریں۔ آیات کے روابط کے ساتھ جواب پڑھیں یا کوئز پرنٹ کریں۔',
      heading: 'قرآن کی معلومات کا کوئز',
      topic: 'قرآن کی معلومات',
      intro: 'دیکھیں کہ آپ قرآن کے بارے میں کیا جانتے ہیں۔ سورت اور آیت کے نمبر سے عبارت ڈھونڈنے کی مشق کریں۔ ہر جواب سے متعلقہ آیت تک جا سکتے ہیں۔',
      lesson: 'مختصر سورتیں پڑھیں'
    },
    hi: {
      title: 'बच्चों के लिए क़ुरआन की जानकारी का क्विज़ | ओपन मकतब',
      description: 'सूरह, आयत, वह़ी और परिचित क़ुरआनी अंशों पर 15 सवाल हल करें। आयत के लिंक के साथ जवाब पढ़ें या क्विज़ प्रिंट करें।',
      heading: 'क़ुरआन की जानकारी का क्विज़',
      topic: 'क़ुरआन की जानकारी',
      intro: 'देखें कि आप क़ुरआन के बारे में क्या जानते हैं और सूरह व आयत से अंश ढूँढने का अभ्यास करें। हर जवाब से जुड़ी आयत फिर खोल सकते हैं।',
      lesson: 'छोटी सूरतें पढ़ें'
    }
  },
  questions,
  answers: [0, 2, 1, 0, 2, 1, 0, 2, 1, 0, 2, 1, 0, 2, 1],
  sources: verses.map(verse => `https://quran.com/${verse}`),
  sourceLabels: index => verses[index].replace('/', ':')
};
