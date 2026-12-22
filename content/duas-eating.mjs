import { duaDetailPage } from './dua-detail.mjs';

const examples = [
  [3, 'Bismi Allāh.'],
  [4, 'Bismi Allāhi fī awwalihi wa ākhirihi.'],
  [5, 'Al-ḥamdu lillāhi alladhī aṭʿamanī hādhā wa razaqanīhi min ghayri ḥawlin minnī wa lā quwwah.']
];

const copy = {
  en: {
    title: 'Dua Before Eating and After Eating | Open Maktab',
    description: 'Learn Bismillah before eating, what to say if you forget, and the dua after food. Includes Arabic, transliteration, meanings, hadith and printable cards.',
    heading: 'Dua before eating and after eating',
    intro: 'Begin a meal with Bismillah. The cards show what to say if you remember after starting, and a reported dua for thanking Allah after eating.',
    review: 'Reading aids and learning meanings are for teacher review.'
  },
  ur: {
    title: 'کھانے سے پہلے اور کھانے کے بعد کی دعا | اوپن مکتب',
    description: 'کھانے سے پہلے بسم اللہ، بھول جانے پر کہے جانے والے الفاظ اور کھانے کے بعد کی دعا عربی، آسان معنی اور حدیث کے حوالے سے سیکھیں۔',
    heading: 'کھانے سے پہلے اور بعد کی دعا',
    intro: 'کھانا بسم اللہ سے شروع کریں۔ کارڈ میں شروع میں بھول جانے پر کہے جانے والے الفاظ اور کھانے کے بعد اللہ کا شکر ادا کرنے کی روایت شدہ دعا ہے۔',
    review: 'پڑھنے کی مدد اور آسان معنی اساتذہ کے جائزے کے لیے ہیں۔'
  },
  hi: {
    title: 'खाना खाने से पहले और बाद की दुआ | ओपन मकतब',
    description: 'खाने से पहले बिस्मिल्लाह, भूल जाने पर क्या कहें और खाने के बाद की दुआ सीखें। अरबी, अर्थ, हदीस और प्रिंट कार्ड शामिल हैं।',
    heading: 'खाने से पहले और बाद की दुआ',
    intro: 'खाना बिस्मिल्लाह से शुरू करें। कार्ड में शुरुआत में भूलने पर कहे जाने वाले शब्द और खाने के बाद अल्लाह का शुक्र करने की रिवायत है।',
    review: 'पढ़ने की मदद और आसान अर्थ शिक्षकों की समीक्षा के लिए हैं।'
  }
};

export const eatingDuasPage = (language, pathFor, escape) => duaDetailPage(language, copy[language], examples, pathFor, escape);
