const form = document.querySelector('[data-placement]');
const steps = [...form.querySelectorAll('[data-step]')];
const result = document.querySelector('[data-result]');
const button = form.querySelector('button');
const join = result.querySelector('a');
const joinPath = join.getAttribute('href');
const levels = ['beginner', 'letters', 'words', 'ayah'];
let current = 0;

function showStep(index) {
  for (const [position, step] of steps.entries()) {
    step.hidden = step.disabled = position !== index;
  }
  button.textContent = index === steps.length - 1 ? button.dataset.results : button.dataset.next;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  current += 1;
  if (current < steps.length) {
    showStep(current);
    steps[current].querySelector('legend').focus();
    return;
  }
  let level = levels[0];
  for (const group of levels) {
    const prompts = steps.filter((step) => step.dataset.group === group);
    if (prompts.some((step) => step.querySelector(':checked')?.value !== 'yes')) break;
    level = group;
  }
  for (const paragraph of result.querySelectorAll('[data-level]')) {
    paragraph.hidden = paragraph.dataset.level !== level;
  }
  join.href = joinPath + '?level=' + encodeURIComponent(level);
  form.hidden = true;
  result.hidden = false;
  result.querySelector('h2').focus();
});

result.querySelector('button').addEventListener('click', () => {
  form.reset();
  result.hidden = true;
  form.hidden = false;
  current = 0;
  showStep(current);
  steps[current].querySelector('legend').focus();
});

form.reset();
showStep(current);
form.hidden = false;
