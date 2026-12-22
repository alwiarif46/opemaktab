export function bindApplication(form) {
  const status = form.querySelector('[role="status"]');
  const waiting = form.querySelector('[data-waiting]');
  const submit = form.querySelector('button[type="submit"]');
  let requestId;

  // Tell visitors before they start typing if applications are closed.
  fetch(form.action, { headers: { Accept: 'application/json' } })
    .then((response) => response.ok ? response.json() : null)
    .then((result) => {
      if (result?.open !== false) return;
      for (const control of form.elements) control.disabled = true;
      status.textContent = form.dataset.closed;
      form.prepend(status);
    })
    .catch(() => {}); // The form still reports its own errors when submitted.

  form.addEventListener('input', () => { requestId = undefined; });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;
    if (waiting) waiting.hidden = true;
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
        if (waiting) waiting.hidden = false;
        form.reset();
        requestId = undefined;
      } else {
        status.textContent = [400, 413].includes(result.status) ? form.dataset.invalid : form.dataset.unavailable;
      }
    } catch {
      status.textContent = form.dataset.unconfirmed || form.dataset.unavailable;
    } finally {
      submit.disabled = false;
    }
  });
}
