for (const button of document.querySelectorAll('[data-kalima-print]')) {
  button.hidden = false;
  button.addEventListener('click', () => {
    document.body.dataset.kalimaLayout = button.dataset.kalimaPrint;
    window.print();
  });
}
window.addEventListener('afterprint', () => { delete document.body.dataset.kalimaLayout; });
