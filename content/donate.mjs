export const donate = {
  en: {
    nav: 'Donate', title: 'Donate to Free Islamic Education for Children | Open Maktab',
    description: 'See how a $15 monthly gift can help cover one child’s Quran and Islamic studies classes. Read about Open Maktab’s donation plans and nonprofit status.',
    heading: 'Help keep classes free',
    intro: 'Open Maktab’s live Quran and Islamic studies classes are free for families. A gift of $15 helps cover the budgeted cost of teaching one child for a month.',
    impact: 'Estimate the teaching costs a gift could support', model: 'Gift amount in US dollars', select: 'Choose a gift amount',
    custom: 'Enter a different amount (USD)', monthly: 'Monthly', once: 'One-time', frequency: 'Gift frequency',
    status: 'Online giving is not open yet', statusText: 'Use the estimator to explore the budget. It does not submit a donation or collect payment details.',
    contact: 'Ask about supporting Open Maktab', refunds: 'Read the draft refund policy', sponsor: 'Sponsor a class', reporting: 'See where donations go', sadaqah: 'What is sadaqah jariyah?', units: ['child-month', 'child-months'],
    result: '{amount} {frequency} could cover about {quantity} {unit} of teaching costs.'
  },
  ur: {
    nav: 'عطیہ دیں', title: 'بچوں کی مفت اسلامی تعلیم کے لیے عطیہ | اوپن مکتب',
    description: 'جانیں کہ ۱۵ امریکی ڈالر کا ماہانہ عطیہ ایک بچے کی قرآن اور اسلامیات کی تعلیم کا بجٹ پورا کرنے میں کیسے مدد کرتا ہے۔',
    heading: 'کلاسیں مفت رکھنے میں مدد کریں',
    intro: 'اوپن مکتب کی براہِ راست قرآن اور اسلامیات کی کلاسیں خاندانوں کے لیے مفت ہیں۔ ۱۵ امریکی ڈالر ایک بچے کی ایک ماہ کی تدریس کا متوقع خرچ پورا کرنے میں مدد دیتے ہیں۔',
    impact: 'عطیے سے تدریس کے خرچ کا اندازہ لگائیں', model: 'عطیے کی رقم امریکی ڈالر میں', select: 'عطیے کی رقم منتخب کریں',
    custom: 'کوئی اور رقم درج کریں (امریکی ڈالر)', monthly: 'ماہانہ', once: 'ایک بار', frequency: 'عطیہ دینے کی مدت',
    status: 'آن لائن عطیات ابھی شروع نہیں ہوئے', statusText: 'اس حساب سے بجٹ کا اندازہ لگائیں۔ یہاں عطیہ جمع نہیں ہوتا اور ادائیگی کی معلومات نہیں مانگی جاتیں۔',
    contact: 'اوپن مکتب کی مدد کے بارے میں پوچھیں', refunds: 'عطیہ واپسی کی مجوزہ پالیسی پڑھیں', sponsor: 'کلاس کی کفالت کریں', reporting: 'دیکھیں عطیات کہاں خرچ ہوتے ہیں', sadaqah: 'صدقہ جاریہ کیا ہے؟', units: ['بچے کی ایک ماہ کی تدریس', 'بچوں کے ماہانہ تعلیمی خرچ'],
    result: '{amount} ({frequency}) تقریباً {quantity} بچوں کی ایک ماہ کی تدریس کے بجٹ کے برابر ہے۔'
  },
  hi: {
    nav: 'दान करें', title: 'बच्चों की मुफ़्त इस्लामी तालीम के लिए दान | ओपन मकतब',
    description: 'जानें कि 15 अमेरिकी डॉलर का मासिक दान एक बच्चे की क़ुरआन और इस्लामी तालीम का अनुमानित ख़र्च कैसे पूरा करता है।',
    heading: 'कक्षाएँ मुफ़्त रखने में मदद करें',
    intro: 'ओपन मकतब की लाइव क़ुरआन और इस्लामी तालीम परिवारों के लिए मुफ़्त है। 15 अमेरिकी डॉलर एक बच्चे की एक महीने की पढ़ाई का अनुमानित ख़र्च पूरा करने में मदद करते हैं।',
    impact: 'अनुमान लगाएँ कि दान से पढ़ाई का कितना ख़र्च पूरा होगा', model: 'अमेरिकी डॉलर में दान की राशि', select: 'दान की राशि चुनें',
    custom: 'अलग राशि दर्ज करें (अमेरिकी डॉलर)', monthly: 'मासिक', once: 'एक बार', frequency: 'दान की आवृत्ति',
    status: 'ऑनलाइन दान अभी शुरू नहीं हुआ है', statusText: 'यह कैलकुलेटर बजट का अनुमान दिखाता है। इससे दान जमा नहीं होता और भुगतान की जानकारी नहीं ली जाती।',
    contact: 'ओपन मकतब की मदद के बारे में पूछें', refunds: 'दान वापसी नीति का मसौदा पढ़ें', sponsor: 'कक्षा का ख़र्च उठाने में मदद करें', reporting: 'देखें दान कहाँ जाता है', sadaqah: 'सदक़ा जारिया क्या है?', units: ['बच्चे का एक महीने का ख़र्च', 'बच्चों का एक महीने का ख़र्च'],
    result: '{amount} ({frequency}) से लगभग {quantity} {unit} पूरा हो सकता है।'
  }
};

export function donatePage(language, pathFor, escape) {
  const copy = donate[language];
  const money = new Intl.NumberFormat(language, {style:'currency', currency:'USD', maximumFractionDigits:0});
  return [copy, `<section class="wrap course-detail giving-page">
    <div class="course-detail-copy">
      <h1>${escape(copy.heading)}</h1>
      <p class="intro">${escape(copy.intro)}</p>
      <div class="timetable-status">
        <h2>${escape(copy.status)}</h2><p>${escape(copy.statusText)}</p>
        <div class="actions"><a class="button" href="${pathFor(language,'/contact/')}">${escape(copy.contact)}</a><a class="text-link" href="${pathFor(language,'/refunds/')}">${escape(copy.refunds)}</a><a class="text-link" href="${pathFor(language,'/donate/sponsor-a-class/')}">${escape(copy.sponsor)}</a><a class="text-link" href="${pathFor(language,'/donate/where-it-goes/')}">${escape(copy.reporting)}</a><a class="text-link" href="${pathFor(language, '/donate/sadaqah-jariyah/')}">${escape(copy.sadaqah)}</a></div>
      </div>
    </div>
    <section class="course-outline giving-estimator" aria-labelledby="giving-impact">
      <h2 id="giving-impact">${escape(copy.impact)}</h2>
      <div data-giving data-result="${escape(copy.result)}" data-single="${escape(copy.units[0])}" data-plural="${escape(copy.units[1])}" hidden>
        <fieldset><legend>${escape(copy.frequency)}</legend><div class="giving-options">
          <label><input type="radio" name="frequency" value="${escape(copy.monthly)}" checked><span>${escape(copy.monthly)}</span></label>
          <label><input type="radio" name="frequency" value="${escape(copy.once)}"><span>${escape(copy.once)}</span></label>
        </div></fieldset>
        <fieldset><legend>${escape(copy.select)}</legend><div class="giving-options">
          ${[10,15,25,50,100].map(amount=>`<label><input type="radio" name="gift" value="${amount}"${amount===15?' checked':''}><span>${escape(money.format(amount))}</span></label>`).join('')}
        </div></fieldset>
        <label class="giving-custom">${escape(copy.custom)}<input name="custom" type="number" min="1" max="1000000" step="0.01" inputmode="decimal"></label>
        <p class="giving-result" role="status"></p>
      </div>
      <noscript><p>${escape(copy.intro)}</p></noscript>
    </section>
    <script type="module" src="/assets/giving-estimator.mjs"></script>
  </section>`];
}
