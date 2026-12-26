const titles = {
  en: {
    title: 'Pillars of Islam and Pillars of Iman for Kids | Open Maktab',
    description: 'Learn the five pillars of Islam and six pillars of iman with two printable charts, activities and explained questions for ages 4–9 and 10–16.',
    heading: 'Pillars of Islam and iman for kids',
    intro: 'Explore the five practices and six beliefs named in the Hadith of Jibril. Use the age notes, then check what you remember.',
    islam: 'The five pillars of Islam', iman: 'The six pillars of iman',
    younger: 'Ages 4–9', older: 'Ages 10–16', print: 'Print both charts',
    quiz: 'Take the five pillars quiz', prophets: 'Try the prophets quiz', prayer: 'Learn the steps of salah', ramadan: 'Read the Ramadan family plan', faith: 'Check the six beliefs', answer: 'Show answer',
    sources: 'Sources', review: 'These teaching notes are pending teacher review.',
    citations: ['Sahih Muslim 8a · Hadith of Jibril', 'Sahih al-Bukhari 8 · five pillars', 'Quran 2:285 · belief', 'Quran 4:136 · belief', 'Quran 2:183 · fasting', 'Quran 3:97 · pilgrimage']
  },
  ur: {
    title: 'بچوں کے لیے ارکانِ اسلام اور ارکانِ ایمان | اوپن مکتب',
    description: 'اسلام کے پانچ اور ایمان کے چھ ارکان پڑھیں۔ ۴ سے ۹ اور ۱۰ سے ۱۶ سال کے لیے دو پرنٹ چارٹ، سرگرمیاں اور مشقی سوال۔',
    heading: 'بچوں کے لیے ارکانِ اسلام اور ارکانِ ایمان',
    intro: 'حدیثِ جبریل میں بیان کردہ پانچ اعمال اور چھ عقائد دیکھیں۔ عمر کے مطابق توضیح پڑھیں، پھر جواب جانچیں۔',
    islam: 'اسلام کے پانچ ارکان', iman: 'ایمان کے چھ ارکان',
    younger: '۴ سے ۹ سال', older: '۱۰ سے ۱۶ سال', print: 'دونوں چارٹ پرنٹ کریں',
    quiz: 'پانچ ارکان کا کوئز حل کریں', prophets: 'انبیاء کا کوئز حل کریں', prayer: 'نماز کا طریقہ سیکھیں', ramadan: 'خاندان کا رمضان منصوبہ پڑھیں', faith: 'چھ عقائد کو دہرائیں', answer: 'جواب دیکھیں',
    sources: 'حوالے', review: 'تدریسی وضاحت اساتذہ کے جائزے کے لیے ہے۔',
    citations: ['صحیح مسلم ۸ الف، حدیثِ جبریل', 'صحیح بخاری ۸، پانچ ارکان', 'قرآن ۲:۲۸۵، ایمان', 'قرآن ۴:۱۳۶، ایمان', 'قرآن ۲:۱۸۳، روزہ', 'قرآن ۳:۹۷، حج']
  },
  hi: {
    title: 'बच्चों के लिए इस्लाम और ईमान के स्तंभ | ओपन मकतब',
    description: 'इस्लाम के पाँच और ईमान के छह स्तंभ जानें। 4–9 और 10–16 साल के बच्चों के लिए दो प्रिंट चार्ट, गतिविधियाँ और सवाल।',
    heading: 'बच्चों के लिए इस्लाम और ईमान के स्तंभ',
    intro: 'हदीस-ए-जिब्रील में बताए गए पाँच अमल और छह अकीदे देखें। उम्र के हिसाब से विवरण पढ़ें और अपने जवाब जाँचें।',
    islam: 'इस्लाम के पाँच स्तंभ', iman: 'ईमान के छह स्तंभ',
    younger: '4–9 साल', older: '10–16 साल', print: 'दोनों चार्ट प्रिंट करें',
    quiz: 'पाँच स्तंभों का क्विज़ हल करें', prophets: 'नबियों का क्विज़ हल करें', prayer: 'नमाज़ का तरीक़ा सीखें', ramadan: 'रमज़ान की पारिवारिक योजना पढ़ें', faith: 'छह अकीदे दोहराएँ', answer: 'जवाब देखें',
    sources: 'संदर्भ', review: 'पढ़ाई के लिखित संकेत शिक्षक समीक्षा के लिए हैं।',
    citations: ['सहीह मुस्लिम 8a · हदीस-ए-जिब्रील', 'सहीह अल-बुख़ारी 8 · पाँच स्तंभ', 'क़ुरआन 2:285 · ईमान', 'क़ुरआन 4:136 · ईमान', 'क़ुरआन 2:183 · रोज़ा', 'क़ुरआन 3:97 · हज']
  }
};

const charts = {
  en: [
    [
      ['Shahadah','Worship Allah alone and believe that Muhammad is His Messenger. Say both parts in your own words.','Connect the testimony to one act of worship. Explain for whom it is done and where its teaching comes from.'],
      ['Salah','Muslims pray five prescribed prayers each day. Name one prayer you have heard at home and say when it happens.','Use a local timetable and the salah guide to connect the names, times and units. Ask a teacher to check a movement or a recitation.'],
      ['Zakat','Zakat is a duty that helps people who can receive it. Talk about one way a family can help someone in need.','Compare obligatory zakat with voluntary charity. A qualified teacher can explain the conditions, the property involved and eligible recipients.'],
      ['Sawm','During Ramadan, Muslims who are required to fast begin at dawn and break the fast at sunset. Place suhoor and iftar on a timeline.','Read Quran 2:183 and explain how fasting relates to taqwa. Ask about individual duties or exemptions using the specific circumstances.'],
      ['Hajj','Pilgrims go to Makkah for Hajj. Find Makkah on a map and say what they travel there to do.','Find the condition of ability in Quran 3:97. Bring questions about what it means in a particular situation to a qualified teacher.']
    ],
    [
      ['Allah','Allah alone deserves worship. Give one example of something you do for Allah.','Explain how belief in Allah connects with intention in a familiar act of worship. Use the testimony to check your explanation.'],
      ['Angels','Allah created angels. Jibril brought revelation by Allah’s command.','Find belief in the angels in the Hadith of Jibril. Separate this belief from additional details that should be checked in their sources.'],
      ['Revealed books','Allah sent books as guidance. The Quran is one of the books Allah revealed.','Read Quran 2:285 and identify where belief in the books is named. Explain the difference between knowing a title and understanding why revelation is guidance.'],
      ['Messengers','Allah sent messengers to guide people. Name one messenger whose story you have heard.','Choose a messenger and locate a Quran reference in the prophets quiz. Explain one part of the story using that reference.'],
      ['The Last Day','People will be raised and called to account. Think of a choice you can make with care.','Discuss how belief in resurrection and accountability relates to justice. Keep questions about particular individuals for a qualified teacher.'],
      ['Divine decree','Trust Allah and try to make good choices. You can ask for help while making an effort.','The Hadith of Jibril includes belief in divine decree. Explain why your choices still carry responsibility, then take any deeper question to a teacher.']
    ],
    [
      ['Which belief includes Jibril?','Belief in the angels. In the hadith, Jibril is the visitor who asks the questions.'],
      ['Which belief includes resurrection and accountability?','Belief in the Last Day. It includes being raised and called to account.'],
      ['How many beliefs does the iman chart name?','Six. The Hadith of Jibril names Allah, His angels, His books, His messengers, the Last Day and divine decree.']
    ]
  ],
  ur: [
    [
      ['شہادت','صرف اللہ کی عبادت کریں اور مانیں کہ محمد ﷺ اللہ کے رسول ہیں۔ دونوں حصوں کا مطلب اپنے لفظوں میں کہیں۔','کسی ایک عبادت کو شہادت سے جوڑیں۔ بتائیں وہ کس کے لیے ہے اور اس کا طریقہ کس کی تعلیم سے ملا۔'],
      ['نماز','مسلمان دن میں پانچ فرض نمازیں پڑھتے ہیں۔ گھر میں سنی کسی ایک نماز کا نام اور اس کا وقت بتائیں۔','مقامی اوقات اور نماز کی رہنمائی سے نام، وقت اور رکعتیں ملائیں۔ ایک حرکت یا قراءت استاد سے جانچیں۔'],
      ['زکوٰۃ','زکوٰۃ ایک فرض ہے جس سے مستحق لوگوں کی مدد ہوتی ہے۔ سوچیں گھر والے کسی ضرورت مند کی کیسے مدد کر سکتے ہیں۔','فرض زکوٰۃ اور نفلی صدقہ کا فرق سمجھیں۔ مال، شرائط اور مستحقین کے بارے میں مستند عالم سے سوال کریں۔'],
      ['روزہ','رمضان میں روزہ رکھنے والے صبح صادق سے غروب تک کھانے پینے سے رکتے ہیں۔ سحری اور افطار کے اوقات دکھائیں۔','قرآن ۲:۱۸۳ میں روزے اور تقویٰ کا تعلق دیکھیں۔ کسی کی رخصت یا ذمہ داری کے بارے میں اصل حالات بتا کر پوچھیں۔'],
      ['حج','حج کے لیے لوگ مکہ مکرمہ جاتے ہیں۔ نقشے میں مکہ دکھائیں اور بتائیں کہ لوگ وہاں کس عبادت کے لیے جاتے ہیں۔','قرآن ۳:۹۷ میں استطاعت کی شرط تلاش کریں۔ کسی خاص صورت میں اس کا مطلب مستند استاد سے سمجھیں۔']
    ],
    [
      ['اللہ','عبادت کے لائق صرف اللہ ہے۔ ایک ایسا عمل بتائیں جو آپ اللہ کے لیے کرتے ہیں۔','کسی مانوس عبادت میں نیت اور اللہ پر ایمان کا تعلق بیان کریں۔ اپنی وضاحت کو شہادت کی مدد سے جانچیں۔'],
      ['فرشتے','اللہ نے فرشتے پیدا کیے ہیں۔ جبریل اللہ کے حکم سے وحی لائے۔','حدیثِ جبریل میں فرشتوں پر ایمان کا ذکر تلاش کریں۔ مزید تفصیل کا مستند حوالہ دیکھ کر سوال کریں۔'],
      ['نازل کی ہوئی کتابیں','اللہ نے ہدایت کے لیے کتابیں نازل کیں۔ قرآن اللہ کی نازل کی ہوئی کتاب ہے۔','قرآن ۲:۲۸۵ میں کتابوں پر ایمان تلاش کریں۔ سوچیں کتاب کا نام یاد کرنے اور ہدایت سے فائدہ اٹھانے میں کیا فرق ہے۔'],
      ['رسول','اللہ نے لوگوں کی رہنمائی کے لیے رسول بھیجے۔ کسی ایک رسول کا نام بتائیں جن کا واقعہ آپ نے سنا ہے۔','انبیاء کے کوئز سے ایک رسول اور قرآنی حوالہ منتخب کریں۔ اس حوالے کی مدد سے واقعے کا ایک حصہ سمجھائیں۔'],
      ['آخرت','لوگ دوبارہ اٹھائے جائیں گے اور ان کا حساب ہوگا۔ کسی ایسے فیصلے پر غور کریں جو آپ سوچ سمجھ کر کر سکتے ہیں۔','دوبارہ اٹھائے جانے اور حساب کو عدل سے جوڑیں۔ کسی مخصوص شخص کا معاملہ طے کرنے کے بجائے استاد سے رہنمائی لیں۔'],
      ['تقدیر','اللہ پر بھروسہ کریں اور درست کام کی کوشش کریں۔ کوشش کے ساتھ مدد کی دعا بھی کر سکتے ہیں۔','حدیثِ جبریل میں تقدیر پر ایمان بیان ہوا ہے۔ اسے اپنے انتخاب کی ذمہ داری کے ساتھ سمجھیں اور مزید سوال استاد سے پوچھیں۔']
    ],
    [
      ['جبریل کا تعلق کس عقیدے سے ہے؟','فرشتوں پر ایمان سے۔ حدیث میں جبریل سوال کرنے والے کی صورت میں آئے۔'],
      ['دوبارہ اٹھائے جانے اور حساب کا تعلق کس عقیدے سے ہے؟','آخرت پر ایمان سے۔ اس میں دوبارہ اٹھایا جانا اور حساب شامل ہیں۔'],
      ['ایمان کے چارٹ میں کتنے عقائد ہیں؟','چھ۔ اللہ، اس کے فرشتوں، کتابوں، رسولوں، آخرت اور تقدیر پر ایمان۔']
    ]
  ],
  hi: [
    [
      ['शहादत','इबादत केवल अल्लाह के लिए है और मुहम्मद ﷺ उनके रसूल हैं। दोनों बातें अपने शब्दों में कहें।','गवाही को एक इबादत से जोड़ें। बताएँ कि वह किसके लिए अदा होती है और उसका तरीका कहाँ से सीखा जाता है।'],
      ['नमाज़','मुसलमान रोज़ पाँच फ़र्ज़ नमाज़ें पढ़ते हैं। घर में सुनी किसी एक नमाज़ का नाम और उसका समय बताएँ।','समय-सारणी और नमाज़ की मार्गदर्शिका देखकर नाम, समय और रकअतें मिलाएँ। शिक्षक से कोई एक काम जाँचने को कहें।'],
      ['ज़कात','ज़कात एक ज़िम्मेदारी है जिससे उसके हक़दारों की मदद होती है। परिवार की किसी मदद करने वाली गतिविधि पर बात करें।','फ़र्ज़ ज़कात की तुलना अपनी ख़ुशी से दिए सदक़े से करें। माल, शर्तों और हक़दारों के बारे में योग्य शिक्षक से पूछें।'],
      ['रोज़ा','रमज़ान में रोज़ा फ़ज्र से शुरू होकर सूर्यास्त तक रहता है। सहरी और इफ़्तार को एक समय-पंक्ति पर रखें।','क़ुरआन 2:183 में रोज़े और तक़वा का संबंध देखें। किसी व्यक्ति की ज़िम्मेदारी या छूट का सवाल सही हालात के साथ पूछें।'],
      ['हज','लोग हज के लिए मक्का जाते हैं। नक़्शे पर मक्का दिखाएँ और बताएँ कि वे वहाँ किस इबादत के लिए जाते हैं।','क़ुरआन 3:97 में सामर्थ्य की शर्त खोजें। किसी ख़ास स्थिति में उसका अर्थ योग्य शिक्षक से समझें।']
    ],
    [
      ['अल्लाह','इबादत केवल अल्लाह की होती है। एक काम बताएँ जिसे आप अल्लाह के लिए करते हैं।','किसी परिचित इबादत में नीयत और अल्लाह पर ईमान का संबंध समझाएँ। अपनी व्याख्या गवाही से मिलाकर देखें।'],
      ['फ़रिश्ते','अल्लाह ने फ़रिश्तों को पैदा किया। जिब्रील अल्लाह के हुक्म से वह्य लाए।','हदीस-ए-जिब्रील में फ़रिश्तों पर ईमान ढूँढ़ें। इसके बारे में सुनी हुई और बातें उनके संदर्भ से जाँचें।'],
      ['उतारी हुई किताबें','अल्लाह ने हिदायत के लिए किताबें उतारीं। क़ुरआन अल्लाह की उतारी हुई किताब है।','क़ुरआन 2:285 में किताबों पर ईमान ढूँढ़ें। किताब का नाम याद करने और हिदायत का अर्थ समझने के अंतर पर सोचें।'],
      ['रसूल','अल्लाह ने लोगों की हिदायत के लिए रसूल भेजे। किसी एक रसूल का नाम बताएँ जिनका वाक़या आपने सुना है।','नबियों के क्विज़ से किसी रसूल और क़ुरआनी संदर्भ को चुनें। उससे वाक़ये का एक हिस्सा समझाएँ।'],
      ['आख़िरत','लोग दोबारा उठाए जाएँगे और उनका हिसाब होगा। ऐसे फ़ैसले पर सोचें जिसे आप ध्यान से कर सकते हैं।','दोबारा उठने और अपने कामों के हिसाब को इंसाफ़ से जोड़ें। किसी ख़ास व्यक्ति के बारे में सवाल योग्य शिक्षक से पूछें।'],
      ['तक़दीर','अल्लाह पर भरोसा करें और सही काम करने की कोशिश करें। कोशिश के साथ मदद की दुआ कर सकते हैं।','हदीस-ए-जिब्रील में तक़दीर पर ईमान है। समझाएँ कि अपने चुनाव की ज़िम्मेदारी कैसे बनी रहती है। विस्तार शिक्षक से समझें।']
    ],
    [
      ['जिब्रील का संबंध किस अकीदे से है?', 'फ़रिश्तों पर ईमान से। हदीस में जिब्रील सवाल पूछने आए थे।'],
      ['दोबारा उठाए जाने और हिसाब का संबंध किस अकीदे से है?', 'आख़िरत पर ईमान से। उसमें लोगों का दोबारा उठना और हिसाब शामिल हैं।'],
      ['ईमान के चार्ट में कितने अकीदे हैं?', 'छह। अल्लाह, उनके फ़रिश्तों, किताबों, रसूलों, आख़िरत और तक़दीर पर ईमान।']
    ]
  ]
};

const sources = ['https://sunnah.com/muslim:8a', 'https://sunnah.com/bukhari:8', 'https://quran.com/2/285', 'https://quran.com/4/136', 'https://quran.com/2/183', 'https://quran.com/3/97'];
export const pillars = titles;

export function pillarsPage(language, pathFor, escape) {
  const copy = titles[language];
  const [islam, iman, questions] = charts[language];
  const chart = (heading, rows) => `<section class="pillars-group">
    <h2>${escape(heading)}</h2>
    <div class="class-grid">${rows.map(([title, younger, older]) => `<article class="class-card pillar-card">
      <h3>${escape(title)}</h3>
      <dl><dt>${escape(copy.younger)}</dt><dd>${escape(younger)}</dd>
      <dt>${escape(copy.older)}</dt><dd>${escape(older)}</dd></dl>
    </article>`).join('')}</div>
  </section>`;
  return `<section class="wrap maktab-intro pillars-page">
    <header><h1>${escape(copy.heading)}</h1><p class="intro">${escape(copy.intro)}</p>
      <a class="button" href="${pathFor(language, '/quizzes/pillars-of-islam/')}">${escape(copy.quiz)}</a>
    </header>
    <div class="printable-practice pillars-charts">
      ${chart(copy.islam, islam)}${chart(copy.iman, iman)}
      <button type="button" class="button print-practice" hidden>${escape(copy.print)}</button>
    </div>
    <section class="course-exercise" aria-labelledby="faith-check">
      <h2 id="faith-check">${escape(copy.faith)}</h2>
      <div class="worksheet-questions">${questions.map(([question, answer]) => `<div><p>${escape(question)}</p>
        <details><summary>${escape(copy.answer)}</summary><p>${escape(answer)}</p></details></div>`).join('')}</div>
    </section>
    <div class="actions">
      <a class="text-link" href="${pathFor(language, '/quizzes/prophets/')}">${escape(copy.prophets)}</a>
      <a class="text-link" href="${pathFor(language, '/learn/how-to-pray/')}">${escape(copy.prayer)}</a>
      <a class="text-link" href="${pathFor(language, '/learn/ramadan/')}">${escape(copy.ramadan)}</a>
    </div>
    <p>${escape(copy.review)}</p>
    <section class="course-references" aria-labelledby="pillars-sources">
      <h2 id="pillars-sources">${escape(copy.sources)}</h2>
      <ul>${sources.map((source, i) => `<li><a href="${source}">${escape(copy.citations[i])}</a></li>`).join('')}</ul>
    </section>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`;
}
