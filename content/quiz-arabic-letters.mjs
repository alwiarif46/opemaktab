import questions from './quiz-data/arabic-letters.json' with { type: 'json' };

const alphabet = '/learn/arabic-alphabet/#alphabet-chart';
const joinedForms = '/learn/noorani-qaida/lesson-8/';
const shortVowels = '/learn/noorani-qaida/lesson-9/';
const labels = {
  en: ['Alphabet chart', 'Joined forms', 'Short vowels'],
  ur: ['حروف کا جدول', 'جڑی ہوئی شکلیں', 'مختصر حرکات'],
  hi: ['वर्णमाला की तालिका', 'जुड़ी हुई आकृतियाँ', 'छोटी हरकतें']
};
const sources = [...Array(11).fill(alphabet), joinedForms, joinedForms, shortVowels, alphabet];

export const arabicLettersQuiz = {
  slug: 'arabic-letters',
  lessonPath: '/learn/arabic-alphabet/',
  copy: {
    en: {
      title: 'Arabic Letters Quiz for Kids | Open Maktab',
      description: 'Practise Arabic letter shapes, dots, right-to-left reading and joined letters with 15 explained questions and a printable answer key.',
      heading: 'Arabic letters quiz',
      topic: 'Arabic letters',
      intro: 'Compare letter shapes and count their dots. Then try reading a joined pair from right to left and spotting a short vowel mark.',
      lesson: 'Review the Arabic alphabet chart'
    },
    ur: {
      title: 'بچوں کے لیے عربی حروف کا کوئز | اوپن مکتب',
      description: 'عربی حروف کی شکلوں اور نقطوں، دائیں سے بائیں پڑھنے اور جڑی شکلوں کی مشق۔ ۱۵ سوالات، وضاحت اور پرنٹ جوابوں کے ساتھ۔',
      heading: 'عربی حروف کا کوئز',
      topic: 'عربی حروف',
      intro: 'حروف کی شکلیں ملائیں اور نقطے گنیں۔ پھر جڑے حروف دائیں سے بائیں پڑھ کر مختصر حرکت کی نشانی پہچانیں۔',
      lesson: 'عربی حروفِ تہجی کا جدول دیکھیں'
    },
    hi: {
      title: 'बच्चों के लिए अरबी अक्षरों का क्विज़ | ओपन मकतब',
      description: 'अरबी अक्षरों की बनावट, बिंदु, दाएँ से बाएँ और जुड़े अक्षर पढ़ने का अभ्यास करें। 15 सवाल, व्याख्या और प्रिंट उत्तर सूची।',
      heading: 'अरबी अक्षरों का क्विज़',
      topic: 'अरबी अक्षर',
      intro: 'अक्षरों की आकृतियों की तुलना करें और बिंदु गिनें। फिर जुड़े अक्षर दाएँ से बाएँ पढ़ें और छोटी हरकत का निशान पहचानें।',
      lesson: 'अरबी वर्णमाला की तालिका देखें'
    }
  },
  questions,
  answers: [0, 2, 1, 0, 2, 0, 1, 2, 1, 0, 2, 0, 1, 2, 0],
  sources,
  sourceLabels: (index, language) => labels[language][[alphabet, joinedForms, shortVowels].indexOf(sources[index])]
};
