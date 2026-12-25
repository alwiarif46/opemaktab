import assert from 'node:assert/strict';
import { test } from 'node:test';
import { structuredData } from '../scripts/search.mjs';

const origin = 'https://openmaktab.com';
const graph = (path) => JSON.parse(structuredData(path, origin + path, [['Home', origin + '/']], 'Title', 'en', 'Description'))['@graph'];
const types = (path) => graph(path).map((item) => item['@type']);

test('names lessons, quizzes and classes in the page data', () => {
  assert.deepEqual(types('/learn/wudu-steps/'), ['WebPage', 'LearningResource', 'BreadcrumbList']);
  assert.deepEqual(types('/quizzes/wudu/'), ['WebPage', 'Quiz', 'BreadcrumbList']);
  assert.deepEqual(types('/classes/quran/'), ['WebPage', 'Course', 'BreadcrumbList']);
  for (const path of ['/learn/', '/classes/', '/about/']) assert.deepEqual(types(path), ['WebPage', 'BreadcrumbList']);
});

test('describes the organisation on the home page', () => {
  assert.deepEqual(types('/'), ['EducationalOrganization', 'WebSite']);
});
