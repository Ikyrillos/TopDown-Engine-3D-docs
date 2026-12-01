// Run with: node tests/camera.test.mjs
// The camera pictures must behave like a Unity camera, or they teach the wrong thing.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FRAME, cameraPose, project, renderScene, visibleSize } from '../src/lib/camera.ts';

const near = (a, b, tolerance, message) => assert.ok(Math.abs(a - b) <= tolerance, `${message}: ${a} is not ${b}`);
const base = { tilt: 55, turn: 0, distance: 18, fov: 40 };
const centre = [FRAME.width / 2, FRAME.height / 2];

// the followed point is always in the middle of the screen
for (const s of [base, { ...base, turn: 45 }, { ...base, tilt: 90 }, { ...base, orthographic: true, orthoSize: 8 }]) {
  const [x, y] = project([0, 1, 0], s);
  near(x, centre[0], 0.01, 'target x');
  near(y, centre[1], 0.01, 'target y');
}

// camera height and distance behind follow from tilt and distance
const { position } = cameraPose(base);
near(position[1], 1 + 18 * Math.sin((55 * Math.PI) / 180), 1e-9, 'height');
near(position[2], -18 * Math.cos((55 * Math.PI) / 180), 1e-9, 'behind');

// +X is screen right and +Z is screen up at turn 0; turning 90 makes +X screen up
assert.ok(project([2, 1, 0], base)[0] > centre[0], '+X must be to the right');
assert.ok(project([0, 1, 2], base)[1] < centre[1], '+Z must be up');
assert.ok(project([2, 1, 0], { ...base, turn: 90 })[1] < centre[1], 'turned 90, +X must be up');

// looking straight down, a square stays a square
const down = { ...base, tilt: 90 };
near(project([2, 1, 0], down)[0] - centre[0], centre[1] - project([0, 1, 2], down)[1], 0.01, 'square');

// the visible size matches the drawing
const view = visibleSize(base);
near(view.height, 2 * 18 * Math.tan((20 * Math.PI) / 180), 1e-9, 'view height');
near(project([view.width / 2, 1, 0], base)[0], FRAME.width, 0.01, 'right edge');

// orthographic: size does not depend on distance
const flat = { ...base, orthographic: true, orthoSize: 8 };
near(project([3, 1, 0], flat)[0], project([3, 1, 0], { ...flat, distance: 40 })[0], 0.01, 'ortho distance');
assert.equal(visibleSize(flat).height, 16);

// a larger field of view shows more, and nothing ever becomes invalid, even at the extremes
assert.ok(visibleSize({ ...base, fov: 60 }).height > view.height);
for (const tilt of [15, 45, 90]) {
  for (const distance of [6, 40]) {
    for (const fov of [15, 75]) {
      const shapes = renderScene({ tilt, turn: 30, distance, fov });
      assert.ok(shapes.length > 5, 'something must be drawn');
      assert.ok(shapes.every((p) => !/NaN|Infinity/.test(p.points)), `bad point at ${tilt}/${distance}/${fov}`);
    }
  }
}

// the confiner box on module 8.3 must let the camera stop evenly in every direction
const page = readFileSync(new URL('../src/content/docs/tde/camera/zones-and-isometric.mdx', import.meta.url), 'utf8');
const vector = (name) => {
  const hit = page.match(new RegExp(`name: '${name}', from: '[^']*', to: '\\(([^)]*)\\)'`));
  assert.ok(hit, `no ${name} on the confiner box`);
  return hit[1].split(',').map(Number);
};
const [, centreY, centreZ] = vector('Center');
const size = page.slice(page.indexOf("name: 'Center'")).match(/name: 'Size', from: '[^']*', to: '\(([^)]*)\)'/)[1].split(',').map(Number);
const camera = cameraPose(base).position; // where the camera is when the player stands at the middle
const stops = {
  near: camera[2] - (centreZ - size[2] / 2),
  far: centreZ + size[2] / 2 - camera[2],
  side: size[0] / 2,
};
near(stops.near, stops.far, 1, 'the camera must stop as far forward as back');
near(stops.near, stops.side, 1, 'and the same to the sides');
assert.ok(camera[1] > centreY - size[1] / 2 && camera[1] < centreY + size[1] / 2, 'the box must hold the camera height');

console.log('camera: the drawing behaves like a Unity camera, and the confiner box is centred');
