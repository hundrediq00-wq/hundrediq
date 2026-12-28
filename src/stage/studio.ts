import {
  AmbientLight,
  Color,
  DirectionalLight,
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShadowMaterial,
  type Texture,
  WebGLRenderer,
} from "three";
import { readPalette, type Palette } from "./palette";
import { DISTANCE, LENS } from "./poses";

/** One renderer for the whole page. Each section gets a copy of its picture. */
export type Studio = {
  palette: Palette;
  sharpest: number;
  /** A lit set with a wall that only catches shadows. */
  createSet: (options?: { shadow?: number; reflect?: number }) => {
    scene: Scene;
    camera: PerspectiveCamera;
    wall: Mesh<PlaneGeometry, ShadowMaterial>;
  };
  /** Sends a picture to the graphics card ahead of time, so that showing it costs nothing. */
  prepare: (texture: Texture) => void;
  /** Draws a set once, out of sight. The first time is slow, so it must not happen mid-scroll. */
  rehearse: (scene: Scene, camera: PerspectiveCamera) => void;
  render: (scene: Scene, camera: PerspectiveCamera, target: CanvasRenderingContext2D) => void;
  dispose: () => void;
};

export function createStudio(): Studio {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, stencil: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.localClippingEnabled = true;
  renderer.setPixelRatio(1);

  const palette = readPalette();
  const reflections = photographLights(renderer);
  let width = 0;
  let height = 0;

  /* One at a time, with room for a few frames in between. */
  const waiting: Texture[] = [];
  let timer = 0;
  const prepareNext = () => {
    const texture = waiting.shift();
    if (texture) renderer.initTexture(texture);
    timer = waiting.length ? window.setTimeout(prepareNext, 60) : 0;
  };

  return {
    palette,
    sharpest: renderer.capabilities.getMaxAnisotropy(),

    createSet({ shadow = 0.14, reflect = 0.24 } = {}) {
      const scene = new Scene();
      scene.environment = reflections;
      scene.environmentIntensity = reflect;
      scene.add(new AmbientLight(0xffffff, 1.35));

      const sun = new DirectionalLight(0xffffff, 1.7);
      sun.position.set(-620, 1150, 2200);
      sun.castShadow = true;
      Object.assign(sun.shadow.camera, {
        left: -1700,
        right: 1700,
        top: 1100,
        bottom: -1100,
        near: 200,
        far: 5000,
      });
      sun.shadow.mapSize.set(2048, 2048);
      sun.shadow.radius = 7;
      sun.shadow.bias = -0.0006;
      sun.shadow.normalBias = 2;
      scene.add(sun);

      const wall = new Mesh(
        new PlaneGeometry(9000, 5000),
        new ShadowMaterial({ opacity: shadow, depthWrite: false }),
      );
      wall.position.z = -190;
      wall.receiveShadow = true;
      scene.add(wall);

      const camera = new PerspectiveCamera(LENS, 1, 4, 24000);
      camera.position.z = DISTANCE;
      return { scene, camera, wall };
    },

    prepare(texture) {
      waiting.push(texture);
      timer ||= window.setTimeout(prepareNext, 60);
    },

    rehearse(scene, camera) {
      renderer.setViewport(0, 0, 1, 1);
      renderer.setScissor(0, 0, 1, 1);
      renderer.setScissorTest(true);
      renderer.render(scene, camera);
    },

    render(scene, camera, target) {
      const { width: w, height: h } = target.canvas;
      if (w > width || h > height) {
        width = Math.max(width, w);
        height = Math.max(height, h);
        renderer.setSize(width, height, false);
      }
      renderer.setViewport(0, 0, w, h);
      renderer.setScissor(0, 0, w, h);
      renderer.setScissorTest(true);
      renderer.render(scene, camera);
      target.clearRect(0, 0, w, h);
      target.drawImage(renderer.domElement, 0, height - h, w, h, 0, 0, w, h);
    },

    dispose() {
      clearTimeout(timer);
      reflections.dispose();
      renderer.dispose();
    },
  };
}

/** A dark room with a few soft light panels, used only for reflections. */
function photographLights(renderer: WebGLRenderer): Texture {
  const room = new Scene();
  room.background = new Color(0.16, 0.16, 0.17);
  const panels = [
    { at: [0, 9, 3], size: [9, 5], power: 5 },
    { at: [-10, 2, 5], size: [3, 9], power: 4 },
    { at: [10, 3, 2], size: [2, 10], power: 3 },
    { at: [0, -3, 11], size: [12, 1.2], power: 1.2 },
  ] as const;
  for (const { at, size, power } of panels) {
    const panel = new Mesh(
      new PlaneGeometry(size[0], size[1]),
      new MeshBasicMaterial({ color: new Color(power, power, power), side: DoubleSide }),
    );
    panel.position.set(at[0], at[1], at[2]);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  }
  const generator = new PMREMGenerator(renderer);
  const { texture } = generator.fromScene(room, 0.04);
  generator.dispose();
  return texture;
}
