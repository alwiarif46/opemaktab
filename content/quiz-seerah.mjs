import questions from './quiz-data/seerah.json' with { type: 'json' };

const sources = [
  'https://sunnah.com/bukhari:3', 'https://quran.com/96/1',
  'https://sunnah.com/bukhari:3', 'https://sunnah.com/bukhari:3906',
  'https://sunnah.com/bukhari:3653', 'https://quran.com/2/144',
  'https://quran.com/3/123', 'https://sunnah.com/bukhari:2731',
  'https://sunnah.com/bukhari:4287', 'https://quran.com/17/1',
  'https://sunnah.com/bukhari:604', 'https://quran.com/3/159',
  'https://quran.com/21/107', 'https://sunnah.com/muslim:746a',
  'https://sunnah.com/bukhari:676'
];

export const seerahQuiz = {
  slug: 'seerah',
  lessonPath: '/quizzes/seerah/#guide-1',
  copy: {
    en: {
      title: 'Seerah Quiz for Kids | Open Maktab',
      description: 'Review the life of Prophet Muhammad ﷺ with 15 Seerah questions, short lesson notes, explained Quran and hadith references and a printable quiz.',
      heading: 'Seerah quiz',
      topic: 'Seerah',
      intro: 'Explore the first revelation, the Hijrah and lessons about character from the life of Prophet Muhammad ﷺ. Start with the lesson notes or try the questions.',
      lesson: 'Read the Seerah lesson notes'
    },
    ur: {
      title: 'بچوں کے لیے سیرت کا کوئز | اوپن مکتب',
      description: 'حضرت محمد ﷺ کی زندگی پر ۱۵ سوالات، سبق کے نوٹ، قرآنی آیات اور احادیث کے حوالے سے جواب، اور پرنٹ کوئز۔',
      heading: 'سیرت کا کوئز',
      topic: 'سیرت',
      intro: 'حضرت محمد ﷺ کی زندگی سے پہلی وحی، ہجرت اور اخلاق کے سبق دیکھیں۔ پہلے سبق کے نوٹ پڑھیں یا سوال حل کریں۔',
      lesson: 'سیرت کے سبق کے نوٹ پڑھیں'
    },
    hi: {
      title: 'बच्चों के लिए सीरत क्विज़ | ओपन मकतब',
      description: 'नबी मुहम्मद ﷺ की ज़िंदगी पर 15 सवाल, पाठ के नोट, क़ुरआन और हदीस के संदर्भों के साथ जवाब और प्रिंट क्विज़।',
      heading: 'सीरत क्विज़',
      topic: 'सीरत',
      intro: 'नबी मुहम्मद ﷺ की ज़िंदगी में पहली वह़ी, हिजरत और आचरण के सबक़ देखें। पाठ के नोट पढ़ें या सवाल हल करें।',
      lesson: 'सीरत के पाठ के नोट पढ़ें'
    }
  },
  questions,
  answers: [0, 2, 1, 0, 2, 1, 0, 2, 1, 0, 2, 1, 0, 2, 1],
  sources,
  sourceLabels: index => sources[index].startsWith('https://quran.com/')
    ? sources[index].split('/').slice(-2).join(':')
    : sources[index].split('/').at(-1)
};
