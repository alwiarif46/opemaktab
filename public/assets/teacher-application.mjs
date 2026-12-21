import { bindApplication } from './form-submission.mjs';

const form = document.querySelector('[data-teacher-application]');
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
if (timeZone) form.elements.timeZone.value = timeZone;
bindApplication(form);
