const quiz = document.querySelector('.quiz-page');
const form = quiz.querySelector('.quiz-form');
const numbers = new Intl.NumberFormat(document.documentElement.lang);
const check = quiz.querySelector('.quiz-check');
const reset = quiz.querySelector('.quiz-reset');
const print = quiz.querySelector('.quiz-print');
const share = quiz.querySelector('.quiz-share');
const score = quiz.querySelector('.quiz-score');
const shareStatus = quiz.querySelector('.quiz-share-status');
const shareFallback = quiz.querySelector('.quiz-share-link');
const firstQuestion = quiz.querySelector('#quiz-questions');
const questions = [...form.querySelectorAll('fieldset')];
const answers = [...form.querySelectorAll('.quiz-answer')];

function clearScore() {
  score.textContent = '';
}

form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('change', clearScore);
check.addEventListener('click', () => {
  if (!form.reportValidity()) return;

  const correct = questions.filter(question =>
    question.querySelector('input:checked').value === question.dataset.answer);
  score.textContent = form.dataset.score
    .replace('{score}', numbers.format(correct.length))
    .replace('{total}', numbers.format(questions.length));
  answers.forEach(answer => { answer.open = true; });
  reset.hidden = false;
  score.focus();
});

reset.addEventListener('click', () => {
  form.reset();
  answers.forEach(answer => { answer.open = false; });
  clearScore();
  reset.hidden = true;
  firstQuestion.focus();
});

print.addEventListener('click', () => window.print());

share.addEventListener('click', async () => {
  const url = document.querySelector('link[rel="canonical"]').href;
  shareStatus.textContent = '';
  if (navigator.share) {
    try {
      await navigator.share({ title: document.querySelector('h1').textContent, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    shareStatus.textContent = share.dataset.copied;
  } catch {
    const link = shareFallback.querySelector('a');
    link.href = url;
    link.textContent = url;
    shareFallback.hidden = false;
    link.focus();
  }
});

[check, print, share].forEach(button => { button.hidden = false; });
