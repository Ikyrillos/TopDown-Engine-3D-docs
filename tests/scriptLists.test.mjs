// Run with: node tests/scriptLists.test.mjs
// The "Scripts you can use" lists must be complete and every row must say what and how. The counts
// are those of TopDown Engine 5.1: if the engine changes, rebuild the lists and update them here.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { abilities, abilities2D, skillParts } from '../src/data/abilityList.ts';
import { cameraExtras, engineCameraScripts, positionControls, rotationControls } from '../src/data/cameraScripts.ts';
import { saveExamples, saveFormats, saveTools, saveUsers } from '../src/data/saveScripts.ts';

const json = (name) => JSON.parse(readFileSync(new URL(`../src/data/${name}.json`, import.meta.url), 'utf8'));
const feedbacks = json('feedbackList');
const helpers = json('feedbackHelpers');
const springs = json('feedbackSprings');

const lists = { feedbacks, helpers, springs, abilities, abilities2D, skillParts, saveTools, saveUsers, saveExamples, saveFormats, engineCameraScripts, positionControls, rotationControls, cameraExtras };

for (const [list, rows] of Object.entries(lists)) {
  const keys = rows.map((r) => `${r.category ?? ''}/${r.name}`);
  assert.equal(new Set(keys).size, keys.length, `${list} repeats a name`);
  for (const r of rows) {
    assert.ok(r.name && r.what?.trim() && r.how?.trim(), `${list}: "${r.name}" needs both what and how`);
    // the engine has a few identifiers with this word; readers' text must not use it (see the glossary)
    assert.ok(!/cool-?down/i.test(`${r.what} ${r.how}`), `${list}: "${r.name}" uses a ruled-out word`);
  }
}

assert.equal(feedbacks.length, 207, 'feedback types');
assert.equal(helpers.length, 84, 'listeners and helpers');
assert.equal(springs.length, 72, 'spring components');
assert.equal(abilities.length + abilities2D.length, 32, 'abilities');

console.log(
  `scripts: ${feedbacks.length} feedbacks, ${helpers.length} helpers, ${springs.length} springs, ${abilities.length + abilities2D.length} abilities, ` +
    `${saveTools.length + saveUsers.length + saveExamples.length} save scripts`,
);
