import questions from './quiz-data/salah.json' with { type: 'json' };

const movements = 'https://sunnah.com/bukhari:757';
const lawsOfSalah = 'https://data2.dawateislami.net/Data/Books/Download/en/pdf/2006/20-1.pdf?fn=laws-of-salah#page=147';

export const salahQuiz = {
  slug: 'salah',
  lessonPath: '/learn/how-to-pray/',
  copy: {
    en: {
      title: 'Salah Quiz for Kids | Open Maktab',
      description: 'Review prayer preparation, rakahs and the movements of salah in 15 questions with explanations, sources and a printable answer key.',
      heading: 'Salah quiz', topic: 'Salah', sourceLabel: 'Laws of Salah, p. 124',
      intro: 'Review how to prepare for salah, then match the names and actions in the Hanafi prayer guide to their place in the prayer.',
      lesson: 'Open the How to Pray guide'
    },
    ur: {
      title: 'بچوں کے لیے نماز کا کوئز | اوپن مکتب',
      description: 'نماز کی تیاری، رکعتوں اور طریقے کے بارے میں ۱۵ سوالات حل کریں۔ وضاحت، حوالے اور پرنٹ کے لیے جوابات بھی موجود ہیں۔',
      heading: 'نماز کا کوئز', topic: 'نماز', sourceLabel: 'احکامِ نماز، صفحہ ۱۲۴',
      intro: 'نماز کی تیاری دہرائیں اور حنفی رہنمائی سے ہر عمل کو نماز میں اس کے مقام کے ساتھ ملائیں۔',
      lesson: 'نماز کا طریقہ دیکھیں'
    },
    hi: {
      title: 'बच्चों के लिए नमाज़ का क्विज़ | ओपन मकतब',
      description: 'नमाज़ की तैयारी, रकअत और क्रम पर 15 सवाल हल करें। जवाब की व्याख्या, संदर्भ और प्रिंट करने की सुविधा पाएँ।',
      heading: 'नमाज़ का क्विज़', topic: 'नमाज़', sourceLabel: 'लॉज़ ऑफ़ सलाह, पृष्ठ 124',
      intro: 'नमाज़ की तैयारी दोहराएँ। हनफ़ी मार्गदर्शिका में बताए गए हर काम को नमाज़ के सही हिस्से से जोड़ें।',
      lesson: 'नमाज़ का तरीक़ा देखें'
    }
  },
  questions,
  answers: [1, 0, 2, 1, 0, 0, 2, 2, 1, 0, 2, 1, 1, 2, 0],
  sourceLabels(index, language) {
    return index === 5 ? this.copy[language].sourceLabel : undefined;
  },
  sources: ['https://sunnah.com/bukhari:8', 'https://quran.com/2:144', 'https://quran.com/5:6',
    movements, movements, lawsOfSalah, 'https://sunnah.com/bukhari:1091',
    movements, movements, movements, movements, 'https://sunnah.com/abudawud:61',
    'https://quran.com/24:58', 'https://sunnah.com/bukhari:1117', 'https://quran.com/4:103']
};
