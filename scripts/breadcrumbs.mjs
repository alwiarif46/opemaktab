const homeNames = { en: 'Home', ur: 'مرکزی صفحہ', hi: 'मुख्य पेज' };

// Names come from labels already on the site, otherwise from the page heading up to any colon.
export function breadcrumbNames(pages, labels, language) {
  return new Map(pages.map(([path, { heading }]) => {
    const name = path === '/' ? homeNames[language] : labels[path] ?? heading?.split(':')[0];
    if (!name) throw new Error(`No breadcrumb name for ${language} ${path}`);
    return [path, name];
  }));
}

// Lists the homepage, each parent page that exists and the page itself.
export function breadcrumbTrail(path, names, urlFor) {
  const parts = path.split('/').filter(Boolean);
  return ['/', ...parts.map((_, index) => `/${parts.slice(0, index + 1).join('/')}/`)]
    .filter((route) => names.has(route))
    .map((route) => [names.get(route), urlFor(route)]);
}
