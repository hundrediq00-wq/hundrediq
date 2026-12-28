import { type Color, Plane, Vector3 } from "three";
import { clamp, damp, easeInOut, easeOut, glide, hump, mix, settle, span, TAU } from "../math";
import { createPhoneParts, PHONE_HEIGHT } from "../phone-mesh";
import { ring } from "../poses";
import { RingMesh } from "../ring-mesh";
import type { Studio } from "../studio";
import type { SceneView } from "../types";

/* Parts of the scroll: the phone arrives, shows its screens, then the rest join. */
export const TOUR = { from: 0.26, to: 0.79 };
const FINALE = [0.8, 0.96] as const;

/* Lying down, seen a little from above. */
const FLAT = -1.24;

/* Where the other phones stand in the finale: sideways, up, back, and turned. */
const CROWD = [
  { x: -1.12, y: 26, z: -70, turn: 0.42 },
  { x: 1.12, y: 26, z: -70, turn: -0.42 },
  { x: 2.12, y: 62, z: -120, turn: -0.62 },
  { x: -2.12, y: 62, z: -120, turn: 0.62 },
] as const;

export type AppImages = { screens: string[]; crowd: string[]; scanned: number };

export function createPhone(
  studio: Studio,
  { screens, crowd, scanned }: AppImages,
  color: Color,
  wake: () => void,
): SceneView {
  const { palette } = studio;
  const { scene, camera } = studio.createSet();
  const parts = createPhoneParts(studio, wake);
  const textures = screens.map(parts.load);
  const floor = new Plane(new Vector3(0, 1, 0), 0);
  const { phone, screen } = parts.create(textures[0], floor);
  scene.add(phone);

  const others = CROWD.slice(0, crowd.length).map((place, i) => {
    const { phone: other } = parts.create(parts.load(crowd[i]), floor);
    scene.add(other);
    return { place, other };
  });

  const halo = new RingMesh(color);
  scene.add(halo);
  studio.rehearse(scene, camera);

  const style: Record<string, string> = {};
  /* Which screen faces us. In between, the phone is turning. Before the first one it is at -1. */
  const facing = { value: -1, speed: 0 };
  let leanX = 0;
  let leanY = 0;

  return {
    style,
    update({ progress, entered, width, spots, pointer, dt }) {
      camera.aspect = width / 1000;
      camera.updateProjectionMatrix();
      const box = spots.phone;
      const narrow = width < 900;
      const k = Math.min(box.h / 830, box.w / (narrow ? 600 : 520));

      /* The ring falls in as a zero, then lies down. The phone rises out of it. */
      const fall = easeOut(span(entered, 0.35, 1));
      const lie = easeInOut(span(progress, 0.01, 0.13));
      const rise = span(progress, 0.08, 0.24);
      const top = 72 * k;
      const ground = box.y + top - 285 * k;

      /* The scroll picks the screen. The turn then plays at its own pace, so it stays
         smooth however the visitor scrolls. */
      const count = textures.length;
      const at = clamp((progress - TOUR.from) / (TOUR.to - TOUR.from)) * count;
      const index = Math.min(count - 1, Math.floor(at));
      const next = rise < 0.3 ? -1 : Math.min(count - 1, Math.floor(at + 0.15));
      if (rise === 0 || progress >= FINALE[1]) Object.assign(facing, { value: next, speed: 0 });
      glide(facing, next, 6.5, dt);
      const turning = Math.abs(next - facing.value) + Math.abs(facing.speed) > 0.001;
      const from = Math.floor(facing.value);
      const shown = textures[Math.max(0, Math.round(facing.value))];
      if (screen.material.map !== shown) screen.material.map = shown;

      const finale = easeInOut(span(progress, FINALE[0], FINALE[1]));
      const lean = (i: number) => (i % 2 ? 1 : -1) * 0.3;
      const yaw = mix(lean(from), lean(from + 1), facing.value - from) * (1 - finale);
      const drift = 0.12 * (at - facing.value - 0.35) * (1 - finale);

      const toX = pointer ? -pointer.ny * 0.12 : 0;
      const toY = pointer ? pointer.nx * 0.24 : 0;
      const moving = Math.abs(toX - leanX) + Math.abs(toY - leanY) > 0.001;
      leanX = damp(leanX, toX, 4, dt);
      leanY = damp(leanY, toY, 4, dt);

      const size = k * (1 - 0.23 * finale);
      const sink = 125 * finale;
      const y = box.y + top - (1 - settle(rise)) * PHONE_HEIGHT * 1.02 * k - sink;
      phone.visible = rise > 0;
      phone.position.set(box.x, y, 0);
      phone.rotation.set(leanX, yaw + drift + leanY + facing.value * TAU, 0);
      phone.scale.setScalar(size);
      /* The floor hides the phone only while it is still coming up. */
      floor.constant = rise < 1 ? -(ground - 42 * k) : 1e5;

      /* The ring climbs the phone once, to scan a code. */
      const scanning = index === scanned && finale === 0 ? hump(span(at - index, 0.05, 0.8)) : 0;
      const climb = scanning * 470 * k;
      const stand = 1 - lie;
      halo.settle(dt);
      halo.pose(
        ring({
          x: box.x,
          y: mix(ground + climb, box.y, stand) + (1 - fall) * 1100 - sink,
          z: 0,
          scale: mix(1.95 * k, Math.min(box.w, box.h) / 330, stand) * (1 + 3.4 * finale),
          rx: mix(FLAT, 0, stand) - (1 - fall) * 2,
          ry: leanY * 0.5,
          hole: mix(108, 88, stand),
          depth: mix(mix(46, 70, stand), 12, finale),
        }),
      );
      halo.material.color.lerpColors(color, palette.ink, span(finale, 0.05, 0.5));

      /* The app's colour spreads from the ring over the whole screen. */
      style["--flood"] = finale
        ? `circle(${(finale * Math.hypot(width, 1000) * 1.2) / 10}lvh at ${(box.x / width + 0.5) * 100}% ${50 - ground / 10}%)`
        : "circle(0)";

      for (const [i, { place, other }] of others.entries()) {
        const out = settle(span(progress, FINALE[0] + 0.02 + i * 0.012, FINALE[1] + i * 0.012));
        other.visible = finale > 0.02;
        const reach = place.x * 300 * size * (narrow ? 0.78 : 1);
        other.position.set(
          box.x + reach * out,
          box.y + top + place.y * k * out - sink,
          place.z * k - 30,
        );
        other.rotation.set(leanX, place.turn * out + leanY, 0);
        other.scale.setScalar(size * 0.92);
      }
      return moving || turning;
    },
    render: (target) => studio.render(scene, camera, target),
  };
}
