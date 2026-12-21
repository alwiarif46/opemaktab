const prompts = [
  ['ا', 'beginner'], ['ب', 'beginner'], ['م', 'beginner'],
  ['بَ', 'letters'], ['مِ', 'letters'], ['نُ', 'letters'],
  ['كَتَبَ', 'words'], ['سَمِعَ', 'words'], ['سَلَامٌ', 'words'],
  ['قُلْ هُوَ ٱللَّهُ أَحَدٌ', 'ayah']
];

const copy = {
  en: {
    title: 'Free Quran Reading Level Test for Kids | Open Maktab',
    description: 'Try ten quick Quran reading prompts at home and take the suggested level to the Open Maktab registration form.',
    heading: 'Check your child’s Quran reading level',
    intro: 'Ask your child to read each prompt aloud. Choose whether they read it on their own. The result is a starting point for the placement call. We ask for no name and save no answers.',
    tasks: ['Name the letter.', 'Read the letter with its vowel.', 'Read the whole word.', 'Read the ayah aloud.'],
    yes: 'Read it independently', no: 'Needed help', next: 'Next', results: 'See suggested level',
    step: 'Question {number} of 10', result: 'Suggested starting level',
    levels: ['Start with Arabic letters', 'Practise vowels and joining letters', 'Practise reading Arabic words', 'Practise reading Quran ayahs'],
    join: 'Continue to registration', restart: 'Start again', noScript: 'The placement test needs JavaScript. You can also register and discuss the level during the placement call.',
    source: 'Reading sample: Surah Al-Ikhlas, Quran 112:1.'
  },
  ur: {
    title: 'بچوں کی قرآن خوانی کی سطح کا مفت جائزہ | اوپن مکتب',
    description: 'قرآن پڑھنے کی سطح جانچنے کے لیے گھر پر دس مشقیں کریں اور تجویز کردہ سطح اندراج کے فارم میں لے جائیں۔',
    heading: 'اپنے بچے کی قرآن خوانی کی سطح جانچیں',
    intro: 'بچے سے ہر نمونہ بلند آواز سے پڑھوائیں۔ بتائیں کہ اس نے خود پڑھا یا مدد لی۔ نتیجہ ابتدائی کال کے لیے ایک تجویز ہے۔ ہم نام نہیں مانگتے اور جوابات محفوظ نہیں کرتے۔',
    tasks: ['حرف کا نام بتائیں۔', 'حرف کو حرکت کے ساتھ پڑھیں۔', 'پورا لفظ پڑھیں۔', 'آیت بلند آواز سے پڑھیں۔'],
    yes: 'خود پڑھ لیا', no: 'مدد کی ضرورت تھی', next: 'آگے', results: 'تجویز کردہ سطح دیکھیں',
    step: 'سوال {number} از ۱۰', result: 'تجویز کردہ ابتدائی سطح',
    levels: ['عربی حروف سے آغاز', 'حرکات اور حروف جوڑنے کی مشق', 'عربی الفاظ پڑھنے کی مشق', 'قرآن کی آیات پڑھنے کی مشق'],
    join: 'اندراج کی طرف جائیں', restart: 'دوبارہ شروع کریں', noScript: 'جائزے کے لیے جاوا اسکرپٹ ضروری ہے۔ آپ اندراج کرکے ابتدائی کال میں سطح پر بات بھی کر سکتے ہیں۔',
    source: 'پڑھنے کا نمونہ: سورۃ الاخلاص، قرآن ۱۱۲:۱۔'
  },
  hi: {
    title: 'बच्चों के क़ुरआन पढ़ने के स्तर की मुफ़्त जाँच | ओपन मकतब',
    description: 'घर पर पढ़ने के दस छोटे अभ्यास करें और सुझाए गए स्तर को ओपन मकतब के पंजीकरण फ़ॉर्म में ले जाएँ।',
    heading: 'अपने बच्चे का क़ुरआन पढ़ने का स्तर जाँचें',
    intro: 'बच्चे से हर उदाहरण ज़ोर से पढ़वाएँ। चुनें कि उसने ख़ुद पढ़ा या मदद ली। नतीजा शुरुआती कॉल के लिए एक सुझाव है। हम नाम नहीं पूछते और जवाब सहेजते नहीं हैं।',
    tasks: ['अक्षर का नाम बताइए।', 'अक्षर को उसके स्वर के साथ पढ़िए।', 'पूरा शब्द पढ़िए।', 'आयत ज़ोर से पढ़िए।'],
    yes: 'ख़ुद पढ़ लिया', no: 'मदद चाहिए थी', next: 'आगे', results: 'सुझाया गया स्तर देखें',
    step: 'प्रश्न {number} / 10', result: 'सुझाया गया शुरुआती स्तर',
    levels: ['अरबी अक्षरों से शुरू करें', 'स्वर और अक्षर जोड़ने का अभ्यास करें', 'अरबी शब्द पढ़ने का अभ्यास करें', 'क़ुरआन की आयतें पढ़ने का अभ्यास करें'],
    join: 'पंजीकरण पर जाएँ', restart: 'फिर शुरू करें', noScript: 'जाँच के लिए जावास्क्रिप्ट चाहिए। आप पंजीकरण करके शुरुआती कॉल में स्तर पर बात भी कर सकते हैं।',
    source: 'पढ़ने का उदाहरण: सूरह अल-इख़लास, क़ुरआन 112:1।'
  }
};

export function placementPage(locale, pathFor, escape) {
  const text = copy[locale];
  const groupTitles = { beginner: 0, letters: 1, words: 2, ayah: 3 };
  const join = pathFor(locale, '/join/');
  return [text, `<section class="form-page wrap">
    <h1>${escape(text.heading)}</h1><p>${escape(text.intro)}</p>
    <noscript><p>${escape(text.noScript)} <a href="${join}">${escape(text.join)}</a></p></noscript>
    <form data-placement hidden>
      ${prompts.map(([example, group], index) => `<fieldset class="placement-step" data-step data-group="${group}" hidden disabled>
        <legend tabindex="-1">${escape(text.step.replace('{number}', new Intl.NumberFormat(locale).format(index + 1)))}</legend>
        <p>${escape(text.tasks[groupTitles[group]])}</p>
        <p class="reading-sample" lang="ar" dir="rtl">${example}</p>
        <label class="consent"><input type="radio" name="answer-${index}" value="yes" required> ${escape(text.yes)}</label>
        <label class="consent"><input type="radio" name="answer-${index}" value="no" required> ${escape(text.no)}</label>
      </fieldset>`).join('')}
      <button class="button" type="submit" data-next="${escape(text.next)}" data-results="${escape(text.results)}">${escape(text.next)}</button>
    </form>
    <div class="join-panel" data-result hidden>
      <h2 tabindex="-1">${escape(text.result)}</h2>
      ${Object.entries(groupTitles).map(([group, index]) => `<p data-level="${group}" hidden>${escape(text.levels[index])}</p>`).join('')}
      <a class="button" href="${join}">${escape(text.join)}</a>
      <button class="text-link restart" type="button">${escape(text.restart)}</button>
    </div>
    <p class="form-note">${escape(text.source)}</p>
    <script type="module" src="/assets/placement.mjs"></script>
  </section>`];
}
