const copies = {
  en: {
    index: 'All quizzes', start: 'Start the quiz', instructions: 'Choose one answer per question. Check your score to open the explanations, or read an explanation when you need help.',
    check: 'Check my score', reset: 'Try again', print: 'Print quiz and answers', share: 'Share quiz',
    shareLink: 'Link to this quiz', copied: 'Quiz link copied.', score: 'Score: {score} of {total}', correct: 'Correct answer',
    key: 'Answer key', explanations: 'Answer explanation', source: 'Read the source', review: 'Content is pending teacher review.'
  },
  ur: {
    index: 'تمام کوئز', start: 'کوئز شروع کریں', instructions: 'ہر سوال کا ایک جواب منتخب کریں۔ نتیجہ دیکھنے پر وضاحتیں کھل جائیں گی۔ جب مدد چاہیے، آپ وضاحت پڑھ سکتے ہیں۔',
    check: 'نتیجہ دیکھیں', reset: 'دوبارہ کوشش کریں', print: 'کوئز اور جوابات پرنٹ کریں', share: 'کوئز شیئر کریں',
    shareLink: 'اس کوئز کا لنک', copied: 'کوئز کا لنک کاپی ہو گیا۔', score: 'نتیجہ: {total} میں سے {score}', correct: 'درست جواب',
    key: 'جوابات', explanations: 'جواب کی وضاحت', source: 'حوالہ پڑھیں', review: 'مواد ابھی اساتذہ کے جائزے کے لیے زیرِ انتظار ہے۔'
  },
  hi: {
    index: 'सभी क्विज़', start: 'क्विज़ शुरू करें', instructions: 'हर सवाल के लिए एक जवाब चुनें। परिणाम देखने पर सारी व्याख्याएँ खुलेंगी। मदद चाहिए तो किसी सवाल की व्याख्या पहले भी पढ़ सकते हैं।',
    check: 'परिणाम देखें', reset: 'फिर कोशिश करें', print: 'क्विज़ और उत्तर प्रिंट करें', share: 'क्विज़ साझा करें',
    shareLink: 'इस क्विज़ का लिंक', copied: 'क्विज़ का लिंक कॉपी हो गया।', score: 'परिणाम: {total} में से {score}', correct: 'सही जवाब',
    key: 'उत्तर सूची', explanations: 'जवाब की व्याख्या', source: 'संदर्भ पढ़ें', review: 'सामग्री की शिक्षक समीक्षा बाकी है।'
  }
};

export function quizPath(topic) {
  return `/quizzes/${topic.slug}/`;
}

export function quizPage(topic, language, pathFor, escape) {
  const copy = copies[language];
  const text = topic.copy[language];
  const questions = topic.questions[language];
  const total = questions.length;
  if (total !== 15 || topic.answers.length !== total || topic.sources.length !== total) {
    throw new Error(`Expected 15 questions, answers and sources for ${topic.slug} (${language})`);
  }

  const formatText = (value) => escape(value).replace(/\[\[([\u0600-\u06FF]+)\]\]/g, '<bdi lang="ar" dir="rtl">$1</bdi>');
  const answerText = (options, answer, explanation, source, index) => `<p><strong>${escape(copy.correct)}</strong> · ${formatText(options[answer])}</p>
    <p>${formatText(explanation)}</p>
    <a class="text-link" href="${escape(source.startsWith('/') ? pathFor(language, source) : source)}">${escape(copy.source)} · <bdi>${escape(topic.sourceLabels?.(index, language) ?? source.split('/').at(-1))}</bdi></a>`;

  return [text, `<article class="wrap maktab-intro quiz-page">
    <header>
      <a class="text-link" href="${pathFor(language, '/quizzes/')}">${escape(copy.index)}</a>
      <h1>${escape(text.heading)}</h1><p class="intro">${escape(text.intro)}</p>
      <div class="actions">
        <a class="button" href="#quiz-questions">${escape(copy.start)}</a>
        <a class="text-link" href="${pathFor(language, topic.lessonPath)}">${escape(text.lesson)}</a>
        <button class="text-link quiz-print" type="button" hidden>${escape(copy.print)}</button>
        <button class="text-link quiz-share" type="button" data-copied="${escape(copy.copied)}" hidden>${escape(copy.share)}</button>
      </div>
      <p class="quiz-share-status" role="status"></p>
      <p class="quiz-share-link" hidden><a class="text-link" aria-label="${escape(copy.shareLink)}" dir="ltr" href="${pathFor(language, quizPath(topic))}">${escape(copy.shareLink)}</a></p>
    </header>
    <p id="quiz-questions" class="quiz-instructions" tabindex="-1">${escape(copy.instructions)}</p>
    <form class="quiz-form" data-score="${escape(copy.score)}">
      <ol class="quiz-questions" role="list">
        ${questions.map(([question, first, second, third, explanation], index) => {
          const options = [first, second, third];
          const answer = topic.answers[index];
          const source = topic.sources[index];
          if (options.some(option => !option) || !explanation || !options[answer] || !source) {
            throw new Error(`Invalid question ${index + 1} for ${topic.slug} (${language})`);
          }

          return `<li class="class-card quiz-question">
            <fieldset data-answer="${answer}">
              <legend><span aria-hidden="true">${new Intl.NumberFormat(language).format(index + 1)}.</span> ${formatText(question)}</legend>
              ${options.map((option, position) => `<label class="quiz-option">
                <input type="radio" name="q${index + 1}" value="${position}" ${position === 0 ? 'required' : ''}>
                <span>${formatText(option)}</span>
              </label>`).join('')}
            </fieldset>
            <details class="quiz-answer">
              <summary>${escape(copy.explanations)}</summary>
              ${answerText(options, answer, explanation, source, index)}
            </details>
          </li>`;
        }).join('')}
      </ol>
      <div class="actions">
        <button class="button quiz-check" type="button" hidden>${escape(copy.check)}</button>
        <button class="text-link quiz-reset" type="button" hidden>${escape(copy.reset)}</button>
      </div>
      <p class="quiz-score" role="status" tabindex="-1"></p>
    </form>
    <section class="quiz-answer-key">
      <h2>${escape(copy.key)}</h2>
      <ol>${questions.map(([, first, second, third, explanation], index) =>
        `<li>${answerText([first, second, third], topic.answers[index], explanation, topic.sources[index], index)}</li>`).join('')}</ol>
    </section>
    <p>${escape(copy.review)}</p>
    <script type="module" src="/assets/quiz.mjs"></script>
  </article>`];
}
