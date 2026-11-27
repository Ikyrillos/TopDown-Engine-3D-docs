// Run with: node tests/recall.test.mjs
import assert from 'node:assert/strict';
import { recall, moduleLinks } from '../src/data/recall.ts';

const words = (s) => s.trim().split(/\s+/).length;
const questions = Object.entries(recall).flatMap(([module, list]) => list.map((q) => ({ module, ...q })));
const positions = [0, 0, 0];
let longest = 0;

for (const q of questions) {
  const where = `${q.module}: "${q.prompt}"`;
  const texts = q.options.map((o) => o.text);
  assert.equal(q.options.length, 3, `${where} needs three options`);
  assert.equal(new Set(texts).size, 3, `${where} repeats an option`);
  assert.equal(new Set(texts.map(words)).size, 1, `${where} options differ in word count: ${texts.join(' / ')}`);
  const lengths = texts.map((t) => t.length);
  assert.ok(Math.max(...lengths) - Math.min(...lengths) <= 4, `${where} option lengths differ too much: ${lengths}`);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 3, `${where} has no valid answer`);
  assert.ok(q.options.every((o) => o.why.trim().length > 0), `${where} has an option without a reason`);
  assert.notEqual(q.from, q.module, `${where} tests the module it sits in`);
  assert.ok(moduleLinks[q.from], `${where} has no link for module ${q.from}`);
  positions[q.answer]++;
  if (lengths.filter((l) => l >= lengths[q.answer]).length === 1) longest++;
}

for (const [index, count] of positions.entries()) {
  const share = count / questions.length;
  assert.ok(share >= 0.2 && share <= 0.5, `answer position ${index} is used ${count}/${questions.length} times`);
}
assert.ok(longest / questions.length <= 0.34, `the right answer is the longest ${longest}/${questions.length} times`);
console.log(`recall: ${questions.length} questions pass; positions ${positions.join('/')}, right-is-longest ${longest}`);
