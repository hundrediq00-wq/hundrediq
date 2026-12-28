export const HALF_PI = Math.PI / 2;
export const TAU = Math.PI * 2;

export const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Where `v` stands between `a` and `b`, from 0 to 1. */
export const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;
export const easeOutSoft = (t: number) => 1 - (1 - t) ** 2;
/** Goes a little past the end, then comes back. */
export const settle = (t: number) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2;
/** Up and down again: 0, 1, 0. */
export const hump = (t: number) => Math.sin(Math.PI * clamp(t));

/** Moves towards a target like a soft spring: it starts and stops gently, and never overshoots. */
export function glide(at: { value: number; speed: number }, to: number, pull: number, dt: number) {
  const gap = at.value - to;
  const push = (at.speed + pull * gap) * dt;
  const fade = Math.exp(-pull * dt);
  at.value = to + (gap + push) * fade;
  at.speed = (at.speed - pull * push) * fade;
}

/** Moves towards a target at the same speed on every screen refresh rate. */
export const damp = (from: number, to: number, speed: number, dt: number) =>
  from + (to - from) * (1 - Math.exp(-speed * dt));
