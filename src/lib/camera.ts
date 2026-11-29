// A tiny 3D renderer for the camera modules. It places a camera the way Unity does (left handed:
// X right, Y up, Z forward) from the four numbers a reader types, and draws a practice yard.
// It is a drawing aid: no lighting, no shadows. Checked by tests/camera.test.mjs.

export type Vec = [number, number, number];

export interface CameraSettings {
  /** Camera rotation X: 0 looks level, 90 looks straight down. */
  tilt: number;
  /** Camera rotation Y: turns the view left or right. */
  turn: number;
  /** Position Composer, Camera Distance. */
  distance: number;
  /** Lens, Vertical FOV, in degrees. */
  fov: number;
  orthographic?: boolean;
  /** Orthographic Size: half of the visible height. */
  orthoSize?: number;
  /** The point the camera follows. */
  target?: Vec;
}

export const FRAME = { width: 640, height: 360 };
const NEAR = 0.2;
const rad = (deg: number) => (deg * Math.PI) / 180;
const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const scale = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Where the camera is, and its three directions. */
export function cameraPose(s: CameraSettings) {
  const p = rad(s.tilt);
  const y = rad(s.turn);
  const target = s.target ?? [0, 1, 0];
  const forward: Vec = [Math.sin(y) * Math.cos(p), -Math.sin(p), Math.cos(y) * Math.cos(p)];
  const right: Vec = [Math.cos(y), 0, -Math.sin(y)];
  const up: Vec = [Math.sin(y) * Math.sin(p), Math.cos(p), Math.cos(y) * Math.sin(p)];
  const position = sub(target, scale(forward, s.distance));
  return { position, forward, right, up, target };
}

/** World units visible from top to bottom, and left to right, at the followed point. */
export function visibleSize(s: CameraSettings) {
  const height = s.orthographic ? 2 * (s.orthoSize ?? 10) : 2 * s.distance * Math.tan(rad(s.fov) / 2);
  return { height, width: (height * FRAME.width) / FRAME.height };
}

/** World point to camera space: [right, up, forward]. */
function toView(point: Vec, pose: ReturnType<typeof cameraPose>): Vec {
  const v = sub(point, pose.position);
  return [dot(v, pose.right), dot(v, pose.up), dot(v, pose.forward)];
}

/** Camera space to pixels. */
function toScreen([x, y, z]: Vec, s: CameraSettings): [number, number] {
  const half = s.orthographic ? (s.orthoSize ?? 10) : z * Math.tan(rad(s.fov) / 2);
  const ny = y / half;
  const nx = x / (half * (FRAME.width / FRAME.height));
  return [((nx + 1) / 2) * FRAME.width, ((1 - ny) / 2) * FRAME.height];
}

export function project(point: Vec, s: CameraSettings): [number, number] {
  return toScreen(toView(point, cameraPose(s)), s);
}

/** Cut a polygon at the near plane, so points behind the camera never fold back. */
function clipNear(poly: Vec[]): Vec[] {
  const out: Vec[] = [];
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length];
    const inA = a[2] >= NEAR;
    const inB = b[2] >= NEAR;
    if (inA) out.push(a);
    if (inA !== inB) out.push(add(a, scale(sub(b, a), (NEAR - a[2]) / (b[2] - a[2]))));
  });
  return out;
}

export type Kind = 'floor' | 'line' | 'player' | 'enemy' | 'wall' | 'crate';

export interface Shape {
  kind: Kind;
  /** "x,y x,y ..." for a polygon or a polyline. */
  points: string;
  /** Faces of one solid get different shades: 0 top, 1 front, 2 side. */
  face: number;
}

function box(kind: Kind, [cx, cz]: [number, number], [w, h, d]: Vec) {
  const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
  const faces: [number, Vec[], Vec][] = [
    [0, [[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]], [0, 1, 0]],
    [1, [[x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]], [0, 0, -1]],
    [1, [[x1, 0, z1], [x0, 0, z1], [x0, h, z1], [x1, h, z1]], [0, 0, 1]],
    [2, [[x0, 0, z1], [x0, 0, z0], [x0, h, z0], [x0, h, z1]], [-1, 0, 0]],
    [2, [[x1, 0, z0], [x1, 0, z1], [x1, h, z1], [x1, h, z0]], [1, 0, 0]],
  ];
  return faces.map(([face, corners, normal]) => ({ kind, face, corners, normal }));
}

/** The practice yard: you, a dummy four units ahead, a wall and two crates. */
const solids = [
  ...box('player', [0, 0], [0.9, 2, 0.9]),
  ...box('enemy', [0, 4], [1, 2, 1]),
  ...box('wall', [-5, 3], [1, 2.5, 6]),
  ...box('crate', [4, -2], [1.5, 1.5, 1.5]),
  ...box('crate', [5, 6], [2, 1, 2]),
];

export const HALF_FLOOR = 12;

export function renderScene(s: CameraSettings): Shape[] {
  const pose = cameraPose(s);
  const draw = (corners: Vec[]) => {
    const clipped = clipNear(corners.map((c) => toView(c, pose)));
    if (clipped.length < 2) return null;
    return clipped.map((v) => toScreen(v, s).map((n) => Math.round(n * 10) / 10).join(',')).join(' ');
  };
  const shapes: Shape[] = [];
  const push = (kind: Kind, corners: Vec[], face = 0) => {
    const points = draw(corners);
    if (points) shapes.push({ kind, points, face });
  };

  const f = HALF_FLOOR;
  push('floor', [[-f, 0, -f], [f, 0, -f], [f, 0, f], [-f, 0, f]]);
  for (let i = -f; i <= f; i += 2) {
    push('line', [[i, 0, -f], [i, 0, f]]);
    push('line', [[-f, 0, i], [f, 0, i]]);
  }

  solids
    .map((face) => {
      const middle = scale(face.corners.reduce(add, [0, 0, 0] as Vec), 0.25);
      // keep only the faces that look towards the camera
      const toCamera = s.orthographic ? scale(pose.forward, -1) : sub(pose.position, middle);
      return { face, depth: toView(middle, pose)[2], seen: dot(face.normal, toCamera) > 0 };
    })
    .filter((x) => x.seen)
    .sort((a, b) => b.depth - a.depth)
    .forEach(({ face }) => push(face.kind as Kind, face.corners, face.face));

  return shapes;
}
