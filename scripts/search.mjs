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

const organizationId = origin + '/#organization';
const publisher = { '@type': 'EducationalOrganization', '@id': organizationId, name: 'Open Maktab', url: origin + '/' };

// The home pages describe the organisation in full. Every other page points to it by the same @id.
const organization = {
  ...publisher,
  alternateName: ['اوپن مکتب', 'ओपन मकतब'],
  email: 'info@openmaktab.com',
  logo: origin + '/icon-512.png',
  image: origin + shareImage,
  sameAs: ['https://www.facebook.com/openmaktab.official'],
  description: 'Free live online Quran and Islamic studies classes for children ages 4 to 16. Classes are scheduled to start on 15 January 2027.'
};

// Google reads the site name from WebSite data on the root home page only.
const website = {
  '@type': 'WebSite',
  name: 'Open Maktab',
  alternateName: ['openmaktab.com'],
  url: origin + '/',
  publisher: { '@id': organizationId }
};

// Lessons, quizzes and classes are named as such, so search and AI tools can tell them from other pages.
function learningData(path, canonical, title, description, language) {
  const [section, item] = path.split('/').filter(Boolean);
  const type = item && { learn: 'LearningResource', quizzes: 'Quiz', classes: 'Course' }[section];
  if (!type) return [];
  return [{
    '@type': type, '@id': canonical + '#learning', url: canonical, name: title, description, inLanguage: language,
    isAccessibleForFree: true,
    ...(type === 'Course' ? { provider: publisher } : { publisher, learningResourceType: type === 'Quiz' ? 'Quiz' : 'Lesson' })
  }];
}

export function structuredData(path, canonical, trail, title, language, description) {
  const graph = path !== '/' ? [
    { '@type': 'WebPage', '@id': canonical, url: canonical, name: title, description, inLanguage: language, publisher },
    ...learningData(path, canonical, title, description, language),
    {
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([name, item], index) => ({ '@type': 'ListItem', position: index + 1, name, item }))
    }
  ] : canonical === origin + '/' ? [organization, website] : [organization];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

// A plain list of the English pages, made from the titles and descriptions already on them.
export function llmsText(home, pages) {
  const lines = pages.map(({ url, title, description }) => `- [${title}](${url}): ${description}`);
  return `# Open Maktab\n\n> ${home.description}\n\n${home.launch}\n\n## Pages\n\n${lines.join('\n')}\n`;
}

export async function writeSearchFiles(output, urls, llms) {
  const entries = urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n');
  await Promise.all([
    writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`),
    writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`),
    writeFile(new URL('llms.txt', output), llms)
  ]);
}
