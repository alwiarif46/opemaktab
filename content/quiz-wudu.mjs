import questions from './quiz-data/wudu.json' with { type: 'json' };

const purification = 'https://quran.com/5:6';
const demonstration = 'https://sunnah.com/bukhari:159';

export const wuduQuiz = {
  slug: 'wudu',
  lessonPath: '/learn/wudu-steps/',
  copy: {
    en: {
      title: 'Wudu Quiz for Kids | Open Maktab',
      description: 'Test the wudu sequence, washing and wiping, and preparation for salah in 15 questions with explained answers and a printable copy.',
      heading: 'Wudu quiz', topic: 'Wudu',
      intro: 'Review the Hanafi wudu practice chart. Check which areas you wash, which action uses wiping, and how to prepare for a safe practice session.',
      lesson: 'Open the Wudu Steps guide'
    },
    ur: {
      title: 'بچوں کے لیے وضو کا کوئز | اوپن مکتب',
      description: 'وضو کی ترتیب، دھونے، مسح اور نماز کی تیاری پر ۱۵ سوالات حل کریں۔ وضاحت کے ساتھ جواب دیکھیں یا کوئز پرنٹ کریں۔',
      heading: 'وضو کا کوئز', topic: 'وضو',
      intro: 'وضو کا حنفی چارٹ دیکھیں۔ جانچیں کہ کون سے حصے دھونے ہیں، مسح کہاں کرنا ہے اور مشق کی تیاری کیسے کرنی ہے۔',
      lesson: 'وضو کا طریقہ دیکھیں'
    },
    hi: {
      title: 'बच्चों के लिए वुज़ू का क्विज़ | ओपन मकतब',
      description: 'वुज़ू का क्रम, धोने और मसह करने के तरीक़े और नमाज़ की तैयारी पर 15 सवाल। जवाब समझें या क्विज़ प्रिंट करें।',
      heading: 'वुज़ू का क्विज़', topic: 'वुज़ू',
      intro: 'हनफ़ी वुज़ू का चार्ट देखें। जाँचें कि कौन से हिस्से धोने हैं, कहाँ मसह करना है और अभ्यास के लिए कैसे तैयार होना है।',
      lesson: 'वुज़ू का तरीक़ा देखें'
    }
  },
  questions,
  answers: [2, 1, 0, 2, 0, 1, 2, 0, 0, 1, 2, 1, 2, 0, 1],
  sources: [purification, demonstration, purification, purification, purification,
    'https://sunnah.com/bukhari:165', demonstration, demonstration, 'https://sunnah.com/bukhari:157',
    purification, purification, purification, purification, 'https://sunnah.com/bukhari:201', purification]
};
