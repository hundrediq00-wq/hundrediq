import type { Box } from "./poses";

/** The mouse over a scene: in scene units, and from -1 to 1. */
export type Pointer = { x: number; y: number; nx: number; ny: number };

export type Frame = {
  /** How far the visitor has scrolled through this section, from 0 to 1, smoothed. */
  progress: number;
  /** How far the section has come into view, from 0 to 1. */
  entered: number;
  /** Seconds since the last frame. */
  dt: number;
  /** Width of the picture in scene units. It is always 1000 tall. */
  width: number;
  spots: Record<string, Box>;
  pointer: Pointer | null;
};

export type SceneView = {
  /** Custom properties for the section, filled in by `update`. */
  style?: Record<string, string>;
  /** True while something plays by itself, before the visitor scrolls. */
  isPlaying?: () => boolean;
  /** Draws nothing itself: poses the scene. Returns true if it needs another frame. */
  update: (frame: Frame) => boolean;
  render: (target: CanvasRenderingContext2D) => void;
};
