import { easeOut, span } from "../math";
import { type Box, ring, sideOn } from "../poses";
import { MarkMesh } from "../mark-mesh";
import type { Studio } from "../studio";
import type { SceneView } from "../types";

/** One company, two founders: a one and two zeros. */
export function createPeople(studio: Studio): SceneView {
  const { scene, camera } = studio.createSet();
  const mark = new MarkMesh(studio.palette);
  scene.add(mark);

  return {
    update({ entered, width, spots, pointer, dt }) {
      camera.aspect = width / 1000;
      camera.updateProjectionMatrix();
      const { company, founder0, founder1 } = spots;
      const scale = Math.min(founder0.w, founder0.h) / 300;
      const place = (box: Box, half: number, order: number) => {
        const k = easeOut(span(entered, 0.25 + order * 0.13, 0.72 + order * 0.13));
        const x = box.x - box.w / 2 + half * scale;
        return { x: x + (1 - k) * (width * 0.35), y: box.y, scale, turn: (1 - k) * 2.4 };
      };
      const a = place(company, 39, 0);
      const b = place(founder0, 150, 1);
      const c = place(founder1, 150, 2);
      const moving = mark.react(pointer, dt, 0.8);
      mark.pose({
        one: ring({ ...a, ry: sideOn(a.x) + a.turn }),
        big: ring({ ...b, ry: b.turn }),
        small: ring({ ...c, ry: c.turn }),
        tuck: 0,
      });
      return moving;
    },
    render: (target) => studio.render(scene, camera, target),
  };
}
