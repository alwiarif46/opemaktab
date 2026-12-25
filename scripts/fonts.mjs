const stylesheet = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400..700&family=Noto+Naskh+Arabic:wght@400..700&family=Noto+Sans+Devanagari:wght@400..700&family=Playfair+Display:ital,wght@0,500..600;1,500&display=swap';

// Linked from the page, not imported by site.css, so the browser fetches both files at once.
export const fontTags = `<link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${stylesheet.replaceAll('&', '&amp;')}">`;
