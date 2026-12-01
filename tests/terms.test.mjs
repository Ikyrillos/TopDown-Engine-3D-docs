// Run with: node tests/terms.test.mjs
// Fails if a page or component uses a word the glossary lists under "Not:".
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../src', import.meta.url));
const glossary = readFileSync(join(src, 'content/docs/tde/reference/glossary.mdx'), 'utf8');
const banned = [...glossary.matchAll(/\*Not: ([^*]+?)\.\*/g)].flatMap((m) => m[1].split(',').map((w) => w.trim()));
assert.ok(banned.length >= 8, 'no banned words found in the glossary');

// Names from Unity or Mixamo that happen to contain a banned word
const allowed = ['MM Cinemachine Priority Brain Listener', 'Cinemachine Brain Controller', 'Cinemachine Brain', '**Cooldown**', '**Skin** `With Skin`', '**Skin** `Without Skin`', "name: 'Skin'", "'With Skin'", "'Without Skin'", "{ name: 'Cooldown'"];

const files = readdirSync(src, { recursive: true })
  .map(String)
  .filter((f) => (/\.(mdx|md|astro)$/.test(f) || /^data[\\/](.*\.ts|feedback.*\.json)$/.test(f)) && !f.endsWith('glossary.mdx'));

const found = [];
for (const file of files) {
  let text = readFileSync(join(src, file), 'utf8');
  for (const name of allowed) text = text.replaceAll(name, '');
  // code identifiers are not prose: data attributes and the model's despawnOnHit flag
  text = text.replace(/data-[a-z-]+(="[^"]*")?|data-out="cooldown"|\bout[A-Z]\w*|\bdespawn(OnHit)?\b(?=\s*[.:=,)\]])|const despawn\b|hasDespawn/g, '');
  for (const word of banned) {
    // whole words only; spaces and hyphens in a term are interchangeable ("hitbox", "hit-box")
    const parts = word.replace('hitbox', 'hit box').split(/[\s-]+/);
    const hit = text.match(new RegExp(`\\b${parts.join('[\\s-]?')}(e?s)?\\b`, 'i'));
    if (hit) found.push(`${file}: "${hit[0]}" (glossary says not "${word}")`);
  }
}
assert.deepEqual(found, [], found.join('\n'));
console.log(`terms: ${files.length} files avoid ${banned.length} ruled-out words`);
