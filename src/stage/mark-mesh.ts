import { Color, Group } from "three";
import { clamp, damp } from "./math";
import type { Palette } from "./palette";
import type { MarkPose } from "./poses";
import type { Bite } from "./ring-geometry";
import { RingMesh } from "./ring-mesh";
import type { Pointer } from "./types";

/* The empty space the official mark keeps around its small zero. */
const GAP = 18;

type MarkColors = { body: Color; zero: Color };

/** The three solids of the mark, as one object. */
export class MarkMesh extends Group {
  readonly rings: { one: RingMesh; big: RingMesh; small: RingMesh };
  private hovered: RingMesh | null = null;
  private tiltX = 0;
  private tiltY = 0;

  constructor(
    palette: Palette,
    private readonly colors: MarkColors = { body: palette.ink, zero: palette.signal },
  ) {
    super();
    const { body } = colors;
    this.rings = {
      one: new RingMesh(body.clone()),
      big: new RingMesh(body.clone()),
      small: new RingMesh(body.clone()),
    };
    this.add(this.rings.one, this.rings.big, this.rings.small);
  }

  pose({ one, big, small, tuck }: MarkPose) {
    let bite: Bite | null = null;
    if (big && small && tuck > 0.03) {
      const x = (small.x - big.x) / big.scale;
      const y = (small.y - big.y) / big.scale;
      const radius = ((small.scale * 150) / big.scale + GAP) * tuck;
      if (150 + radius - Math.hypot(x, y) > 14) bite = { x, y, radius };
    }
    this.rings.one.pose(one);
    this.rings.big.pose(big, bite);
    this.rings.small.pose(small);

    const { color } = this.rings.small.material;
    color.lerpColors(this.colors.body, this.colors.zero, clamp(tuck * 2.2));
  }

  /** Leans towards the mouse, and turns the ring under it. Returns true while moving. */
  react(pointer: Pointer | null, dt: number, lean = 1) {
    const { one, big, small } = this.rings;
    const toX = pointer ? -pointer.ny * 0.1 * lean : 0;
    const toY = pointer ? pointer.nx * 0.16 * lean : 0;
    const moving = Math.abs(toX - this.tiltX) + Math.abs(toY - this.tiltY) > 0.0008;
    this.tiltX = damp(this.tiltX, toX, 4, dt);
    this.tiltY = damp(this.tiltY, toY, 4, dt);
    this.rotation.set(this.tiltX, this.tiltY, 0);

    const under = pointer
      ? ([small, big, one].find((r) => r.covers(pointer.x, pointer.y)) ?? null)
      : null;
    if (under && under !== this.hovered && lean > 0) under.flick(pointer && pointer.nx < 0 ? -1 : 1);
    this.hovered = under;

    const spinning = [one, big, small].map((r) => r.settle(dt)).some(Boolean);
    return moving || spinning;
  }
}
