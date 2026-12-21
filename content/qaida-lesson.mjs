export const qaidaPath = '/learn/noorani-qaida/';
export const lessonPath = (number) => qaidaPath + 'lesson-' + number + '/';

const controls = {
  en: { overview: 'Qaida reading guide', class: 'Explore free Qaida classes', print: 'Print the practice chart', answers: 'Show the answer', more: 'Next lesson', previous: 'Previous lesson' },
  ur: { overview: 'قاعدہ پڑھنے کی رہنمائی', class: 'مفت قاعدہ کلاسیں دیکھیں', print: 'مشق کا چارٹ پرنٹ کریں', answers: 'جواب دیکھیں', more: 'اگلا سبق', previous: 'پچھلا سبق' },
  hi: { overview: 'क़ायदा पढ़ने की मार्गदर्शिका', class: 'मुफ़्त क़ायदा कक्षाएँ देखें', print: 'अभ्यास चार्ट प्रिंट करें', answers: 'जवाब देखें', more: 'अगला पाठ', previous: 'पिछला पाठ' }
};

export function qaidaLessonPage(number, language, lesson, pathFor, escape, next = false) {
  const copy = lesson[language];
  const labels = controls[language];
  return [copy, `<section class="wrap maktab-intro qaida-lesson">
    <header>
      <p><a href="${pathFor(language, qaidaPath)}">${escape(labels.overview)}</a></p>
      <h1>${escape(copy.heading)}</h1><p class="intro">${escape(copy.intro)}</p>
      <div class="actions">
        <a class="button" href="${pathFor(language, '/classes/noorani-qaida/')}">${escape(labels.class)}</a>
        ${number > 1 ? `<a class="text-link" href="${pathFor(language, lessonPath(number-1))}">${escape(labels.previous)}</a>` : ''}
        ${next ? `<a class="text-link" href="${pathFor(language, lessonPath(number+1))}">${escape(labels.more)}</a>` : ''}
      </div>
    </header>
    <section class="course-exercise printable-practice" aria-labelledby="lesson-chart">
      <h2 id="lesson-chart">${escape(copy.chart)}</h2><p>${escape(copy.instruction)}</p>
      <dl class="practice-letters">
        ${copy.examples.map(([letter, label])=>`<div><dt lang="ar" dir="rtl">${escape(letter)}</dt><dd>${escape(label)}</dd></div>`).join('')}
      </dl>
      <div class="worksheet-questions">
        ${copy.questions.map(([question, answer])=>`<div><p>${escape(question)}</p><details><summary>${escape(labels.answers)}</summary><p>${escape(answer)}</p></details><p class="worksheet-space" aria-hidden="true"></p></div>`).join('')}
      </div>
      <button type="button" class="button print-practice" hidden>${escape(labels.print)}</button>
    </section>
    <p>${escape(copy.audio)}</p>
    <div class="course-references"><p><a href="https://www.britannica.com/topic/Arabic-alphabet">${escape(copy.reference)}</a></p></div>
    <script type="module" src="/assets/print-practice.mjs"></script>
  </section>`];
}
