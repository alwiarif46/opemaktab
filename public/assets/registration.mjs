const form = document.querySelector('[data-registration]');
const status = form.querySelector('[role="status"]');
const waiting = form.querySelector('[data-waiting]');
const submit = form.querySelector('button[type="submit"]');
let requestId;
form.addEventListener('input', () => { requestId = undefined; });


try {
  const level = new URLSearchParams(location.search).get('level');
  if (['beginner', 'letters', 'words', 'ayah'].includes(level)) form.elements.level.value = level;
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (timeZone) form.elements.timeZone.value = timeZone;
} catch {
  // Both fields remain editable if browser defaults are unavailable.
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;
  waiting.hidden = true;
  status.textContent = form.dataset.sending;
  try {
    const body = new URLSearchParams(new FormData(form));
    requestId ??= globalThis.crypto?.randomUUID?.();
    if (requestId) body.set('requestId', requestId);
    const result = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body
    });
    if (result.status === 201) {
      status.textContent = form.dataset.success;
      waiting.hidden = false;
      form.reset();
      requestId = undefined;
    } else {
      status.textContent = result.status === 400 ? form.dataset.invalid : form.dataset.unavailable;
    }
  } catch {
    status.textContent = form.dataset.unavailable;
  } finally {
    submit.disabled = false;
  }
});
