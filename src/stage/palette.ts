import { Color, SRGBColorSpace } from "three";

/* The 3D layer reads the brand colours from the design tokens. */
const read = (token: string) =>
  new Color().setStyle(
    getComputedStyle(document.documentElement).getPropertyValue(token).trim(),
    SRGBColorSpace,
  );

export type Palette = ReturnType<typeof readPalette>;

export const readPalette = () => ({
  white: read("--color-white"),
  ink: read("--color-ink"),
  signal: read("--color-signal"),
  lime: read("--color-lime"),
});
