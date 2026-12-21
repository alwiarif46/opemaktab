import { writeFile } from 'node:fs/promises';

const origin = 'https://openmaktab.com';

export function structuredData(path, canonical, title) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': origin + '/#organization',
    name: 'Open Maktab',
    url: origin + '/',
    email: 'info@openmaktab.com'
  };
  const metadata = path === '/' ? organization : {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Open Maktab', item: canonical.slice(0, -path.length) + '/' },
      { '@type': 'ListItem', position: 2, name: title, item: canonical }
    ]
  };
  return JSON.stringify(metadata).replace(/</g, '\\u003c');
}

export async function writeSearchFiles(output, urls) {
  const entries = urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n');
  await Promise.all([
    writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`),
    writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
  ]);
}
