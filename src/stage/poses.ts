import { clamp, easeInOut, hump, mix, TAU } from "./math";

/* Every scene is 1000 units tall at z = 0, seen through a long, calm lens. */
export const LENS = 20;
export const DISTANCE = 500 / Math.tan((LENS / 2) * (Math.PI / 180));

export type Box = { x: number; y: number; w: number; h: number };

export type RingPose = {
  x: number;
  y: number;
  z: number;
  scale: number;
  rx: number;
  ry: number;
  rz: number;
  hole: number;
  depth: number;
};

/** The three solids of the mark. `tuck` runs from 0 (reads 100) to 1 (reads IQ). */
export type MarkPose = {
  one: RingPose;
  big: RingPose | null;
  small: RingPose | null;
  tuck: number;
};

export const ring = (pose: Partial<RingPose>): RingPose => ({
  x: 0,
  y: 0,
  z: 0,
  scale: 1,
  rx: 0,
  ry: 0,
  rz: 0,
  hole: 76,
  depth: 78,
  ...pose,
});

const blend = (a: RingPose, b: RingPose, t: number): RingPose => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  z: mix(a.z, b.z, t),
  scale: mix(a.scale, b.scale, t),
  rx: mix(a.rx, b.rx, t),
  ry: mix(a.ry, b.ry, t),
  rz: mix(a.rz, b.rz, t),
  hole: mix(a.hole, b.hole, t),
  depth: mix(a.depth, b.depth, t),
});

/** The turn that shows a ring exactly from its side, so it reads as a one. */
export const sideOn = (x: number) => Math.atan2(DISTANCE, x);

/** The mark laid out inside a box, in the measurements of the official artwork. */
export function markIn(box: Box, tuck: number) {
  const width = mix(732, 482, tuck);
  const height = mix(300, 326, tuck);
  const scale = Math.min(box.w / width, box.h / height);
  const x = (v: number) => box.x + (v - width / 2) * scale;
  const y = (v: number) => box.y - (v - height / 2) * scale;
  return {
    one: ring({ x: x(39), y: y(150), scale, ry: sideOn(x(39)) }),
    big: ring({ x: x(258), y: y(150), scale }),
    small: ring({
      x: x(mix(582, 418, tuck)),
      y: y(mix(150, 262, tuck)),
      scale: (scale * mix(150, 64, tuck)) / 150,
      hole: mix(76, 58.6, tuck),
      depth: mix(78, 104, tuck),
    }),
  };
}

export const zeroIn = (box: Box) =>
  ring({ x: box.x, y: box.y, scale: (Math.min(box.w, box.h) / 300) * 0.96 });

export type Path = { zero: RingPose; hundred: Box; iq: Box };

/** The whole idea as one path: 0 is a zero, 1 a one, 2 a hundred, 3 IQ. */
export function morph(stage: number, { zero, hundred, iq }: Path): MarkPose {
  const line = markIn(hundred, 0);
  const one = { ...zero, ry: sideOn(zero.x) + Math.PI };

  if (stage <= 1) {
    return { one: blend(zero, one, easeInOut(clamp(stage))), big: null, small: null, tuck: 0 };
  }

  if (stage <= 2) {
    const t = stage - 1;
    const step = (delay: number) => easeInOut(clamp((t - delay) / (1 - 0.24)));
    const roll = (target: RingPose, delay: number, lift: number) => {
      const k = step(delay);
      const from = { ...one, ry: sideOn(zero.x) };
      return { ...blend(from, target, k), z: lift * hump(k), rz: -TAU * 0.5 * (1 - k) };
    };
    const upright = { ...line.one, ry: line.one.ry + Math.PI };
    return {
      one: blend(one, upright, step(0)),
      big: roll(line.big, 0.08, 260),
      small: roll(line.small, 0.24, 520),
      tuck: 0,
    };
  }

  const t = clamp(stage - 2);
  const home = markIn(iq, 1);
  const k = easeInOut(t);
  const small = blend(line.small, home.small, k);
  return {
    one: blend(line.one, home.one, k),
    big: blend(line.big, home.big, k),
    small: {
      ...small,
      y: small.y + 150 * line.big.scale * hump(t),
      z: 440 * hump(k),
      ry: TAU * k,
    },
    tuck: k,
  };
}
