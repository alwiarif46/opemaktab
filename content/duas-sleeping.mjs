import { duaDetailPage } from './dua-detail.mjs';

const examples = [
  [2, 'Bismika Allāhumma amūtu wa aḥyā.'],
  [0, 'Al-ḥamdu lillāhi alladhī aḥyānā baʿda mā amātanā wa ilayhi an-nushūr.']
];

const copy = {
  en: {
    title: 'Dua Before Sleeping and on Waking Up | Open Maktab',
    description: 'Learn the bedtime and waking duas in Arabic with transliteration, short meanings, hadith references and printable family practice cards.',
    heading: 'Dua before sleeping and on waking up',
    intro: 'Use the bedtime dua while settling for sleep and the waking dua when you get up. Read the Arabic and short learning meanings together.',
    review: 'Reading aids and learning meanings are for teacher review.',
    more: 'Read about preparing for sleep in Sahih al-Bukhari 247'
  },
  ur: {
    title: 'سونے سے پہلے اور جاگنے کے بعد کی دعا | اوپن مکتب',
    description: 'سونے اور جاگنے کی دعائیں عربی، رومن تلفظ، آسان معنی، حدیث کے حوالے اور پرنٹ کارڈ کے ساتھ سیکھیں۔',
    heading: 'سونے اور جاگنے کی دعا',
    intro: 'سونے کی تیاری کے وقت سونے کی دعا اور بیدار ہونے پر جاگنے کی دعا پڑھیں۔ عربی اور آسان معنی ساتھ دیکھیں۔',
    review: 'پڑھنے کی مدد اور آسان معنی اساتذہ کے جائزے کے لیے ہیں۔',
    more: 'سونے کی تیاری کے بارے میں صحیح بخاری ۲۴۷ پڑھیں'
  },
  hi: {
    title: 'सोने से पहले और जागने के बाद की दुआ | ओपन मकतब',
    description: 'सोने और जागने की दुआ अरबी, लिप्यंतरण, आसान अर्थ, हदीस और प्रिंट कार्ड के साथ सीखें।',
    heading: 'सोने से पहले और जागने के बाद की दुआ',
    intro: 'सोने की तैयारी करते समय सोने की दुआ और जागने पर सुबह की दुआ पढ़ें। अरबी और आसान अर्थ साथ देखें।',
    review: 'पढ़ने की मदद और आसान अर्थ शिक्षकों की समीक्षा के लिए हैं।',
    more: 'सोने की तैयारी के बारे में सहीह अल-बुख़ारी 247 पढ़ें'
  }
};

export function sleepingDuasPage(language, pathFor, escape) {
  const [metadata, body] = duaDetailPage(language, copy[language], examples, pathFor, escape);
  return [metadata, body + `<p class="wrap"><a href="https://sunnah.com/bukhari:247">${escape(metadata.more)}</a></p>`];
}
