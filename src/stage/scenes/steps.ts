import { MarkMesh } from "../mark-mesh";
import { span } from "../math";
import { type Box, morph, zeroIn } from "../poses";
import type { Studio } from "../studio";
import type { SceneView } from "../types";

/** Four steps on one path: 0, 1, 100, IQ. */
export function createSteps(studio: Studio): SceneView {
  const { scene, camera } = studio.createSet();
  const mark = new MarkMesh(studio.palette);
  scene.add(mark);

  return {
    update({ progress, entered, width, spots, pointer, dt }) {
      camera.aspect = width / 1000;
      camera.updateProjectionMatrix();
      const box = spots.steps;
      const small: Box = { ...box, w: box.w * 0.8, h: box.h * 0.8 };
      const stage =
        span(progress, 0.14, 0.32) + span(progress, 0.4, 0.58) + span(progress, 0.66, 0.84);
      const moving = mark.react(pointer, dt);
      const pose = morph(stage, { zero: zeroIn(small), hundred: box, iq: small });
      /* The zero rolls in from the edge as the section arrives. */
      const away = (1 - span(entered, 0.35, 1)) ** 2;
      if (stage === 0) {
        pose.one.x += away * width * 0.6;
        pose.one.ry += away * 3;
      }
      mark.pose(pose);
      return moving;
    },
    render: (target) => studio.render(scene, camera, target),
  };
}
