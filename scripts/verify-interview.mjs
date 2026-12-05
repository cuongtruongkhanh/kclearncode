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
assert.equal(groups.length, 16);
assert.equal(questions.length, 120);
assert.deepEqual(questions.map(q => q.id), Array.from({ length: 120 }, (_, i) => `cau-${i + 1}`));
assert.equal(new Set(questions.map(q => q.querySelector('h3').textContent.replace(/^\d+\.\s*/, '').trim())).size, questions.length, 'No duplicate question titles');
assert.equal(document.querySelectorAll('.related-questions').length, 6);
for (const link of document.querySelectorAll('.related-questions a')) {
  assert.ok(document.querySelector(link.hash), `Related question exists: ${link.hash}`);
  assert.ok(link.textContent.includes(document.querySelector(`${link.hash} h3`).textContent.replace(/^\d+\.\s*/, '').trim()));
}
assert.ok(document.title.includes('120'));
assert.ok(document.querySelector('.intro').textContent.includes('16'));
assert.ok(questions.every(q => {
  const points = [...q.querySelectorAll('.answer-points > li')];
  return points.length >= 4 && points.every(point => point.textContent.trim().length > 20);
}), 'Every answer should render substantive bullet points');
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
search('dong goi');
assert.ok(document.querySelector('#search-status').textContent.includes('/ 120'));
assert.ok(!document.querySelector('#cau-19').hidden, 'Vietnamese search should ignore diacritics');
assert.ok(groups.filter(g => !g.hidden).every(g => g.open));
search('zzzz-no-matching-question');
assert.ok(groups.every(g => g.hidden));
assert.equal(document.querySelector('#empty-results').hidden, false);
document.querySelector('#clear-search').click();
assert.ok(questions.every(q => !q.hidden));
assert.ok(groups.every(g => !g.open), 'Clearing search restores previous accordion state');
search('selenium');
window.location.hash = '#cau-78';
window.dispatchEvent(new window.HashChangeEvent('hashchange'));
assert.equal(input.value, '');
assert.equal(groups[8].open, true);
assert.equal(document.querySelector('#cau-78').hidden, false);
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
assert.equal(document.querySelector('#cau-85').hidden, false, 'New company answer is searchable');
search('');
window.location.hash = '#cau-119';
window.dispatchEvent(new window.HashChangeEvent('hashchange'));
assert.ok(groups[15].open, 'Deep link opens project notes');
assert.equal(picker.value, 'chu-de-16');
mockGroupPositions(15);
window.dispatchEvent(new window.Event('scroll'));
await nextFrame();
assert.equal(document.querySelector('.topic-nav [aria-current="location"]').hash, '#chu-de-16');
window.close();
console.log('Interview page: 120 answers, 16 groups, cross-references, search, reset, accordion, deep links and navigation passed.');
