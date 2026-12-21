const finder = document.querySelector('[data-finder]');
const form = finder.querySelector('form');
const result = finder.querySelector('[role="status"]');
const age = finder.querySelector('[data-finder-age]');
const qaida = finder.querySelector('[data-finder-qaida]');
const quran = finder.querySelector('[data-finder-quran]');
const start = finder.querySelector('[data-finder-start]');
const waiting = finder.querySelector('[data-finder-waiting]');

finder.hidden = false;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const beginner = form.elements.level.value === 'letters';
  const launchLanguage = ['en', 'ur'].includes(form.elements.language.value);
  age.textContent = form.elements.age.selectedOptions[0].textContent;
  qaida.hidden = !beginner;
  quran.hidden = beginner;
  start.hidden = !launchLanguage;
  waiting.hidden = launchLanguage;
  result.hidden = false;
});
