import { writeFile } from 'node:fs/promises';

const origin = 'https://openmaktab.com';
const shareImage = '/assets/share.jpg';

// Link previews for WhatsApp, Facebook, X and other apps.
export function shareTags(canonical, title, description, escape) {
  return [
    ['og:type', 'website'], ['og:site_name', 'Open Maktab'], ['og:url', canonical],
    ['og:title', title], ['og:description', description], ['og:image', origin + shareImage],
    ['og:image:width', '1200'], ['og:image:height', '630']
  ].map(([property, content]) => `<meta property="${property}" content="${escape(content)}">`)
    .concat('<meta name="twitter:card" content="summary_large_image">').join('\n  ');
}

export function structuredData(path, canonical, title) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': origin + '/#organization',
    name: 'Open Maktab',
    url: origin + '/',
    email: 'info@openmaktab.com',
    image: origin + shareImage,
    description: 'Free live online Quran and Islamic studies classes for children ages 4 to 16.'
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
