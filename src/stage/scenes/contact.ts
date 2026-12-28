import { MarkMesh } from "../mark-mesh";
import { span } from "../math";
import { morph, zeroIn } from "../poses";
import type { Studio } from "../studio";
import type { SceneView } from "../types";

/** The mark comes together once more, as the orange opens. */
export function createContact(studio: Studio): SceneView {
  const { palette } = studio;
  const { scene, camera } = studio.createSet({ shadow: 0.2 });
  const mark = new MarkMesh(palette, { body: palette.ink, zero: palette.white });
  scene.add(mark);

  return {
    update({ progress, width, spots, pointer, dt }) {
      camera.aspect = width / 1000;
      camera.updateProjectionMatrix();
      const box = spots.contact;
      const moving = mark.react(progress > 0.95 ? pointer : null, dt);
      mark.pose(
        morph(1 + span(progress, 0.1, 0.55) + span(progress, 0.55, 0.97), {
          zero: zeroIn(box),
          hundred: box,
          iq: box,
        }),
      );
      return moving;
    },
    render: (target) => studio.render(scene, camera, target),
  };
}
