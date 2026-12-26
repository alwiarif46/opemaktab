import { duaDetailPage } from './dua-detail.mjs';

const examples = [
  [13, 'Rabbi zidnī ʿilmā.'],
  [14, 'Rabbi ishraḥ lī ṣadrī, wa yassir lī amrī, waḥlul ʿuqdatan min lisānī, yafqahū qawlī.']
];

const copy = {
  en: {
    title: 'Dua for Studying and Exams for Kids | Open Maktab',
    description: 'Learn two Quranic duas for knowledge and ease, with Arabic, transliteration, simple meanings and printable cards. Find practical ways to study before exams.',
    heading: 'Dua for studying and exams',
    intro: 'Ask Allah for more knowledge and ease. These two duas come from Surah Taha and can help children learn how to make dua before studying or speaking.',
    review: 'Reading aids and learning meanings are for teacher review.',
    related: [
      ['/learn/worksheets/', 'Print a learning worksheet'],
      ['/learn/duas/sleeping/', 'Read the bedtime dua guide'],
      ['https://sunnah.com/muslim:2722', 'Related hadith on beneficial knowledge · Sahih Muslim 2722']
    ]
  },
  ur: {
    title: 'بچوں کے لیے پڑھائی اور امتحان کی دعا | اوپن مکتب',
    description: 'علم اور آسانی کی دو قرآنی دعائیں عربی، رومن تلفظ، آسان معنی اور پرنٹ کارڈ کے ساتھ پڑھیں، اور امتحان کی تیاری کے لیے عملی طریقے دیکھیں۔',
    heading: 'پڑھائی اور امتحان کی دعا',
    intro: 'اللہ سے علم میں اضافہ اور کام میں آسانی مانگیں۔ سورۂ طٰہٰ کی ان دو دعاؤں سے بچے پڑھنے یا بولنے سے پہلے دعا کرنا سیکھ سکتے ہیں۔',
    review: 'پڑھنے کی مدد اور آسان معنی اساتذہ کے جائزے کے لیے ہیں۔',
    related: [
      ['/learn/worksheets/', 'مشق کا ورق پرنٹ کریں'],
      ['/learn/duas/sleeping/', 'سونے کی دعا کی رہنمائی پڑھیں'],
      ['https://sunnah.com/muslim:2722', 'فائدہ مند علم سے متعلق حدیث · صحیح مسلم ۲۷۲۲']
    ]
  },
  hi: {
    title: 'बच्चों के लिए पढ़ाई और परीक्षा की दुआ | ओपन मकतब',
    description: 'इल्म और आसानी की दो क़ुरआनी दुआएँ अरबी, रोमन उच्चारण, आसान अर्थ और प्रिंट कार्ड के साथ सीखें। परीक्षा की तैयारी के अभ्यास भी देखें।',
    heading: 'पढ़ाई और परीक्षा की दुआ',
    intro: 'अल्लाह से इल्म में बढ़ोतरी और आसानी माँगें। सूरह ताहा की दो दुआओं से बच्चे पढ़ने या बोलने से पहले दुआ करना सीख सकते हैं।',
    review: 'पढ़ने की मदद और आसान अर्थ शिक्षकों की समीक्षा के लिए हैं।',
    related: [
      ['/learn/worksheets/', 'अभ्यास की वर्कशीट प्रिंट करें'],
      ['/learn/duas/sleeping/', 'सोने की दुआ की मार्गदर्शिका पढ़ें'],
      ['https://sunnah.com/muslim:2722', 'फ़ायदेमंद इल्म पर संबंधित हदीस · सहीह मुस्लिम 2722']
    ]
  }
};

export function studyingDuasPage(language, pathFor, escape) {
  return duaDetailPage(language, copy[language], examples, pathFor, escape);
}
