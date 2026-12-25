import questions from './quiz-data/ramadan.json' with { type: 'json' };

const endOfFast = 'https://sunnah.com/bukhari:1954';
const chapter = 'https://quran.com/2:185';

export const ramadanQuiz = {
  slug: 'ramadan',
  lessonPath: '/learn/ramadan/',
  copy: {
    en: {
      title: 'Ramadan Quiz for Kids | Open Maktab',
      description: 'Try 15 Ramadan questions on fasting, suhoor, iftar, Laylatul Qadr and Eid. Read explained answers with sources or print the quiz.',
      heading: 'Ramadan quiz', topic: 'Ramadan',
      intro: 'Use the Ramadan family plan to review the month, then check what you know about fasting, the Quran and the last ten nights.',
      lesson: 'Open the Ramadan family plan'
    },
    ur: {
      title: 'بچوں کے لیے رمضان کا کوئز | اوپن مکتب',
      description: 'روزے، سحری، افطار، لیلۃ القدر اور عید پر ۱۵ سوالات حل کریں۔ حوالے کے ساتھ جواب پڑھیں یا کوئز پرنٹ کریں۔',
      heading: 'رمضان کا کوئز', topic: 'رمضان',
      intro: 'خاندان کے رمضان منصوبے سے تیاری کریں۔ پھر روزے، قرآن اور رمضان کی آخری دس راتوں کے بارے میں سوالات حل کریں۔',
      lesson: 'خاندان کا رمضان منصوبہ دیکھیں'
    },
    hi: {
      title: 'बच्चों के लिए रमज़ान का क्विज़ | ओपन मकतब',
      description: 'रोज़े, सहरी, इफ़्तार, लैलतुल क़द्र और ईद पर 15 सवाल हल करें। संदर्भ के साथ जवाब पढ़ें या क्विज़ प्रिंट करें।',
      heading: 'रमज़ान का क्विज़', topic: 'रमज़ान',
      intro: 'परिवार की रमज़ान योजना से तैयारी करें। फिर रोज़े, क़ुरआन और आख़िरी दस रातों के बारे में सवाल हल करें।',
      lesson: 'रमज़ान की पारिवारिक योजना देखें'
    }
  },
  questions,
  answers: [1, 2, 1, 0, 2, 0, 0, 2, 1, 2, 0, 1, 1, 0, 2],
  sources: [chapter, 'https://sunnah.com/bukhari:8', 'https://sunnah.com/bukhari:1923', endOfFast,
    endOfFast, 'https://quran.com/2:183', 'https://quran.com/97:3', 'https://sunnah.com/bukhari:2017',
    'https://sunnah.com/bukhari:2008', chapter, 'https://sunnah.com/bukhari:1991', 'https://quran.com/2:187',
    'https://sunnah.com/bukhari:6', 'https://quran.com/2:189', 'https://sunnah.com/bukhari:6465']
};
