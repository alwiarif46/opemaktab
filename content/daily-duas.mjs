import entries from './daily-dua-text.json' with { type: 'json' };
import { dailyDuaMeanings } from './daily-dua-meanings.mjs';

const groups = [[0,3],[3,6],[6,11],[11,13],[13,16],[16,25]];
const copy = {
  en: {
    title: '25 Daily Duas for Kids with Meanings | Open Maktab',
    description: 'Learn 25 daily duas with Arabic, simple meanings, Quran and hadith references, printable cards and a ten-week family plan.',
    heading: '25 daily duas for kids', intro: 'Find Arabic duas for everyday moments and Quran prayers for learning, family and reflection. The cards include a learning meaning and source.',
    classes: 'Explore Islamic studies', nav: 'Choose a moment', print: 'Print the dua cards',
    cards: 'Daily dua cards', eating: 'Read the mealtime guide', sleeping: 'Read the sleep and waking guide', studying: 'Read the studying and exams guide', meaning: 'Learning meaning', source: 'Source', quran: 'Quran',
    sections: ['Morning and bedtime','Meals','Home and mosque','Weather and travel','Learning and family','Quran prayers for reflection'],
    review: 'Arabic excerpts follow the linked sources. The learning meanings remain for teacher review.',
    tracker: 'Practice record', columns: ['Dua and moment','Listened','Read with help','Revisited']
  },
  ur: {
    title: 'بچوں کے لیے ۲۵ روزمرہ دعائیں معنی کے ساتھ | اوپن مکتب',
    description: 'عربی متن، آسان معنی، قرآن و حدیث کے حوالے، پرنٹ کارڈ اور دس ہفتوں کے منصوبے کے ساتھ ۲۵ دعائیں سیکھیں۔',
    heading: 'بچوں کے لیے ۲۵ روزمرہ دعائیں', intro: 'روزمرہ مواقع کے لیے عربی دعائیں اور علم، خاندان اور سوچ بچار کے لیے قرآنی دعائیں پڑھیں۔ ہر کارڈ میں آسان معنی اور حوالہ ہے۔',
    classes: 'اسلامیات کی کلاسیں دیکھیں', nav: 'موقع منتخب کریں', print: 'دعاؤں کے کارڈ پرنٹ کریں',
    cards: 'روزمرہ دعاؤں کے کارڈ', eating: 'کھانے کی دعاؤں کی رہنمائی پڑھیں', sleeping: 'سونے اور جاگنے کی رہنمائی پڑھیں', studying: 'پڑھائی اور امتحان کی دعا پڑھیں', meaning: 'سمجھنے کے لیے معنی', source: 'حوالہ', quran: 'قرآن',
    sections: ['صبح اور سونے کا وقت','کھانا','گھر اور مسجد','موسم اور سفر','علم اور خاندان','غور و فکر کے لیے قرآنی دعائیں'],
    review: 'عربی اقتباسات منسلک ذرائع کے مطابق ہیں۔ آسان معنی اساتذہ کے جائزے کے لیے ہیں۔',
    tracker: 'مشق کا ریکارڈ', columns: ['دعا اور موقع','سنی','مدد سے پڑھی','دہرائی']
  },
  hi: {
    title: 'बच्चों के लिए 25 रोज़मर्रा की दुआएँ अर्थ के साथ | ओपन मकतब',
    description: 'अरबी पाठ, आसान अर्थ, क़ुरआन और हदीस के संदर्भ, प्रिंट कार्ड और दस हफ़्ते की योजना के साथ 25 दुआएँ सीखें।',
    heading: 'बच्चों के लिए 25 रोज़मर्रा की दुआएँ', intro: 'रोज़ के मौकों के लिए अरबी दुआएँ और सीखने, परिवार और सोच-विचार के लिए क़ुरआन की दुआएँ पढ़ें। हर कार्ड में आसान अर्थ और संदर्भ है।',
    classes: 'इस्लामी तालीम की कक्षाएँ देखें', nav: 'मौका चुनें', print: 'दुआ कार्ड प्रिंट करें',
    cards: 'रोज़मर्रा की दुआओं के कार्ड', eating: 'खाने की दुआओं की मार्गदर्शिका पढ़ें', sleeping: 'सोने और जागने की मार्गदर्शिका पढ़ें', studying: 'पढ़ाई और परीक्षा की दुआ पढ़ें', meaning: 'समझने के लिए अर्थ', source: 'संदर्भ', quran: 'क़ुरआन',
    sections: ['सुबह और सोने का समय','खाना','घर और मस्जिद','मौसम और सफ़र','पढ़ाई और परिवार','सोच-विचार के लिए क़ुरआन की दुआएँ'],
    review: 'अरबी अंश दिए गए स्रोतों के अनुसार हैं। आसान अर्थ शिक्षक की समीक्षा के लिए हैं।',
    tracker: 'अभ्यास का रिकॉर्ड', columns: ['दुआ और मौका','सुना','मदद से पढ़ा','दोहराया']
  }
};

export function dailyDuasPage(language, pathFor, escape) {
  const labels = copy[language];
  const meanings = dailyDuaMeanings[language];
  return [labels, `<section class="wrap maktab-intro dua-library">
    <header><h1>${escape(labels.heading)}</h1><p class="intro">${escape(labels.intro)}</p>
      <div class="actions"><a class="button" href="${pathFor(language,'/classes/islamic-studies/')}">${escape(labels.classes)}</a></div>
    </header>
    <p class="kalima-review">${escape(labels.review)}</p>
    <nav class="kalima-index" aria-label="${escape(labels.nav)}">
      ${labels.sections.map((name,i)=>`<a class="jump-link" href="#dua-group-${i+1}">${escape(name)} <span aria-hidden="true">↓</span></a>`).join('')}
    </nav>
    <div class="printable-practice dua-print">
      <h2>${escape(labels.cards)}</h2>
      <button type="button" class="button print-practice" hidden>${escape(labels.print)}</button>
      ${groups.map(([start,end], group)=>`<section class="dua-group" id="dua-group-${group+1}">
        <h3>${escape(labels.sections[group])}</h3>
        ${group < 2 ? `<a class="text-link" href="${pathFor(language, '/learn/duas/' + (group === 0 ? 'sleeping/' : 'eating/'))}">${escape(group === 0 ? labels.sleeping : labels.eating)}</a>` : ''}
        ${start === 13 ? `<a class="text-link" href="${pathFor(language, '/learn/duas/studying/')}">${escape(labels.studying)}</a>` : ''}
        <div class="kalima-grid">
          ${entries.slice(start,end).map(([arabic,url,ref],i)=>{
            const [title,meaning] = meanings[start+i];
            return `<article class="class-card kalima-card dua-card" id="dua-${start+i+1}">
              <h4>${escape(title)}</h4>
              <p class="kalima-arabic" lang="ar" dir="rtl">${escape(arabic)}</p>
              <p class="kalima-meaning"><strong>${escape(labels.meaning)}</strong> ${escape(meaning)}</p>
              <a href="${url}" class="dua-source">${escape(labels.source)} · <bdi>${escape(url.startsWith('https://quran.com/') ? labels.quran + ' ' + ref : ref)}</bdi></a>
            </article>`;
          }).join('')}
        </div>
      </section>`).join('')}
      <section aria-labelledby="dua-tracker">
        <h3 id="dua-tracker">${escape(labels.tracker)}</h3>
        <table class="rakah-table surah-tracker" aria-labelledby="dua-tracker">
          <thead><tr>${labels.columns.map(column=>`<th scope="col">${escape(column)}</th>`).join('')}</tr></thead>
          <tbody>${Array.from({length:5},()=>'<tr><td></td><td></td><td></td><td></td></tr>').join('')}</tbody>
        </table>
      </section>
    </div>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
