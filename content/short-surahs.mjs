import chapters from './short-surah-arabic.json' with { type: 'json' };

const copy = {
  en: {
    title: 'The Last 10 Short Surahs for Kids: Arabic and Practice | Open Maktab',
    description: 'Read the last ten surahs of the Quran in Arabic, open recordings on Quran.com, and use a printable memorisation and revision tracker.',
    heading: 'Short surahs for kids', intro: 'Read the last ten surahs of the Quran, from Al-Fil to An-Nas. Choose a chapter for reading, listening and review.',
    jump: 'Choose a surah', prayer: 'Learn how to pray', read: 'Show the Arabic verses', listen: 'Listen on Quran.com', note: 'Learning focus',
    tracker: 'Memorisation and revision tracker', print: 'Print the tracker', columns: ['Surah or verse', 'Listened', 'Read with help', 'Reviewed'],
    source: 'Arabic text is sourced from the Quran.com Quran Foundation API. Learning notes are for teacher review.',
    surahs: [
      ['Al-Fil', 'The surah recalls what happened to the people of the elephant. Look for the repeated description of what Allah did.'],
      ['Quraysh', 'Read how the surah connects the journeys of Quraysh, provision and worship. Compare the two seasons mentioned.'],
      ['Al-Ma’un', 'The surah calls attention to neglect and withholding help. Ask your teacher how it connects worship with care for others.'],
      ['Al-Kawthar', 'Read three short verses about Allah’s gift and the response of worship. Practise one whole verse at a time.'],
      ['Al-Kafirun', 'Notice the repeated lines about worship. Read the lines slowly so you can keep the similar phrases in order.'],
      ['An-Nasr', 'Look for the movement from help and victory to praise and seeking forgiveness. Review the final verse separately.'],
      ['Al-Masad', 'The surah names Abu Lahab. Ask your teacher about the background before studying the imagery of the last verses.'],
      ['Al-Ikhlas', 'The surah teaches Allah’s oneness. Read all four verses and talk with your teacher about the meaning of each.'],
      ['Al-Falaq', 'This surah begins by asking Allah for refuge. Notice how the opening is followed by descriptions of harms.'],
      ['An-Nas', 'The surah asks for refuge with the Lord of people. Listen for the repeated address in its opening verses.']
    ]
  },
  ur: {
    title: 'بچوں کے لیے آخری دس مختصر سورتیں: عربی اور مشق | اوپن مکتب',
    description: 'قرآن کی آخری دس سورتیں عربی میں پڑھیں، Quran.com پر تلاوت سنیں اور حفظ و دہرائی کا چارٹ پرنٹ کریں۔',
    heading: 'بچوں کے لیے مختصر سورتیں', intro: 'سورۃ الفیل سے سورۃ الناس تک قرآن کی آخری دس سورتیں پڑھیں۔ پڑھنے، سننے اور دہرانے کے لیے ایک سورت منتخب کریں۔',
    jump: 'سورت منتخب کریں', prayer: 'نماز کا طریقہ سیکھیں', read: 'عربی آیات دیکھیں', listen: 'Quran.com پر تلاوت سنیں', note: 'سیکھنے کی بات',
    tracker: 'حفظ اور دہرائی کا چارٹ', print: 'چارٹ پرنٹ کریں', columns: ['سورت یا آیت','سنی','مدد سے پڑھی','دہرائی'],
    source: 'عربی متن Quran.com کے قرآن فاؤنڈیشن API سے لیا گیا ہے۔ سیکھنے کی وضاحت اساتذہ کے جائزے کے لیے ہے۔',
    surahs: [
      ['الفیل','سورت اصحابِ فیل کے انجام کو یاد دلاتی ہے۔ اللہ کے عمل کی وضاحت پر غور کریں۔'],
      ['قریش','قریش کے سفر، رزق اور عبادت کا تعلق دیکھیں۔ مذکورہ دونوں موسموں کا موازنہ کریں۔'],
      ['الماعون','سورت غفلت اور مدد سے انکار کی طرف توجہ دلاتی ہے۔ عبادت اور دوسروں کی دیکھ بھال کے تعلق پر استاد سے پوچھیں۔'],
      ['الکوثر','اللہ کی عطا اور اس کے جواب میں عبادت سے متعلق تین مختصر آیات پڑھیں۔ ایک وقت میں ایک آیت کی مشق کریں۔'],
      ['الکافرون','عبادت سے متعلق ملتے جلتے جملے دیکھیں۔ انہیں ترتیب سے آہستہ پڑھیں۔'],
      ['النصر','مدد اور فتح کے بعد تعریف اور استغفار پر غور کریں۔ آخری آیت الگ دہرائیں۔'],
      ['المسد','سورت میں ابو لہب کا ذکر ہے۔ آخری آیات کو سمجھنے سے پہلے استاد سے پس منظر پوچھیں۔'],
      ['الاخلاص','سورت اللہ کی وحدانیت سکھاتی ہے۔ چاروں آیات پڑھیں اور ہر آیت کا مطلب استاد سے پوچھیں۔'],
      ['الفلق','سورت اللہ کی پناہ مانگنے سے شروع ہوتی ہے۔ آغاز کے بعد بیان کیے گئے نقصانات پر غور کریں۔'],
      ['الناس','سورت لوگوں کے رب کی پناہ مانگتی ہے۔ ابتدائی آیات کے ملتے جلتے الفاظ سنیں۔']
    ]
  },
  hi: {
    title: 'बच्चों के लिए आख़िरी दस छोटी सूरतें: अरबी और अभ्यास | ओपन मकतब',
    description: 'क़ुरआन की आख़िरी दस सूरतें अरबी में पढ़ें, Quran.com पर तिलावत सुनें और याद करने का चार्ट प्रिंट करें।',
    heading: 'बच्चों के लिए छोटी सूरतें', intro: 'अल-फ़ील से अन-नास तक क़ुरआन की आख़िरी दस सूरतें पढ़ें। पढ़ने, सुनने और दोहराने के लिए एक सूरत चुनें।',
    jump: 'सूरत चुनें', prayer: 'नमाज़ पढ़ना सीखें', read: 'अरबी आयतें देखें', listen: 'Quran.com पर तिलावत सुनें', note: 'सीखने की बात',
    tracker: 'याद करने और दोहराने का चार्ट', print: 'चार्ट प्रिंट करें', columns: ['सूरत या आयत','सुना','मदद से पढ़ा','दोहराया'],
    source: 'अरबी पाठ Quran.com के क़ुरआन फ़ाउंडेशन API से है। सीखने की बातें शिक्षक की समीक्षा के लिए हैं।',
    surahs: [
      ['अल-फ़ील','सूरत हाथी वालों के साथ जो हुआ उसे याद दिलाती है। देखें कि अल्लाह के कामों का वर्णन कैसे किया गया है।'],
      ['क़ुरैश','पढ़ें कि सूरत क़ुरैश की यात्राओं, रोज़ी और इबादत को कैसे जोड़ती है। बताए गए दो मौसमों की तुलना करें।'],
      ['अल-माऊन','सूरत लापरवाही और मदद रोकने की ओर ध्यान दिलाती है। इबादत और दूसरों की मदद के संबंध पर शिक्षक से पूछें।'],
      ['अल-कौसर','अल्लाह की नेमत और उसके जवाब में इबादत के बारे में तीन छोटी आयतें पढ़ें। एक बार में एक आयत का अभ्यास करें।'],
      ['अल-काफ़िरून','इबादत के बारे में मिलती-जुलती पंक्तियाँ देखें। उनका क्रम रखने के लिए धीरे पढ़ें।'],
      ['अन-नस्र','मदद और जीत से तारीफ़ और माफ़ी माँगने तक का क्रम देखें। आख़िरी आयत अलग से दोहराएँ।'],
      ['अल-मसद','सूरत में अबू लहब का ज़िक्र है। आख़िरी आयतों को समझने से पहले शिक्षक से पृष्ठभूमि पूछें।'],
      ['अल-इख़लास','सूरत अल्लाह की एकता सिखाती है। चारों आयतें पढ़ें और शिक्षक से हर आयत का अर्थ पूछें।'],
      ['अल-फ़लक़','इस सूरत की शुरुआत अल्लाह की पनाह माँगने से होती है। शुरुआत के बाद बताए गए नुक़सानों पर ध्यान दें।'],
      ['अन-नास','सूरत लोगों के रब की पनाह माँगती है। शुरुआती आयतों में मिलते-जुलते शब्द सुनें।']
    ]
  }
};

export function shortSurahsPage(language, pathFor, escape) {
  const labels = copy[language];
  const number = new Intl.NumberFormat(language, {useGrouping:false});
  return [labels, `<section class="wrap maktab-intro">
    <header><h1>${escape(labels.heading)}</h1><p class="intro">${escape(labels.intro)}</p>
      <div class="actions"><a class="button" href="${pathFor(language, '/learn/how-to-pray/')}">${escape(labels.prayer)}</a></div>
    </header>
    <nav class="kalima-index" aria-label="${escape(labels.jump)}">
      ${chapters.map(([chapter],i)=>`<a class="jump-link" href="#surah-${chapter}">${number.format(chapter)} · ${escape(labels.surahs[i][0])} <span aria-hidden="true">↓</span></a>`).join('')}
    </nav>
    <div class="kalima-grid">
      ${chapters.map(([chapter, verses],i) => `<article class="class-card kalima-card" id="surah-${chapter}">
        <h2>${escape(labels.surahs[i][0])}</h2>
        <p><strong>${escape(labels.note)}</strong> ${escape(labels.surahs[i][1])}</p>
        <details${i===0?' open':''}><summary>${escape(labels.read)}</summary>
          <ol lang="ar" dir="rtl" class="surah-verses">${verses.map(verse=>`<li>${escape(verse)}</li>`).join('')}</ol>
        </details>
        <a class="text-link" href="https://quran.com/${chapter}">${escape(labels.listen)}</a>
      </article>`).join('')}
    </div>
    <p>${escape(labels.source)}</p>
    <section class="course-exercise printable-practice" aria-labelledby="surah-tracker">
      <h2 id="surah-tracker">${escape(labels.tracker)}</h2>
      <table class="rakah-table surah-tracker" aria-labelledby="surah-tracker">
        <thead><tr>${labels.columns.map(column=>`<th scope="col">${escape(column)}</th>`).join('')}</tr></thead>
        <tbody>${labels.surahs.map(([name])=>`<tr><th scope="row">${escape(name)}</th><td></td><td></td><td></td></tr>`).join('')}</tbody>
      </table>
      <button type="button" class="button print-practice" hidden>${escape(labels.print)}</button>
    </section>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
