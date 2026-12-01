// Run with: node tests/guns.test.mjs
// Reads the numbers the gun modules tell readers to type and checks that they work together:
// every shot can count, fast bullets cannot jump past the dummy, and the values sheet agrees.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (page) =>
  readFileSync(new URL(`../src/content/docs/tde/${page}.mdx`, import.meta.url), 'utf8').replaceAll('\r\n', '\n');

/** The value a page's first snapshot of `field` ends with, optionally after the object `owner`. */
function value(text, field, owner) {
  const scope = owner ? text.slice(text.search(new RegExp(`objectName=['"]${owner.replace('(', '\\(')}`))) : text;
  // either quote style, so a hand edit does not break the test
  const hit = scope.match(new RegExp(`\\{ name: ['"]${field}['"],(?: from: ['"][^'"]*['"],)? to: ['"]([^'"]*)['"]`));
  assert.ok(hit, `no value for ${field}${owner ? ` on ${owner}` : ''}`);
  return hit[1];
}

// the crosshair page and its drawing show a picture that really ships with the site
const crosshair = read('weapons/crosshair');
const crosshairDrawing = readFileSync(new URL('../src/components/diagrams/CrosshairDiagram.astro', import.meta.url), 'utf8');
const picturePath = '/downloads/guide-crosshair.png';
assert.ok(crosshair.includes(`href="${picturePath}" download`), 'the crosshair page must offer the picture');
assert.ok(crosshairDrawing.includes(`href="${picturePath}"`), 'the drawing must show the same picture');
const picture = readFileSync(new URL(`../public${picturePath}`, import.meta.url));
assert.equal(picture.toString('latin1', 1, 4), 'PNG');
assert.equal(picture.readUInt32BE(16), picture.readUInt32BE(20), 'the crosshair picture must be square');
assert.equal(picture[25], 6, 'the crosshair picture needs a see-through background (RGBA)');
// the size in the drawing is the size the reader types
assert.equal(value(crosshair, 'Width', 'BasicCrosshair'), crosshairDrawing.match(/const SIZE = (\d+)/)[1]);

const sheet = read('reference/values');
const cells = (name) => {
  const line = sheet.split('\n').find((l) => l.startsWith(`| ${name} |`));
  assert.ok(line, `values sheet has no row for ${name}`);
  return line.split('|').map((c) => c.trim());
};

// A kinematic bullet moves Speed ÷ 10 units each second, in steps of 0.02 seconds. A step longer
// than the dummy plus the bullet (about 1 + 0.25 units) could jump past it.
const LONGEST_SAFE_STEP = 1.25;

const guns = [
  ['weapons/pistol', 'Pistol', 'PistolBullet'],
  ['weapons/assault-rifle', 'Assault Rifle', 'RifleBullet'],
  ['weapons/smg', 'SMG', 'SMGBullet'],
  ['weapons/lmg', 'LMG', 'LMGBullet'],
  ['weapons/shotgun', 'Shotgun', 'ShotgunPellet'],
  ['weapons/rocket-launcher', 'Rocket Launcher', 'Rocket'],
];

for (const [page, name, bullet] of guns) {
  const text = read(page);
  const weapon = page.endsWith('rocket-launcher') ? 'RocketLauncher' : undefined;
  const between = Number(value(text, 'Time Between Uses', weapon));
  const speed = Number(value(text, 'Speed', `${bullet} (`));
  const life = Number(value(text, 'Life Time', `${bullet} (`));
  const invincibility = Number(value(text, 'Invincibility Duration', `${bullet} (`));
  const pellets = Number(value(text, 'Projectiles Per Shot', weapon));

  assert.ok(invincibility < between, `${name}: invincibility ${invincibility} must be below ${between}`);
  if (pellets > 1) assert.equal(invincibility, 0, `${name}: pellets need invincibility 0`);
  assert.ok((speed / 10) * 0.02 < LONGEST_SAFE_STEP, `${name}: speed ${speed} can jump past the dummy`);
  // the copied pooler keeps 20 bullets, which must cover every bullet in the air
  assert.ok(Math.ceil(life / between) * pellets <= 20, `${name}: needs a bigger pool`);
  assert.equal(value(text, 'Game Object To Pool', weapon), bullet, `${name}: pooler makes the wrong bullet`);

  const row = cells(name);
  assert.equal(row[2], value(text, 'Trigger Mode', weapon), `${name}: trigger mode differs on the values sheet`);
  assert.equal(Number(row[3]), between, `${name}: time between uses differs on the values sheet`);
  const bulletRow = cells(bullet);
  assert.deepEqual(
    [Number(bulletRow[2]), Number(bulletRow[3]), Number(bulletRow[5])],
    [speed, life, invincibility],
    `${bullet}: values sheet differs from the module`,
  );
  // range in the table is Speed ÷ 10 × Life Time
  assert.equal(Number(row[5]), Math.round((speed / 10) * life * 10) / 10, `${name}: range differs`);
}

const sniper = read('weapons/sniper-rifle');
assert.equal(value(sniper, 'Hitscan Target Layers'), 'Enemies, Obstacles');
assert.equal(Number(cells('Sniper Rifle')[3]), Number(value(sniper, 'Time Between Uses')));
assert.equal(Number(cells('Sniper Rifle')[5]), Number(value(sniper, 'Hitscan Max Distance')));

const rocket = read('weapons/rocket-launcher');
const life = Number(value(rocket, 'Time Before Destruction'));
assert.ok(Number(value(rocket, 'Invincibility Duration', 'Explosion (')) > life, 'a blast must hit each target once');

const grenade = read('weapons/grenade-launcher');
assert.ok(
  Number(value(grenade, 'Life Time', 'Grenade (')) > Number(value(grenade, 'Time Before State Change')),
  'the grenade must live longer than its fuse',
);
assert.ok(!/type: ['"]DamageOnTouch['"]/.test(grenade), 'the grenade must not carry Damage On Touch');

console.log(`guns: ${guns.length + 2} weapon modules have numbers that work together`);
