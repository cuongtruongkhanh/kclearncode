import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const html = readFileSync('dist/phong-van-qa-qc/index.html', 'utf8');
const dom = new JSDOM(html, { url: 'https://example.test/phong-van-qa-qc/', runScripts: 'outside-only', pretendToBeVisual: true });
const { window } = dom;
const { document } = window;
window.HTMLElement.prototype.scrollIntoView = function () {};
const groups = [...document.querySelectorAll('.question-group')];
const questions = [...document.querySelectorAll('.question')];
assert.equal(groups.length, 17);
assert.equal(questions.length, 129);
assert.deepEqual(questions.map(q => q.id), Array.from({ length: 129 }, (_, i) => `cau-${i + 1}`));
assert.equal(new Set(questions.map(q => q.querySelector('h3').textContent.replace(/^\d+\.\s*/, '').trim())).size, questions.length, 'No duplicate question titles');
assert.equal(document.querySelectorAll('.related-questions').length, 7);
for (const link of document.querySelectorAll('.related-questions a')) {
  assert.ok(document.querySelector(link.hash), `Related question exists: ${link.hash}`);
  assert.ok(link.textContent.includes(document.querySelector(`${link.hash} h3`).textContent.replace(/^\d+\.\s*/, '').trim()));
}
assert.ok(document.title.includes('129'));
assert.ok(document.querySelector('.intro').textContent.includes('17'));
assert.ok(questions.every(q => {
  const paragraphs = [...q.querySelectorAll('.answer-prose > p')];
  return paragraphs.length >= 2 && paragraphs.every(paragraph => paragraph.textContent.trim().length > 80);
}), 'Every answer should render explanatory paragraphs');
assert.equal(document.querySelectorAll('.question-panel ul, .question-panel ol').length, 0, 'Study content should not use bullet lists');
const severity = document.querySelector('#cau-11');
assert.ok(severity.querySelector('h3').textContent.includes('Bug Severity'));
for (const level of ['S1', 'S2', 'S3', 'S4', 'priority', 'workaround']) {
  assert.ok(severity.textContent.includes(level), `Severity answer explains ${level}`);
}
assert.equal(severity.querySelectorAll('tbody tr').length, 4, 'Severity levels should be compared in four table rows');
for (const table of document.querySelectorAll('.answer-prose table')) {
  assert.ok(table.querySelector('caption').textContent.trim());
  assert.equal(table.querySelectorAll('thead th[scope="col"]').length, 3);
  for (const row of table.querySelectorAll('tbody tr')) {
    assert.equal(row.children.length, 3);
    assert.ok(row.querySelector('th[scope="row"]'));
  }
  assert.equal(table.parentElement.tabIndex, 0, 'Wide tables can be scrolled using the keyboard');
}
for (const script of document.querySelectorAll('script[type="module"]')) {
  const code = script.src ? readFileSync(`dist${new URL(script.src).pathname}`, 'utf8') : script.textContent;
  if (code.includes('question-search')) window.eval(code);
}
assert.equal(document.querySelector('.study-controls').hidden, false);
document.querySelector('#expand-all').click();
assert.ok(groups.every(g => g.open));
document.querySelector('#collapse-all').click();
assert.ok(groups.every(g => !g.open));
const input = document.querySelector('#question-search');
function search(value) { input.value = value; input.dispatchEvent(new window.Event('input')); }
search('S3');
assert.equal(severity.hidden, false, 'Search includes table cell content');
search('dong goi');
assert.ok(document.querySelector('#search-status').textContent.includes('/ 129'));
assert.ok(!document.querySelector('#cau-20').hidden, 'Vietnamese search should ignore diacritics');
assert.ok(groups.filter(g => !g.hidden).every(g => g.open));
search('zzzz-no-matching-question');
assert.ok(groups.every(g => g.hidden));
assert.equal(document.querySelector('#empty-results').hidden, false);
document.querySelector('#clear-search').click();
assert.ok(questions.every(q => !q.hidden));
assert.ok(groups.every(g => !g.open), 'Clearing search restores previous accordion state');
search('selenium');
window.location.hash = '#cau-79';
window.dispatchEvent(new window.HashChangeEvent('hashchange'));
assert.equal(input.value, '');
assert.equal(groups[8].open, true);
assert.equal(document.querySelector('#cau-79').hidden, false);
assert.ok(document.querySelector('.site-nav a[href="/phong-van-qa-qc/"][aria-current="page"]'));
assert.ok(!html.includes('Hãy giới thiệu về bản thân'));
assert.ok(groups[4].textContent.includes('Bạn sẽ xây dựng một dự án Automation Testing'));
let scrollOptions;
window.matchMedia = () => ({ matches: true });
window.scrollTo = options => { scrollOptions = options; };
document.querySelector('#go-top').click();
assert.equal(scrollOptions.top, 0);
assert.equal(document.activeElement.id, 'interview-top');
const picker = document.querySelector('#topic-select');
picker.value = 'chu-de-5';
picker.dispatchEvent(new window.Event('change'));
window.dispatchEvent(new window.HashChangeEvent('hashchange'));
assert.equal(groups[4].open, true);
assert.equal(document.querySelector('.topic-nav [aria-current="location"]').hash, '#chu-de-5');
const nextFrame = () => new Promise(resolve => window.requestAnimationFrame(resolve));
function mockGroupPositions(activeIndex) {
  groups.forEach((group, index) => {
    const top = (index - activeIndex) * 1000;
    group.getBoundingClientRect = () => ({ top, bottom: top + 980 });
  });
}
mockGroupPositions(6);
window.dispatchEvent(new window.Event('scroll'));
await nextFrame();
assert.equal(document.querySelectorAll('.topic-nav [aria-current="location"]').length, 1);
assert.equal(document.querySelector('.topic-nav [aria-current="location"]').hash, '#chu-de-7');
assert.equal(picker.value, 'chu-de-7', 'Mobile picker follows scrolling');
mockGroupPositions(2);
window.dispatchEvent(new window.Event('scroll'));
await nextFrame();
assert.equal(picker.value, 'chu-de-3', 'Scrolling upward updates the topic');
search('zzzz-no-matching-question');
await nextFrame();
assert.equal(document.querySelector('.topic-nav [aria-current="location"]'), null);
assert.equal(picker.value, '', 'No stale topic when search has no results');
search('');
mockGroupPositions(8);
window.dispatchEvent(new window.Event('resize'));
await nextFrame();
assert.equal(picker.value, 'chu-de-9', 'Resize recalculates current topic');
search('shadow dom');
assert.equal(document.querySelector('#cau-86').hidden, false, 'New company answer is searchable');
search('');
window.location.hash = '#cau-120';
window.dispatchEvent(new window.HashChangeEvent('hashchange'));
assert.ok(groups[15].open, 'Deep link opens project notes');
assert.equal(picker.value, 'chu-de-16');
mockGroupPositions(15);
window.dispatchEvent(new window.Event('scroll'));
await nextFrame();
assert.equal(document.querySelector('.topic-nav [aria-current="location"]').hash, '#chu-de-16');
search('LINE');
assert.equal(document.querySelector('#cau-124').hidden, false, 'LINE state preparation is searchable');
window.location.hash = '#cau-129';
window.dispatchEvent(new window.HashChangeEvent('hashchange'));
assert.ok(groups[16].open, 'LINE deep link opens its section');
assert.equal(picker.value, 'chu-de-17');
assert.ok(document.querySelector('#cau-125').textContent.includes('giả định'));
window.close();
console.log('Interview page: 129 answers, 17 groups, cross-references, search, reset, accordion, deep links and navigation passed.');
