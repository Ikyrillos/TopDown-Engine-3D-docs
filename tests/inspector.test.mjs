// Run with: node tests/inspector.test.mjs
// Readers search the Inspector for the words on the page, so module pages must use Unity's labels
// ("Melee Weapon"), not class names ("MeleeWeapon"). Field names inside snapshots are checked by the
// build, which stops on a name that is not in src/data/inspector.json.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const docs = fileURLToPath(new URL('../src/content/docs', import.meta.url));
const catalogue = JSON.parse(readFileSync(new URL('../src/data/inspector.json', import.meta.url), 'utf8'));

// Names that differ on screen. LevelManager, CheckPoint and GameManager also name objects readers
// create or search for, and WeaponModel is the name of a child object, so they are left alone.
const renamed = Object.entries(catalogue).filter(
  ([name, c]) => c.title !== name && !['LevelManager', 'CheckPoint', 'InventoryWeapon', 'WeaponModel'].includes(name),
);

const pages = readdirSync(docs, { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.mdx') && !f.split(/[\\/]/).includes('reference'));

const found = [];
let snapshots = 0;
for (const page of pages) {
  const text = readFileSync(join(docs, page), 'utf8');
  snapshots += text.split('<UnityInspector').length - 1;
  for (const [name, { title }] of renamed) {
    // `Name`, `Name → Field` and `Class.Field`, but not type="Name" or file paths
    if (new RegExp('`' + name + '(`|\\.[A-Z]| →)').test(text)) found.push(`${page}: write "${title}", not \`${name}\``);
  }
}
assert.deepEqual(found, [], found.join('\n'));
assert.ok(snapshots >= 30, `only ${snapshots} value snapshots`);
console.log(`inspector: ${pages.length} pages use Inspector labels; ${snapshots} value snapshots`);
