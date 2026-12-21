const copy = {
  en: {
    title: 'Join the Waiting List | Open Maktab',
    description: 'Find out how the Open Maktab waiting list works and what your child can practise while waiting.',
    heading: 'The class waiting list',
    paragraphs: [
      'If we have received your request and a suitable group is full or has yet to open, your child stays on the waiting list. You do not need to send the same request again.',
      'Each group needs at least four children whose age band, teaching language, reading level and availability match. We will contact the parent or guardian by email when we can offer a place. A request does not guarantee a start date.',
      'You can begin practising at home now. Try recognising Arabic letters with the Noorani Qaida, taking turns practising wudu, or adding one short dua to your bedtime routine.',
      'If you would like to help Open Maktab as a teacher or donor, contact us at info@openmaktab.com.'
    ],
    lessons: 'Browse free lessons', registration: 'Request a place'
  },
  ur: {
    title: 'انتظار کی فہرست | اوپن مکتب',
    description: 'جانیں کہ اوپن مکتب کی انتظار کی فہرست کیسے کام کرتی ہے اور انتظار کے دوران بچے کیا سیکھ سکتے ہیں۔',
    heading: 'کلاس کی انتظار کی فہرست',
    paragraphs: [
      'اگر ہمیں آپ کی درخواست مل گئی ہے اور مناسب گروپ بھرا ہوا ہے یا ابھی شروع نہیں ہوا تو آپ کا بچہ انتظار کی فہرست میں رہے گا۔ دوبارہ وہی درخواست بھیجنے کی ضرورت نہیں ہے۔',
      'گروپ کے لیے کم از کم چار بچے درکار ہیں جن کی عمر، تدریسی زبان، پڑھنے کی سطح اور دستیاب وقت ملتے ہوں۔ جگہ دستیاب ہونے پر ہم والدین یا سرپرست کو ای میل کریں گے۔ درخواست سے آغاز کی تاریخ کی ضمانت نہیں ملتی۔',
      'گھر میں ابھی سے مشق شروع کر سکتے ہیں۔ نورانی قاعدے سے عربی حروف پہچانیں، باری باری وضو کی مشق کریں یا سونے کے معمول میں ایک مختصر دعا شامل کریں۔',
      'اگر آپ استاد یا عطیہ دہندہ کے طور پر مدد کرنا چاہتے ہیں تو info@openmaktab.com پر رابطہ کریں۔'
    ],
    lessons: 'مفت اسباق دیکھیں', registration: 'جگہ کی درخواست دیں'
  },
  hi: {
    title: 'प्रतीक्षा सूची | ओपन मकतब',
    description: 'जानें कि ओपन मकतब की प्रतीक्षा सूची कैसे काम करती है और इंतज़ार के दौरान बच्चा क्या अभ्यास कर सकता है।',
    heading: 'कक्षा की प्रतीक्षा सूची',
    paragraphs: [
      'अगर आपका अनुरोध मिल गया है और सही समूह भर गया है या अभी शुरू नहीं हुआ है, तो आपका बच्चा प्रतीक्षा सूची में रहेगा। वही अनुरोध फिर से भेजने की ज़रूरत नहीं है।',
      'एक समूह के लिए कम से कम चार बच्चे चाहिए जिनकी आयु, पढ़ाई की भाषा, पढ़ने का स्तर और उपलब्ध समय मिलता हो। जगह मिलने पर हम माता-पिता या अभिभावक को ईमेल करेंगे। अनुरोध करने से शुरू होने की तारीख तय नहीं होती।',
      'घर पर अभी से अभ्यास शुरू करें। नूरानी क़ायदे में अरबी अक्षर पहचानें, बारी-बारी से वुज़ू का अभ्यास करें या सोने के समय एक छोटी दुआ शामिल करें।',
      'शिक्षक या दानदाता के रूप में मदद करने के लिए info@openmaktab.com पर संपर्क करें।'
    ],
    lessons: 'मुफ़्त पाठ देखें', registration: 'जगह के लिए अनुरोध भेजें'
  }
};

export function waitingListPage(locale, pathFor, escape) {
  const text = copy[locale];
  return [text, `<section class="form-page wrap">
    <h1>${escape(text.heading)}</h1>
    ${text.paragraphs.map((paragraph) => `<p>${escape(paragraph).replace('info@openmaktab.com', '<a href="mailto:info@openmaktab.com">info@openmaktab.com</a>')}</p>`).join('')}
    <div class="actions">
      <a class="button" href="${pathFor(locale)}#lessons">${escape(text.lessons)}</a>
      <a class="text-link" href="${pathFor(locale, '/join/')}">${escape(text.registration)}</a>
    </div>
  </section>`];
}
