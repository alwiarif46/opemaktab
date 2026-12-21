import { bindApplication } from './form-submission.mjs';

const form = document.querySelector('[data-registration]');
try {
  const level = new URLSearchParams(location.search).get('level');
  if (['beginner', 'letters', 'words', 'ayah'].includes(level)) form.elements.level.value = level;
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (timeZone) form.elements.timeZone.value = timeZone;
} catch {
  // Both fields remain editable if browser defaults are unavailable.
}
bindApplication(form);
