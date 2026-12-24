import examples from './sadaqah-examples.json' with { type: 'json' };

const references = ['https://sunnah.com/muslim:1631','https://sunnah.com/bukhari:2737','https://sunnah.com/bukhari:1388','https://quran.com/at-tawbah/60'];
const copy = {
  en: {
    title: 'Sadaqah Jariyah: Meaning, 15 Examples and How to Give | Open Maktab',
    description: 'Learn what sadaqah jariyah means, read the hadith, compare it with sadaqah and zakat, and explore 15 ways to support lasting benefit.',
    heading: 'Sadaqah jariyah: charity that keeps helping',
    intro: 'Sadaqah jariyah is charity that continues to benefit people after it is given. See what the hadith says, compare giving options and explore 15 examples.',
    compare: 'Compare three kinds of giving', types: [['Sadaqah','Voluntary charity that can meet an immediate or continuing need.'],['Sadaqah jariyah','Charity with a benefit that continues over time.'],['Zakat','Required giving from eligible Muslims, subject to specific rules and designated recipients.']],
    examples: '15 examples of continuing benefit', sponsor: 'Explore class sponsorship', reports: 'See where donations go',
    source: 'References', sources: ['Sahih Muslim 1631, continuing charity and beneficial knowledge', 'Sahih al-Bukhari 2737, advice concerning Umar’s land', 'Sahih al-Bukhari 1388, charity on behalf of a parent', 'Quran 9:60, zakat recipients'],
    review: 'The learning notes remain for teacher review. Online giving is currently closed.'
  },
  ur: {
    title: 'صدقہ جاریہ: معنی، ۱۵ مثالیں اور مدد کیسے کریں | اوپن مکتب',
    description: 'صدقہ جاریہ کے معنی، حدیث، عام صدقے اور زکوٰۃ سے فرق اور دیرپا فائدے کی پندرہ مثالیں دیکھیں۔',
    heading: 'صدقہ جاریہ: ایسا صدقہ جس کا فائدہ جاری رہے',
    intro: 'صدقہ جاریہ وہ صدقہ ہے جس کا فائدہ دینے کے بعد بھی جاری رہتا ہے۔ حدیث، مختلف اقسام اور پندرہ مثالیں پڑھیں۔',
    compare: 'مدد کی تین صورتوں کا موازنہ', types: [['صدقہ','نفلی خیرات جو فوری یا جاری ضرورت پوری کر سکتی ہے۔'],['صدقہ جاریہ','ایسی خیرات جس کا فائدہ وقت کے ساتھ جاری رہے۔'],['زکوٰۃ','اہل مسلمانوں کا فرض مال، مخصوص احکام اور مستحقین کے ساتھ۔']],
    examples: 'جاری فائدے کی ۱۵ مثالیں', sponsor: 'کلاس کی کفالت دیکھیں', reports: 'عطیات کے خرچ کی معلومات دیکھیں',
    source: 'حوالے', sources: ['صحیح مسلم ۱۶۳۱، صدقہ جاریہ اور نفع بخش علم','صحیح بخاری ۲۷۳۷، عمر کی زمین کے بارے میں ہدایت','صحیح بخاری ۱۳۸۸، والدہ کی طرف سے صدقہ','قرآن ۹:۶۰، زکوٰۃ کے مستحقین'],
    review: 'تعلیمی وضاحت اساتذہ کے جائزے کے لیے ہے۔ آن لائن عطیات ابھی شروع نہیں ہوئے۔'
  },
  hi: {
    title: 'सदक़ा जारिया: अर्थ, 15 उदाहरण और मदद | ओपन मकतब',
    description: 'सदक़ा जारिया का अर्थ, हदीस, सदक़ा और ज़कात से अंतर और लंबे समय तक मदद के 15 उदाहरण पढ़ें।',
    heading: 'सदक़ा जारिया: ऐसी मदद जिसका फ़ायदा जारी रहे',
    intro: 'सदक़ा जारिया वह दान है जिसका फ़ायदा देने के बाद भी जारी रहता है। हदीस, दान के अलग तरीक़े और 15 उदाहरण पढ़ें।',
    compare: 'देने के तीन तरीक़ों की तुलना', types: [['सदक़ा','अपनी इच्छा से दिया गया दान जो तत्काल या लंबे समय की ज़रूरत पूरी कर सकता है।'],['सदक़ा जारिया','ऐसा दान जिसका फ़ायदा लंबे समय तक जारी रहता है।'],['ज़कात','योग्य मुसलमानों के लिए तय नियमों और पात्र लोगों के अनुसार ज़रूरी दान।']],
    examples: 'लंबे समय तक फ़ायदे के 15 उदाहरण', sponsor: 'कक्षा के ख़र्च में सहयोग देखें', reports: 'देखें दान कहाँ जाता है',
    source: 'संदर्भ', sources: ['सहीह मुस्लिम 1631, जारी दान और लाभदायक ज्ञान','सहीह अल-बुख़ारी 2737, उमर की ज़मीन के बारे में सलाह','सहीह अल-बुख़ारी 1388, माता की ओर से दान','क़ुरआन 9:60, ज़कात पाने के पात्र लोग'],
    review: 'सीखने की बातें शिक्षक की समीक्षा के लिए हैं। ऑनलाइन दान अभी शुरू नहीं हुआ है।'
  }
};

export function sadaqahJariyahPage(language, pathFor, escape) {
  const labels = copy[language];
  return [labels, `<section class="wrap maktab-intro">
    <header><h1>${escape(labels.heading)}</h1><p class="intro">${escape(labels.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language,'/donate/sponsor-a-class/')}">${escape(labels.sponsor)}</a>
        <a class="text-link" href="${pathFor(language,'/donate/where-it-goes/')}">${escape(labels.reports)}</a>
      </div>
    </header>
    <section class="class-tracks">
      <h2>${escape(labels.compare)}</h2>
      <div class="timetable-steps">${labels.types.map(([title,meaning])=>`<article class="class-card"><h3>${escape(title)}</h3><p>${escape(meaning)}</p></article>`).join('')}</div>
    </section>
    <section class="class-tracks">
      <h2>${escape(labels.examples)}</h2>
      <div class="class-grid">${examples[language].map(([entry])=>entry.split('\n')).map(([title,meaning])=>`<article class="class-card sadaqah-example"><h3>${escape(title)}</h3><p>${escape(meaning)}</p></article>`).join('')}</div>
    </section>
    <p>${escape(labels.review)}</p>
    <section class="course-references"><h2>${escape(labels.source)}</h2><ul>
      ${references.map((url,i)=>`<li><a href="${url}">${escape(labels.sources[i])}</a></li>`).join('')}
    </ul></section>
  </section>`];
}
