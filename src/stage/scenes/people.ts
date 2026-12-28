import { CircleGeometry, Mesh, MeshBasicMaterial, SRGBColorSpace, TextureLoader } from "three";
import { easeOut, span } from "../math";
import { type Box, ring, sideOn } from "../poses";
import { MarkMesh } from "../mark-mesh";
import type { Studio } from "../studio";
import type { SceneView } from "../types";

/* Wider than in the mark, to leave room for a face. */
const HOLE = 118;

/** One company, two founders: a one and two zeros, with the founders inside. */
export function createPeople(
  studio: Studio,
  photos: (string | undefined)[],
  wake: () => void,
): SceneView {
  const { scene, camera } = studio.createSet();
  const mark = new MarkMesh(studio.palette, {
    body: studio.palette.white,
    zero: studio.palette.white,
  });
  scene.add(mark);

  /* A photo rolls in with its ring. After that it stays still while the ring turns. */
  const loader = new TextureLoader();
  const faces = photos.map((url) => {
    if (!url) return null;
    const map = loader.load(url, wake);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = studio.sharpest;
    const face = new Mesh(new CircleGeometry(HOLE - 1, 96), new MeshBasicMaterial({ map }));
    mark.add(face);
    return face;
  });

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
        big: ring({ ...b, ry: b.turn, hole: HOLE }),
        small: ring({ ...c, ry: c.turn, hole: HOLE }),
        tuck: 0,
      });
      for (const [i, { x, y, scale, turn }] of [b, c].entries()) {
        faces[i]?.position.set(x, y, 0);
        faces[i]?.rotation.set(0, turn, 0);
        faces[i]?.scale.setScalar(scale);
      }
      return moving;
    },
    render: (target) => studio.render(scene, camera, target),
  };
}
