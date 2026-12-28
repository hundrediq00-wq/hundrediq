import { BufferGeometry, Float32BufferAttribute } from "three";
import { HALF_PI, TAU } from "./math";

export const RING_RADIUS = 150;

/** Another ring that takes a round piece out of this one: its centre and radius. */
export type Bite = { x: number; y: number; radius: number };

/** One point of an outline: where it is, and which way it faces. */
type Point = [x: number, y: number, nx: number, ny: number];

/** A solid ring with soft edges. `hole` is the inner radius, `depth` the thickness. */
export function ringGeometry(hole: number, depth: number, bite: Bite | null) {
  const bevel = 4;
  const bevelSteps = 4;
  const arcPoints = bite ? 170 : 220;
  const bitePoints = bite ? 50 : 0;
  const count = arcPoints + bitePoints + 1;

  const position: number[] = [];
  const normal: number[] = [];
  const index: number[] = [];

  const outer = (inset: number): Point[] => {
    const r = RING_RADIUS - inset;
    const points: Point[] = [];
    const put = (cx: number, cy: number, radius: number, angle: number, facing: 1 | -1) => {
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      points.push([cx + radius * c, cy + radius * s, c * facing, s * facing]);
    };
    if (!bite) {
      for (let i = 0; i < count; i++) put(0, 0, r, (i / arcPoints) * TAU, 1);
      return points;
    }
    const direction = Math.atan2(bite.y, bite.x);
    const far = Math.hypot(bite.x, bite.y);
    const n = bite.radius + inset;
    const a = Math.acos((r * r + far * far - n * n) / (2 * r * far));
    const b = Math.acos((n * n + far * far - r * r) / (2 * n * far));
    for (let i = 0; i < arcPoints; i++) {
      put(0, 0, r, direction + a + (i / (arcPoints - 1)) * 2 * (Math.PI - a), 1);
    }
    for (let i = 0; i <= bitePoints; i++) {
      put(bite.x, bite.y, n, direction + Math.PI + b - (i / bitePoints) * 2 * b, -1);
    }
    return points;
  };

  const addRow = (points: Point[], z: number, side: number, nz: number) => {
    const start = position.length / 3;
    for (const [x, y, nx, ny] of points) {
      position.push(x, y, z);
      normal.push(nx * side, ny * side, nz);
    }
    return start;
  };

  /* The profile from the front bevel, over the edge, to the back bevel. */
  const front = Array.from({ length: bevelSteps + 1 }, (_, i) => {
    const a = (i / bevelSteps) * HALF_PI;
    return {
      inset: bevel * (1 - Math.sin(a)),
      z: depth / 2 - bevel * (1 - Math.cos(a)),
      side: Math.sin(a),
      nz: Math.cos(a),
    };
  });
  const profile = [...front, ...front.toReversed().map((l) => ({ ...l, z: -l.z, nz: -l.nz }))];

  const angles = outer(bevel).map(([x, y]) => Math.atan2(y, x));
  const inner = (inset: number): Point[] =>
    angles.map((a) => [
      (hole + inset) * Math.cos(a),
      (hole + inset) * Math.sin(a),
      -Math.cos(a),
      -Math.sin(a),
    ]);

  const outerRows = profile.map((l) => addRow(outer(l.inset), l.z, l.side, l.nz));
  const innerRows = profile.map((l) => addRow(inner(l.inset), l.z, l.side, l.nz));

  const at = (i: number) => [position[i * 3], position[i * 3 + 1], position[i * 3 + 2]] as const;
  const join = (rowA: number, rowB: number) => {
    /* Find which way round faces outwards, once for each strip. */
    const i = count >> 2;
    const p = at(rowA + i);
    const q = at(rowA + i + 1);
    const o = at(rowB + i);
    const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
    const w = [o[0] - p[0], o[1] - p[1], o[2] - p[2]];
    const n = (rowA + i) * 3;
    const facing =
      (u[1] * w[2] - u[2] * w[1]) * normal[n] +
      (u[2] * w[0] - u[0] * w[2]) * normal[n + 1] +
      (u[0] * w[1] - u[1] * w[0]) * normal[n + 2];
    for (let j = 0; j < count - 1; j++) {
      const a = rowA + j;
      const c = rowB + j;
      if (facing > 0) index.push(a, a + 1, c, a + 1, c + 1, c);
      else index.push(a, c, a + 1, a + 1, c, c + 1);
    }
  };

  const last = profile.length - 1;
  for (let i = 0; i < last; i++) {
    join(outerRows[i], outerRows[i + 1]);
    join(innerRows[i], innerRows[i + 1]);
  }
  join(outerRows[0], innerRows[0]);
  join(outerRows[last], innerRows[last]);

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normal, 3));
  geometry.setIndex(index);
  return geometry;
}
