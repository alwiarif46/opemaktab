export const timetable = {
  en: {
    title: 'Class Timetable in Your Time Zone | Open Maktab',
    description: 'See how Open Maktab class times are confirmed. Send your local availability for free Quran and Islamic studies groups that meet three times each week.',
    heading: 'Class timetable in your time zone',
    intro: 'Confirmed Open Maktab group times will appear here. Groups meet live for 30 minutes, three times a week, after school or at weekends depending on the group.',
    status: 'Class times are awaiting confirmation',
    explanation: 'We publish times once a teacher and a group are confirmed. A parent can send their child’s local availability now or read how the waiting list works.',
    join: 'Send your availability', waiting: 'See how the waiting list works',
    steps: [
      ['Check the whole week', 'Choose times your child can regularly attend, including time to connect and settle before class.'],
      ['Use your own time zone', 'Tell us your country and time zone. Give your available hours in local time.'],
      ['Look for your group details', 'When a place is offered, check all three days and the teaching language before confirming.']
    ]
  },
  ur: {
    title: 'اپنے مقامی وقت کے مطابق کلاسوں کا شیڈول | اوپن مکتب',
    description: 'جانیں کہ اوپن مکتب کی کلاسوں کے اوقات کیسے طے ہوتے ہیں۔ مفت قرآن اور اسلامیات کی ہفتے میں تین کلاسوں کے لیے اپنے مقامی اوقات بتائیں۔',
    heading: 'اپنے مقامی وقت کے مطابق کلاسوں کا شیڈول',
    intro: 'اوپن مکتب کے تصدیق شدہ گروپوں کے اوقات یہاں درج ہوں گے۔ گروپ ۳۰ منٹ کے لیے ہفتے میں تین بار براہِ راست ملتے ہیں۔ اوقات گروپ کے مطابق اسکول کے بعد یا ہفتے کے آخر میں ہوتے ہیں۔',
    status: 'کلاس کے اوقات کی تصدیق ابھی باقی ہے',
    explanation: 'استاد اور گروپ کی تصدیق کے بعد اوقات شائع کیے جاتے ہیں۔ والدین اب بچے کے دستیاب مقامی اوقات بتا سکتے ہیں یا انتظار کی فہرست کا طریقہ پڑھ سکتے ہیں۔',
    join: 'اپنے دستیاب اوقات بتائیں', waiting: 'انتظار کی فہرست کا طریقہ دیکھیں',
    steps: [
      ['پورے ہفتے کا جائزہ لیں', 'وہ اوقات چنیں جب بچہ باقاعدگی سے شریک ہو سکے اور کلاس سے پہلے تیاری کا وقت بھی ہو۔'],
      ['اپنے مقامی وقت کا علاقہ استعمال کریں', 'ملک اور مقامی وقت کا علاقہ بتائیں۔ دستیاب اوقات مقامی وقت میں لکھیں۔'],
      ['گروپ کی تفصیلات دیکھیں', 'جگہ ملنے پر تصدیق سے پہلے تینوں دن اور تدریسی زبان دیکھ لیں۔']
    ]
  },
  hi: {
    title: 'आपके समय क्षेत्र में कक्षाओं की समय-सारणी | ओपन मकतब',
    description: 'जानें कि ओपन मकतब की कक्षाओं का समय कैसे तय होता है। हफ़्ते में तीन मुफ़्त क़ुरआन और इस्लामी तालीम की कक्षाओं के लिए अपना स्थानीय समय बताएँ।',
    heading: 'आपके समय क्षेत्र में कक्षाओं की समय-सारणी',
    intro: 'ओपन मकतब के पक्के समूहों का समय यहाँ दिखेगा। समूह के अनुसार लाइव कक्षा हफ़्ते में तीन बार 30 मिनट की होती है, स्कूल के बाद या सप्ताहांत पर।',
    status: 'कक्षाओं के समय की पुष्टि अभी बाकी है',
    explanation: 'शिक्षक और समूह तय होने पर हम समय प्रकाशित करते हैं। माता-पिता अभी स्थानीय उपलब्ध समय भेज सकते हैं या प्रतीक्षा सूची के बारे में पढ़ सकते हैं।',
    join: 'अपना उपलब्ध समय भेजें', waiting: 'प्रतीक्षा सूची के बारे में जानें',
    steps: [
      ['पूरा हफ़्ता देखें', 'ऐसा समय चुनें जब बच्चा नियमित रूप से जुड़ सके और कक्षा की तैयारी के लिए थोड़ा समय हो।'],
      ['अपने समय क्षेत्र का इस्तेमाल करें', 'अपना देश और समय क्षेत्र बताएँ। उपलब्ध घंटे स्थानीय समय में लिखें।'],
      ['समूह की जानकारी देखें', 'जगह मिलने पर तय करने से पहले तीनों दिन और पढ़ाई की भाषा देख लें।']
    ]
  }
};

export function timetablePage(language, pathFor, escape) {
  const copy = timetable[language];
  return [copy, `<section class="wrap timetable-intro">
    <h1>${escape(copy.heading)}</h1>
    <p class="intro">${escape(copy.intro)}</p>
    <section class="timetable-status" aria-labelledby="group-status">
      <h2 id="group-status">${escape(copy.status)}</h2>
      <p>${escape(copy.explanation)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/join/')}">${escape(copy.join)}</a>
        <a class="text-link" href="${pathFor(language, '/waiting-list/')}">${escape(copy.waiting)}</a>
      </div>
    </section>
    <ul class="timetable-steps">
      ${copy.steps.map(([title, text]) => `<li><h2>${escape(title)}</h2><p>${escape(text)}</p></li>`).join('')}
    </ul>
  </section>`];
}
