// Run with: node tests/mistakes.test.mjs
import assert from 'node:assert/strict';
import { mistakes } from '../src/data/mistakes.ts';

const all = Object.entries(mistakes).flatMap(([module, list]) => list.map((m) => ({ module, ...m })));
const positions = new Set();

for (const m of all) {
  const where = `${m.module}: "${m.symptom}"`;
  assert.equal(m.rows.filter((r) => r.wrong).length, 1, `${where} must have exactly one wrong value`);
  assert.ok(m.rows.length >= 3, `${where} needs at least three rows to choose from`);
  assert.ok(m.rows.every((r) => r.why.trim().length > 0), `${where} has a row without a reason`);
  // nothing in the data may highlight a row before the reader chooses
  assert.ok(m.rows.every((r) => !('tone' in r) && !('note' in r)), `${where} has a tone or note`);
  positions.add(m.rows.findIndex((r) => r.wrong));
}

assert.ok(positions.size >= 3, 'the wrong row should not sit in the same place every time');
console.log(`mistakes: ${all.length} examples each have one wrong value`);
