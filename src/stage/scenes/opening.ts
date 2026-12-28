import {
  AlwaysStencilFunc,
  CircleGeometry,
  EqualStencilFunc,
  Fog,
  Mesh,
  MeshBasicMaterial,
  ReplaceStencilOp,
} from "three";
import { MarkMesh } from "../mark-mesh";
import { clamp, easeInOut, easeOutSoft, hump, mix, span } from "../math";
import { type Box, DISTANCE, LENS, markIn, morph, ring, sideOn, zeroIn } from "../poses";
import { RingMesh } from "../ring-mesh";
import type { Studio } from "../studio";
import type { Frame, SceneView } from "../types";

/* Seconds. The mark is finished at INTRO; the visitor can scroll at any time. */
const PULL_BACK = 1.5;
const INTRO = 4.1;

/* Parts of the scroll. */
const DIVE_END = 0.24;
const ARRIVE = 0.72;
const TURN = [0.76, 0.93] as const;

const TUNNEL = 9;
/* The one small orange ring among the white ones. */
const ACCENT = 5;
const TUNNEL_LENGTH = 9800;

const halfAngle = (degrees: number) => Math.tan((degrees / 2) * (Math.PI / 180));

export function createOpening(studio: Studio): SceneView {
  const { palette } = studio;
  const { scene, camera, wall } = studio.createSet();
  const mark = new MarkMesh(palette);
  scene.add(mark);

  /* The hole of the big zero opens onto a dark world. Everything in there is
     only drawn where the portal is, until we are through. */
  const portal = new Mesh(
    new CircleGeometry(1, 128),
    new MeshBasicMaterial({
      color: palette.ink,
      fog: false,
      transparent: true,
      depthWrite: false,
      stencilWrite: true,
      stencilRef: 1,
      stencilFunc: AlwaysStencilFunc,
      stencilZPass: ReplaceStencilOp,
    }),
  );
  portal.renderOrder = 1;
  scene.add(portal);

  const inside = Array.from({ length: TUNNEL + 1 }, (_, i) => {
    const mesh = new RingMesh(i === ACCENT ? palette.signal : palette.white, false);
    Object.assign(mesh.material, {
      transparent: true,
      stencilWrite: true,
      stencilRef: 1,
      stencilFunc: EqualStencilFunc,
    });
    mesh.renderOrder = 2;
    scene.add(mesh);
    return mesh;
  });
  const zero = inside[TUNNEL];

  const fog = new Fog(palette.ink, DISTANCE * 1.05, DISTANCE * 2.3);
  scene.fog = fog;
  for (const m of Object.values(mark.rings)) m.material.fog = false;
  wall.material.fog = false;

  const style: Record<string, string> = {};
  let clock = 0;
  let sinceFlick = 0;

  const pose = ({ progress, width, spots, dt, pointer }: Frame) => {
    const aspect = width / 1000;
    const home = markIn(spots.hero, 1);
    const centre: Box = { x: 0, y: 10, w: width * 0.82, h: 800 };
    const wide: Box = { x: 0, y: 40, w: Math.min(width * 0.86, 1500), h: 620 };

    const playing = clock < INTRO;
    if (playing) clock += dt * (progress > 0.002 ? 4 : 1);

    /* The mark: 0, 1, 100, IQ. */
    const stage =
      span(clock, 1.05, 1.95) + span(clock, 1.95, 2.95) + span(clock, 3.0, INTRO);
    const now = morph(stage, { zero: zeroIn(centre), hundred: wide, iq: spots.hero });
    const hit = clock - (INTRO - 0.12);
    if (hit > 0 && hit < 1) {
      /* The small zero lands, and the others feel it. */
      const shake = Math.exp(-hit * 6) * Math.sin(hit * 26) * 9;
      now.one.x -= shake;
      if (now.big) now.big.x -= shake * 0.7;
    }

    const dive = span(progress, 0, DIVE_END);
    const calm = clock >= INTRO && dive === 0;
    let moving = mark.react(calm ? pointer : null, dt);
    if (calm) {
      /* At rest, the small zero turns over now and then. */
      sinceFlick += dt;
      if (sinceFlick > 6) {
        sinceFlick = 0;
        mark.rings.small.flick();
        moving = true;
      }
    }
    mark.pose(now);

    /* The camera. First out of the zero, then on scroll back in and through. */
    const q = home.big;
    const hole = 76 * q.scale;
    const back = 39 * q.scale;
    const diagonal = halfAngle(LENS) * Math.hypot(aspect, 1);
    const door = (hole * 0.93) / diagonal - back;

    const first = zeroIn(centre);
    const start = (76 * first.scale * 0.9) / diagonal;
    const pull = 1 - (1 - span(clock, 0, PULL_BACK)) ** 3.4;

    const through = progress > DIVE_END;
    const fly = span(progress, DIVE_END, ARRIVE);
    const end = door - TUNNEL_LENGTH;
    camera.fov = LENS + 42 * hump(fly) ** 0.8;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();

    if (through) {
      camera.position.set(q.x, q.y, mix(door, end, easeOutSoft(fly)));
      camera.rotation.z = 0.5 * hump(fly) * (1 - fly);
    } else {
      const k = span(dive, 0.12, 1) ** 2.3;
      camera.position.set(
        mix(0, q.x, k),
        mix(mix(first.y, 0, pull), q.y, k),
        mix(mix(start, DISTANCE, pull), door, k),
      );
      camera.rotation.z = 0;
    }

    /* The portal opens only once the mark is home, so it never shows out of place. */
    const open = easeInOut(span(dive, 0, 0.42)) * (clock >= INTRO ? 1 : 0);
    portal.visible = !through && open > 0;
    portal.position.set(q.x, q.y, -back);
    portal.scale.setScalar(Math.max(0.001, (hole + 4 * q.scale) * open));
    style["background-color"] = through ? "var(--color-ink)" : "var(--color-fog)";
    mark.visible = !through;
    wall.visible = !through;

    /* The dark world: each ring is a one from afar and a zero as we pass. */
    for (const [i, mesh] of inside.entries()) {
      mesh.material.stencilFunc = through ? AlwaysStencilFunc : EqualStencilFunc;
      if (mesh === zero) continue;
      const z = door - 2400 - (i / TUNNEL) ** 0.8 * (TUNNEL_LENGTH - 2400);
      const near = span(camera.position.z - z, 2900, 700);
      const side = i % 2 ? 1 : -1;
      mesh.pose(
        (portal.visible || through) && camera.position.z > z - 100
          ? ring({
              x: q.x + (i === ACCENT ? 150 : side * 46),
              y: q.y + (i % 3) * 34 - 34,
              z,
              scale: i === ACCENT ? 0.8 : 3.5 + (i % 3) * 0.5,
              ry: side * (Math.PI / 2) * (1 - easeInOut(near)),
              rx: 0.16 * side * (1 - near),
              hole: 104,
              depth: 40,
            })
          : null,
      );
    }

    /* The last ring is the zero of the next section. It turns, and it is a one. */
    const about = spots.about;
    const turned = easeInOut(span(progress, TURN[0], TURN[1]));
    const calmInside = progress > ARRIVE;
    const under = calmInside && pointer !== null && zero.covers(pointer.x + q.x, pointer.y + q.y);
    if (under) zero.flick();
    if (zero.settle(dt)) moving = true;
    const last = zeroIn(about);
    zero.pose(
      portal.visible || through
        ? {
            ...last,
            x: q.x + last.x,
            y: q.y + last.y,
            z: end - DISTANCE,
            ry: mix(-0.35 * (1 - clamp(fly * 1.2)), sideOn(last.x) + Math.PI, turned),
          }
        : null,
    );

    return playing || hit < 1 || moving;
  };

  return {
    style,
    isPlaying: () => clock < INTRO,
    update: (frame) => {
      const more = pose(frame);
      /* Stay awake at rest on the first screen, for the small zero. */
      return more || frame.progress < 0.002;
    },
    render: (target) => studio.render(scene, camera, target),
  };
}
