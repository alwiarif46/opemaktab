const arabic = [
  'اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ وَنَشْكُرُكَ وَلَا نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ',
  'اللَّهُمَّ إِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَإِلَيْكَ نَسْعَى وَنَحْفِدُ وَنَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ إِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحِقٌ'
];
const transliteration = [
  'Allāhumma innā nastaʿīnuka wa nastaghfiruka wa nuʾminu bika wa natawakkalu ʿalayka wa nuthnī ʿalayka al-khayra kullahu wa nashkuruka wa lā nakfuruka wa nakhlaʿu wa natruku man yafjuruk.',
  'Allāhumma iyyāka naʿbudu wa laka nuṣallī wa nasjudu wa ilayka nasʿā wa naḥfidu wa narjū raḥmataka wa nakhshā ʿadhābaka. Inna ʿadhābaka bil-kuffāri mulḥiq.'
];
const entries = ['نَسْتَعِينُكَ','وَنَسْتَغْفِرُكَ','وَنَتَوَكَّلُ عَلَيْكَ','وَنَرْجُو رَحْمَتَكَ'];
const references = [
  'https://www.islamicacademy.org/html/Dua/Qunoot.htm',
  'https://seekersguidance.org/answers/hanafi-fiqh/forgetting-to-recite-the-qunut-in-witr-prayer/',
  'https://seekersguidance.org/answers/hanafi-fiqh/what-can-i-recite-during-the-qunut-of-witr-if-i-dont-know-the-sunna-supplication/'
];

const copy = {
  en: {
    title: 'Dua Qunoot in English, Arabic and Transliteration | Open Maktab',
    description: 'Read the Hanafi dua qunoot in Arabic with transliteration, learning meaning and a printable card. Learn where it belongs in witr.',
    heading: 'Dua qunoot in Hanafi witr',
    intro: 'In the Hanafi school, say qunoot in the third rakah of witr, after the standing recitation and additional takbir and before bowing.',
    prayer: 'Review the prayer guide', card: 'Dua qunoot practice card', print: 'Print the qunoot card', words: 'Key expressions',
    meanings: [
      'O Allah, we ask for Your help and forgiveness. We believe in You and rely on You. We praise You with all good, thank You and do not deny You. We renounce and leave those who defy You.',
      'O Allah, You alone we worship. For You we pray and prostrate. Towards You we strive and hasten. We hope for Your mercy and fear Your punishment. Your punishment reaches those who disbelieve.'
    ],
    glossary: ['We ask for Your help','And we ask for Your forgiveness','And we rely on You','And we hope for Your mercy'],
    review: 'Reading aids and learning meanings are for teacher review. Reviewed audio is not available yet.',
    source: 'References', sources: ['Islamic Academy, the commonly taught Arabic wording', 'SeekersGuidance, forgetting qunoot in Hanafi witr', 'SeekersGuidance, what to recite while learning']
  },
  ur: {
    title: 'حنفی وتر میں دعائے قنوت: عربی اور معنی | اوپن مکتب',
    description: 'حنفی دعائے قنوت عربی، رومن تلفظ، آسان معنی اور پرنٹ کارڈ کے ساتھ پڑھیں۔ جانیں کہ وتر میں کب پڑھی جاتی ہے۔',
    heading: 'حنفی وتر میں دعائے قنوت',
    intro: 'حنفی طریقے میں دعائے قنوت وتر کی تیسری رکعت میں، قیام کی قراءت اور اضافی تکبیر کے بعد اور رکوع سے پہلے پڑھی جاتی ہے۔',
    prayer: 'نماز کی رہنمائی دیکھیں', card: 'دعائے قنوت کا مشقی کارڈ', print: 'قنوت کا کارڈ پرنٹ کریں', words: 'اہم الفاظ',
    meanings: [
      'اے اللہ، ہم تجھ سے مدد اور بخشش مانگتے ہیں۔ ہم تجھ پر ایمان لاتے اور بھروسا کرتے ہیں۔ ہم تیری ہر بھلائی کے ساتھ تعریف کرتے ہیں، شکر ادا کرتے ہیں اور تیری ناشکری نہیں کرتے۔ ہم تیری نافرمانی کرنے والے سے الگ ہوتے اور اسے چھوڑ دیتے ہیں۔',
      'اے اللہ، ہم صرف تیری عبادت کرتے ہیں۔ تیرے لیے نماز اور سجدہ کرتے ہیں۔ تیری طرف کوشش کرتے اور بڑھتے ہیں۔ تیری رحمت کے امیدوار ہیں اور تیرے عذاب سے ڈرتے ہیں۔ تیرا عذاب انکار کرنے والوں کو پہنچتا ہے۔'
    ],
    glossary: ['ہم تجھ سے مدد مانگتے ہیں','اور تجھ سے بخشش مانگتے ہیں','اور تجھ پر بھروسا کرتے ہیں','اور تیری رحمت کی امید رکھتے ہیں'],
    review: 'تلفظ کی تحریری مدد اور آسان معنی اساتذہ کے جائزے کے لیے ہیں۔ جانچ شدہ آڈیو ابھی دستیاب نہیں۔',
    source: 'حوالے', sources: ['اسلامک اکیڈمی، عام طور پر پڑھائے جانے والے عربی الفاظ','سیکرز گائیڈنس، حنفی وتر میں قنوت بھول جانا','سیکرز گائیڈنس، قنوت سیکھنے کے دوران کیا پڑھیں']
  },
  hi: {
    title: 'हनफ़ी वित्र की दुआ क़ुनूत: अरबी और अर्थ | ओपन मकतब',
    description: 'हनफ़ी दुआ क़ुनूत अरबी पाठ, लिप्यंतरण, आसान अर्थ और प्रिंट कार्ड के साथ पढ़ें। जानें कि वित्र में यह कब पढ़ी जाती है।',
    heading: 'हनफ़ी वित्र में दुआ क़ुनूत',
    intro: 'हनफ़ी तरीक़े में दुआ क़ुनूत वित्र की तीसरी रकअत में, खड़े होकर पढ़ने और अतिरिक्त तकबीर के बाद और रुकू से पहले पढ़ी जाती है।',
    prayer: 'नमाज़ की मार्गदर्शिका देखें', card: 'दुआ क़ुनूत अभ्यास कार्ड', print: 'क़ुनूत कार्ड प्रिंट करें', words: 'ज़रूरी शब्द',
    meanings: [
      'ऐ अल्लाह, हम तुझसे मदद और माफ़ी माँगते हैं। हम तुझ पर ईमान लाते हैं और भरोसा करते हैं। हम हर भलाई के साथ तेरी तारीफ़ करते हैं, तेरा शुक्र करते हैं और नाशुक्री नहीं करते। तेरी नाफ़रमानी करने वाले से हम अलग होते हैं और उसे छोड़ते हैं।',
      'ऐ अल्लाह, हम सिर्फ़ तेरी इबादत करते हैं। तेरे लिए नमाज़ पढ़ते और सजदा करते हैं। तेरी ओर कोशिश करते और बढ़ते हैं। तेरी रहमत की उम्मीद रखते और तेरी सज़ा से डरते हैं। तेरी सज़ा इनकार करने वालों तक पहुँचती है।'
    ],
    glossary: ['हम तुझसे मदद माँगते हैं','और तुझसे माफ़ी माँगते हैं','और तुझ पर भरोसा करते हैं','और तेरी रहमत की उम्मीद रखते हैं'],
    review: 'पढ़ने की मदद और आसान अर्थ शिक्षकों की समीक्षा के लिए हैं। समीक्षा किया गया ऑडियो अभी उपलब्ध नहीं है।',
    source: 'संदर्भ', sources: ['इस्लामिक अकादमी, आम तौर पर पढ़ाया जाने वाला अरबी पाठ','सीकर्स गाइडेंस, हनफ़ी वित्र में क़ुनूत भूलना','सीकर्स गाइडेंस, क़ुनूत सीखते समय क्या पढ़ें']
  }
};

export function qunootPage(language, pathFor, escape) {
  const labels = copy[language];
  return [labels, `<section class="wrap maktab-intro">
    <header><h1>${escape(labels.heading)}</h1><p class="intro">${escape(labels.intro)}</p>
      <div class="actions"><a class="button" href="${pathFor(language,'/learn/how-to-pray/')}">${escape(labels.prayer)}</a></div>
    </header>
    <section class="course-exercise printable-practice" aria-labelledby="qunoot-card">
      <h2 id="qunoot-card">${escape(labels.card)}</h2>
      ${arabic.map((text,i)=>`<div class="qunoot-part">
        <p class="wudu-arabic" lang="ar" dir="rtl">${text}</p>
        <p class="kalima-transliteration" lang="ar-Latn" dir="ltr">${escape(transliteration[i])}</p>
        <p>${escape(labels.meanings[i])}</p>
      </div>`).join('')}
      <h3>${escape(labels.words)}</h3>
      <dl class="prayer-words">${entries.map((term,i)=>`<div><dt lang="ar" dir="rtl"><span lang="ar">${term}</span></dt><dd>${escape(labels.glossary[i])}</dd></div>`).join('')}</dl>
      <button type="button" class="button print-practice" hidden>${escape(labels.print)}</button>
    </section>
    <p>${escape(labels.review)}</p>
    <section class="course-references"><h2>${escape(labels.source)}</h2><ul>
      ${references.map((url,i)=>`<li><a href="${url}">${escape(labels.sources[i])}</a></li>`).join('')}
    </ul></section>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
