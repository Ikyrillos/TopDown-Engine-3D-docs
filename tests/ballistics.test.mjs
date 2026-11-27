// Run with: node tests/ballistics.test.mjs
import assert from 'node:assert/strict';
import { simulateVolley, poolNeeded } from '../src/lib/ballistics.ts';

const base = { speed: 300, lifeTime: 2, interval: 0.25, invincibility: 0.1, distance: 8, despawnOnHit: true };
const run = (changes) => simulateVolley({ ...base, ...changes });

let v = run({});
assert.equal(v.shotsToKill, 3);
assert.equal(v.wasted, 0);
assert.equal(v.unitsPerSecond, 30);
assert.equal(v.range, 60);

v = run({ invincibility: 0.5 });
assert.equal(v.shotsToKill, 5);
assert.equal(v.wasted, 2);

v = run({ speed: 20 });
assert.equal(v.range, 4);
assert.equal(v.shotsToKill, null);
assert.ok(v.shots.every((s) => s.arrivesAt === null));

v = run({ lifeTime: 0, despawnOnHit: false });
assert.equal(v.range, Infinity);
assert.equal(v.shotsToKill, 3);
assert.ok(v.shots.every((s) => s.freedAt === Infinity));

assert.equal(run({ speed: 10, lifeTime: 0.1 }).shotsToKill, null);
assert.equal(run({ invincibility: 0.25 }).shotsToKill, 3, 'an equal window still counts');
assert.equal(poolNeeded(2, 0.25), 8);
assert.equal(poolNeeded(0, 0.25), Infinity);
// the numbers in the 2.3 "Your turn" answer
v = run({ interval: 0.1, invincibility: 0.05 });
assert.equal(v.shotsToKill, 3);
assert.equal(v.wasted, 0);
assert.equal(poolNeeded(2, 0.1), 20);
console.log('ballistics: all assertions passed');
