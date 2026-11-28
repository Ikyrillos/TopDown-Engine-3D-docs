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
const page = readFileSync(new URL('../src/content/docs/animation/aimed-movement.mdx', import.meta.url), 'utf8');
assert.ok(page.includes(`**Weapon Animation ID**: \`${byId.rifle.animationId}\``), '3.4 uses another rifle ID');
assert.ok(page.includes(`**Weapon Animation ID** \`${byId.pistol.animationId}\``), '3.4 uses another pistol ID');

// the blend positions on the page follow the engine's default speeds
assert.equal(6 / 16, 0.375);
assert.ok(page.includes('0.375') && page.includes('0.265'), '3.4 blend positions changed');
assert.ok(Math.abs(0.375 * Math.SQRT1_2 - 0.265) < 0.001);

console.log(`animations: ${animationSets.length} weapon sets are complete and match module 3.4`);
