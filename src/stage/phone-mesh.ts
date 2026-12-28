import {
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  type Plane,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  type Texture,
  TextureLoader,
} from "three";
import { HALF_PI } from "./math";
import type { Palette } from "./palette";

/* The screens are 1440 by 3120. */
const SCREEN = { w: 284, h: 284 * (3120 / 1440), r: 36 };
const BODY = { w: SCREEN.w + 14, h: SCREEN.h + 14, r: 43 };

export const PHONE_HEIGHT = BODY.h;

function rounded(w: number, h: number, r: number) {
  const x = w / 2;
  const y = h / 2;
  const shape = new Shape();
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.absarc(x - r, -y + r, r, -HALF_PI, 0, false);
  shape.lineTo(x, y - r);
  shape.absarc(x - r, y - r, r, 0, HALF_PI, false);
  shape.lineTo(-x + r, y);
  shape.absarc(-x + r, y - r, r, HALF_PI, Math.PI, false);
  shape.lineTo(-x, -y + r);
  shape.absarc(-x + r, -y + r, r, Math.PI, 1.5 * Math.PI, false);
  return shape;
}

function screenGeometry() {
  const geometry = new ShapeGeometry(rounded(SCREEN.w, SCREEN.h, SCREEN.r), 16);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / SCREEN.w + 0.5, position.getY(i) / SCREEN.h + 0.5);
  }
  return geometry;
}

const extrude = (shape: Shape, depth: number, bevel: number) => {
  const geometry = new ExtrudeGeometry(shape, {
    depth,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: 6,
    curveSegments: 24,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
};

/** Shared parts, so that five phones cost little more than one. */
export function createPhoneParts(palette: Palette, sharpest: number, onLoad: () => void) {
  const loader = new TextureLoader();
  const body = extrude(rounded(BODY.w, BODY.h, BODY.r), 17, 4);
  const camera = extrude(rounded(104, 104, 30), 3, 2);
  const lens = new CylinderGeometry(19, 19, 5, 48).rotateX(HALF_PI);
  const glass = screenGeometry();
  const metal = (roughness: number) =>
    new MeshPhysicalMaterial({
      color: palette.ink,
      roughness,
      metalness: 0.55,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    });

  return {
    load(url: string): Texture {
      const texture = loader.load(url, onLoad);
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = sharpest;
      return texture;
    },
    create(texture: Texture, clip: Plane | null = null) {
      const phone = new Group();
      const shell = new Mesh(body, metal(0.3));
      shell.castShadow = true;
      const screen = new Mesh(glass, new MeshBasicMaterial({ map: texture }));
      screen.position.z = 13;
      const bump = new Mesh(camera, metal(0.4));
      bump.position.set(BODY.w / 2 - 74, BODY.h / 2 - 74, -14);
      phone.add(shell, screen, bump);
      for (const [x, y] of [
        [-22, 22],
        [22, -22],
      ]) {
        const eye = new Mesh(lens, metal(0.08));
        eye.position.set(bump.position.x + x, bump.position.y + y, -19);
        phone.add(eye);
      }
      if (clip) {
        phone.traverse((part) => {
          if (part instanceof Mesh) {
            part.material.clippingPlanes = [clip];
            part.material.clipShadows = true;
          }
        });
      }
      return { phone, screen };
    },
  };
}
