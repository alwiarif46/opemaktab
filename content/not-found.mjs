const messages = [
  ['en', 'ltr', 'Page not found', 'The address may be mistyped, or the page may have moved.', 'Go to the homepage'],
  ['ur', 'rtl', 'صفحہ نہیں ملا', 'ممکن ہے پتا غلط لکھا گیا ہو یا صفحہ منتقل ہو گیا ہو۔', 'مرکزی صفحے پر جائیں'],
  ['hi', 'ltr', 'पेज नहीं मिला', 'हो सकता है पता गलत लिखा गया हो या पेज हटा दिया गया हो।', 'मुख्य पेज पर जाएँ']
];

export function notFoundPage(pathFor, escape) {
  return `<div class="form-page wrap">${messages.map(([language, direction, title, text, home], index) => {
    const tag = index === 0 ? 'h1' : 'h2';
    return `<section lang="${language}" dir="${direction}" class="reading-section">
      <${tag}>${escape(title)}</${tag}><p>${escape(text)}</p>
      <p><a href="${pathFor(language)}">${escape(home)}</a></p>
    </section>`;
  }).join('')}</div>`;
}
