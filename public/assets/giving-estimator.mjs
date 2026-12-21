const estimator = document.querySelector('[data-giving]');
const custom = estimator.querySelector('[name="custom"]');
const result = estimator.querySelector('[role="status"]');
const locale = document.documentElement.lang;
const money = new Intl.NumberFormat(locale, {style:'currency', currency:'USD'});
const number = new Intl.NumberFormat(locale, {maximumFractionDigits:2});

function update() {
  const value = custom.value === '' ? Number(estimator.querySelector('[name="gift"]:checked').value) : custom.valueAsNumber;
  if (!Number.isFinite(value) || value < 1 || !custom.validity.valid) {
    result.textContent = '';
    return;
  }
  const quantity = value / 15;
  const replacements = {
    amount: money.format(value),
    frequency: estimator.querySelector('[name="frequency"]:checked').value,
    quantity: number.format(quantity),
    unit: quantity === 1 ? estimator.dataset.single : estimator.dataset.plural
  };
  result.textContent = estimator.dataset.result.replace(/\{(amount|frequency|quantity|unit)\}/g, (_, token) => replacements[token]);
}

estimator.addEventListener('input', (event) => {
  if (event.target.name === 'gift') custom.value = '';
  update();
});
estimator.hidden = false;
update();
