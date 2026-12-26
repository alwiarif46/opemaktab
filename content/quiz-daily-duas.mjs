import entries from './daily-dua-text.json' with { type: 'json' };
import questions from './quiz-data/daily-duas.json' with { type: 'json' };

const references = [0, 2, 3, 4, 5, 9, 10, 11, 13, 14, 15, 8, 6, 16, 12];

export const dailyDuasQuiz = {
  slug: 'daily-duas',
  lessonPath: '/learn/duas/',
  copy: {
    en: {
      title: 'Daily Duas Quiz for Kids | Open Maktab',
      description: 'Match daily duas to familiar moments and learn their meanings with 15 explained questions, Quran and hadith references and a printable quiz.',
      heading: 'Daily duas quiz',
      topic: 'Daily duas',
      intro: 'Find the dua for a familiar moment or identify what it asks of Allah. Review bedtime, meals, the mosque, learning and more.',
      lesson: 'Review the Daily Duas lesson'
    },
    ur: {
      title: 'بچوں کے لیے روزمرہ دعاؤں کا کوئز | اوپن مکتب',
      description: 'روزمرہ دعائیں ان کے مواقع اور معنی سے ملائیں۔ ۱۵ سوالات، قرآن و حدیث کے حوالے، تفصیلی جواب اور پرنٹ کوئز۔',
      heading: 'روزمرہ دعاؤں کا کوئز',
      topic: 'روزمرہ دعائیں',
      intro: 'دعا کو مانوس موقع سے ملائیں یا پہچانیں کہ اس میں اللہ سے کیا مانگا گیا ہے۔ نیند، کھانے، مسجد اور پڑھائی کی دعائیں دہرائیں۔',
      lesson: 'روزمرہ دعاؤں کا سبق دیکھیں'
    },
    hi: {
      title: 'बच्चों के लिए रोज़ की दुआओं का क्विज़ | ओपन मकतब',
      description: 'दुआओं को जाने पहचाने मौक़ों से मिलाएँ और उनके अर्थ सीखें। 15 सवाल, क़ुरआन और हदीस के संदर्भ और प्रिंट क्विज़।',
      heading: 'रोज़ की दुआओं का क्विज़',
      topic: 'रोज़ की दुआएँ',
      intro: 'किसी जाने हुए मौक़े की दुआ पहचानें या बताएँ कि उसमें अल्लाह से क्या माँगा गया है। नींद, खाने, मस्जिद और पढ़ाई की दुआएँ दोहराएँ।',
      lesson: 'रोज़ की दुआओं का पाठ देखें'
    }
  },
  questions,
  answers: [0, 2, 1, 0, 2, 0, 1, 2, 1, 0, 2, 0, 1, 2, 0],
  sources: references.map(index => entries[index][1]),
  sourceLabels: index => entries[references[index]][2]
};
