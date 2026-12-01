// Run with: node tests/animations.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { animationSets } from '../src/data/animationSets.ts';

assert.equal(new Set(animationSets.map((s) => s.id)).size, animationSets.length, 'set ids repeat');

for (const set of animationSets) {
  assert.ok(set.packs.length && set.clips.length && set.note, `${set.id} is incomplete`);
  for (const clip of set.clips) {
    assert.ok(Boolean(clip.name) !== Boolean(clip.search), `${set.id} "${clip.role}" needs a name or a search, not both`);
  }
}

// the pages and the picker must agree on the IDs the Animator reads
const byId = Object.fromEntries(animationSets.map((s) => [s.id, s]));
assert.equal(byId.rifle.animationId, byId.shotgun.animationId, 'shotgun reuses the rifle states');
assert.notEqual(byId.rifle.animationId, byId.pistol.animationId);
const page = readFileSync(new URL('../src/content/docs/tde/animation/aimed-movement.mdx', import.meta.url), 'utf8');
assert.ok(page.includes(`**Weapon Animation ID**: \`${byId.rifle.animationId}\``), '3.4 uses another rifle ID');
assert.ok(page.includes(`**Weapon Animation ID** \`${byId.pistol.animationId}\``), '3.4 uses another pistol ID');

// the blend positions on the page follow the engine's default speeds
assert.equal(6 / 16, 0.375);
assert.ok(page.includes('0.375') && page.includes('0.265'), '3.4 blend positions changed');
assert.ok(Math.abs(0.375 * Math.SQRT1_2 - 0.265) < 0.001);

// modules 3.5 to 3.7 build on those numbers
const read = (name) => readFileSync(new URL(`../src/content/docs/tde/animation/${name}.mdx`, import.meta.url), 'utf8');
assert.ok(read('movement').includes('| `Unarmed_Run` (your jog or run clip) | `0.375` |'), '3.5 walk threshold differs from 3.4');
const hold = read('holding-and-aiming');
assert.ok(hold.includes(`**Equals** \`${byId.pistol.animationId}\``), '3.6 uses another pistol ID');

// every Animator parameter the 3.7 script writes must be created in its steps, and the class must match the file name
const putAway = read('put-away-and-draw');
const registered = [...putAway.matchAll(/RegisterAnimatorParameter\("(\w+)", AnimatorControllerParameterType\.(\w+)/g)];
assert.equal(registered.length, 2);
for (const [, name, type] of registered) {
  assert.equal(type, 'Trigger');
  assert.ok(putAway.includes(`Any State → \`${name}\``), `3.7 never wires ${name}`);
}
assert.ok(putAway.includes('class GuidePutAwayWeapon : CharacterAbility') && putAway.includes('named `GuidePutAwayWeapon`'));

// the drawings use the same numbers as the text and the script
const drawing = readFileSync(new URL('../src/components/diagrams/AnimatorPlanDiagram.astro', import.meta.url), 'utf8');
const value = (text, pattern) => Number(text.match(pattern)[1]);
assert.equal(value(drawing, /const WALK_SPEED = ([\d.]+)/) / value(drawing, /const RUN_SPEED = ([\d.]+)/), 0.375);
assert.equal(value(drawing, /const SWAP = ([\d.]+)/), value(putAway, /float SwapTime = ([\d.]+)f/), 'drawing and script Swap Time differ');
assert.equal(value(drawing, /const TOTAL = ([\d.]+)/), value(putAway, /float TotalTime = ([\d.]+)f/), 'drawing and script Total Time differ');

console.log(`animations: ${animationSets.length} animation sets are complete and match module 3.4`);
