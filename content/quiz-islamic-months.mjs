import questions from './quiz-data/islamic-months.json' with { type: 'json' };

const calendar = 'https://www.britannica.com/topic/Islamic-calendar';
const sacredMonths = 'https://sunnah.com/bukhari:3197';
const sources = [
  'https://quran.com/9/36', calendar, calendar, calendar, calendar, calendar, calendar,
  sacredMonths, sacredMonths, calendar, 'https://quran.com/2/185',
  'https://sunnah.com/muslim:1164a', calendar, 'https://quran.com/2/189',
  'https://sunnah.com/bukhari:1913'
];
const calendarLabels = { en: 'Islamic calendar', ur: 'اسلامی تقویم', hi: 'इस्लामी कैलेंडर' };

export const islamicMonthsQuiz = {
  slug: 'islamic-months',
  lessonPath: '/quizzes/islamic-months/#guide-1',
  copy: {
    en: {
      title: 'Islamic Months Quiz for Kids | Open Maktab',
      description: 'Learn the 12 Hijri months in order, then try 15 questions on the lunar calendar, the sacred months, Ramadan and Shawwal. Print the questions and answers.',
      heading: 'Islamic months quiz',
      topic: 'Islamic months',
      intro: 'Learn the order of the 12 Hijri months and see how the lunar calendar works. Check your understanding with 15 questions.',
      lesson: 'Review the twelve months'
    },
    ur: {
      title: 'بچوں کے لیے اسلامی مہینوں کا کوئز | اوپن مکتب',
      description: '۱۲ ہجری مہینوں کی ترتیب، قمری تقویم، حرمت والے مہینوں، رمضان اور شوال کے ۱۵ سوالات۔ جوابوں کے ساتھ کوئز پرنٹ کریں۔',
      heading: 'اسلامی مہینوں کا کوئز',
      topic: 'اسلامی مہینے',
      intro: '۱۲ ہجری مہینوں کی ترتیب اور قمری تقویم سمجھیں۔ پھر ۱۵ سوالات سے دیکھیں کہ آپ کو کیا یاد ہے۔',
      lesson: 'بارہ مہینوں کی ترتیب دیکھیں'
    },
    hi: {
      title: 'बच्चों के लिए इस्लामी महीनों का क्विज़ | ओपन मकतब',
      description: '12 हिजरी महीनों का क्रम सीखें। चाँद के कैलेंडर, हुरमत वाले महीनों, रमज़ान और शव्वाल पर 15 सवाल करें और जवाब के साथ क्विज़ प्रिंट करें।',
      heading: 'इस्लामी महीनों का क्विज़',
      topic: 'इस्लामी महीने',
      intro: '12 हिजरी महीनों का क्रम और चाँद का कैलेंडर समझें। फिर 15 सवाल करके देखें कि आपको क्या याद है।',
      lesson: 'बारह महीनों का क्रम देखें'
    }
  },
  questions,
  answers: [0, 2, 1, 0, 2, 0, 1, 2, 1, 0, 2, 1, 0, 2, 1],
  sources,
  sourceLabels: (index, language) => {
    const source = sources[index];
    if (source === calendar) return calendarLabels[language];
    return source.startsWith('https://quran.com/') ? source.split('/').slice(-2).join(':') : source.split('/').at(-1);
  }
};
