// Pipe the print document to an HTML file, then print it to A4 with browser headers and footers disabled.
// Use Chromium with Noto Naskh Arabic and Noto Sans Devanagari installed for matching typography.
import { worksheetPrintDocument, worksheets } from '../content/worksheets.mjs';

const language = process.argv[2];
if (!Object.hasOwn(worksheets, language)) {
  console.error('Usage: node scripts/worksheet-print.mjs <en|ur|hi>');
  process.exit(1);
}

const escape = (text) => text.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const pathFor = (locale, path) => locale === 'en' ? path : `/${locale}${path}`;

process.stdout.write(worksheetPrintDocument(language, pathFor, escape));
