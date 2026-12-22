import questions from './quiz-data/prophets.json' with { type: 'json' };

export const prophetsQuiz = {
  slug: 'prophets',
  lessonPath: '/classes/islamic-studies/',
  copy: {
    en: {
      title: 'Prophets in Islam Quiz for Kids | Open Maktab',
      description: 'Take 15 questions on prophets in the Quran, from Adam and Nuh to Isa and Muhammad. Check answers with verse references or print the quiz.',
      heading: 'Prophets in Islam quiz', topic: 'Prophets in Islam',
      intro: 'Match the prophets to their stories in the Quran. Read the explanations and open the verses to check how you remembered each name or event.',
      lesson: 'Explore the Islamic Studies lessons'
    },
    ur: {
      title: 'بچوں کے لیے قرآن میں انبیاء کا کوئز | اوپن مکتب',
      description: 'آدم اور نوح سے عیسیٰ اور محمد تک قرآن کے انبیاء پر ۱۵ سوالات حل کریں۔ آیات کے حوالے دیکھیں یا کوئز پرنٹ کریں۔',
      heading: 'قرآن میں انبیاء کا کوئز', topic: 'قرآن میں انبیاء',
      intro: 'انبیاء کے ناموں کو قرآن میں بیان کردہ واقعات سے ملائیں۔ وضاحت پڑھیں اور آیات میں ہر نام یا واقعے کا حوالہ دیکھیں۔',
      lesson: 'اسلامی تعلیمات کے اسباق دیکھیں'
    },
    hi: {
      title: 'बच्चों के लिए क़ुरआन के नबियों का क्विज़ | ओपन मकतब',
      description: 'आदम और नूह से ईसा और मुहम्मद तक क़ुरआन के नबियों पर 15 सवाल हल करें। आयतों के साथ जवाब देखें या क्विज़ प्रिंट करें।',
      heading: 'क़ुरआन के नबियों का क्विज़', topic: 'क़ुरआन के नबी',
      intro: 'नबियों के नाम क़ुरआन में बताए गए वाक़यों से जोड़ें। जवाब की व्याख्या पढ़ें और आयत में नाम या वाक़या ढूँढ़ें।',
      lesson: 'इस्लामी अध्ययन के पाठ देखें'
    }
  },
  questions,
  answers: [1, 2, 0, 0, 2, 1, 2, 0, 1, 0, 2, 1, 0, 1, 2],
  sources: ['2:35', '11:37', '7:65', '7:73', '2:127', '12:4', '12:4', '21:83',
    '20:30', '4:163', '27:18', '21:87', '19:7', '3:45', '33:40'].map(verse => `https://quran.com/${verse}`)
};
