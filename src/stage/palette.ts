import { Color, SRGBColorSpace } from "three";

/* The 3D layer reads the brand colours from the design tokens. */
export const readColor = (token: string, from: Element = document.documentElement) =>
  new Color().setStyle(
    getComputedStyle(from).getPropertyValue(token).trim(),
    SRGBColorSpace,
  );

export type Palette = ReturnType<typeof readPalette>;

export const readPalette = () => ({
  white: readColor("--color-white"),
  ink: readColor("--color-ink"),
  signal: readColor("--color-signal"),
});
