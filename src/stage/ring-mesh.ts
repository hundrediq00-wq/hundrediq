import { type Color, Mesh, MeshPhysicalMaterial } from "three";
import { damp, TAU } from "./math";
import type { RingPose } from "./poses";
import { type Bite, RING_RADIUS, ringGeometry } from "./ring-geometry";

/** A solid ring that can be posed, bitten into, and spun by the visitor. */
export class RingMesh extends Mesh<ReturnType<typeof ringGeometry>, MeshPhysicalMaterial> {
  private shape = "";
  private spin = 0;
  private spinTo = 0;

  constructor(color: Color, castShadow = true) {
    super(
      ringGeometry(76, 78, null),
      new MeshPhysicalMaterial({
        color,
        roughness: 0.34,
        /* Black stays deep: only the edges catch the light. */
        specularIntensity: color.r > 0.5 ? 1 : 0.55,
        clearcoat: color.r > 0.5 ? 0.5 : 0.28,
        clearcoatRoughness: 0.22,
      }),
    );
    this.castShadow = castShadow;
  }

  pose(pose: RingPose | null, bite: Bite | null = null) {
    this.visible = pose !== null && pose.scale > 0.001;
    if (!pose || !this.visible) return;
    const shape = [pose.hole, pose.depth, bite?.x, bite?.y, bite?.radius]
      .map((v) => v?.toFixed(1))
      .join();
    if (shape !== this.shape) {
      this.shape = shape;
      this.geometry.dispose();
      this.geometry = ringGeometry(pose.hole, pose.depth, bite);
    }
    this.position.set(pose.x, pose.y, pose.z);
    this.rotation.set(pose.rx, pose.ry + this.spin, pose.rz);
    this.scale.setScalar(pose.scale);
  }

  /** One full turn, so it always lands where it started. */
  flick(direction: 1 | -1 = 1) {
    if (Math.abs(this.spinTo - this.spin) < 1.2) this.spinTo += TAU * direction;
  }

  /** Returns true while it is still turning. */
  settle(dt: number) {
    this.spin = damp(this.spin, this.spinTo, 3.4, dt);
    if (Math.abs(this.spinTo - this.spin) > 0.001) return true;
    this.spin = this.spinTo = 0;
    return false;
  }

  /** Is this point of the flat picture on the ring? */
  covers(x: number, y: number) {
    return (
      this.visible &&
      Math.hypot(x - this.position.x, y - this.position.y) < RING_RADIUS * this.scale.x
    );
  }
}
