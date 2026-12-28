"use client";

import { useEffect } from "react";
import type { StageImages } from "@/stage";

/** Loads the 3D layer after the words. Without it the page is complete and still. */
export function Motion({ images }: { images: StageImages }) {
  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    let gone = false;

    const start = async () => {
      if (still.matches) return root.classList.add("flat");
      try {
        const { startStage } = await import("@/stage");
        if (!gone) stop = startStage(images);
      } catch {
        root.classList.remove("motion");
        root.classList.add("flat");
      }
    };
    const restart = () => {
      stop?.();
      stop = undefined;
      root.classList.remove("flat");
      void start();
    };

    /* The ink on a hovered block spreads from the mouse. */
    const inkFrom = (e: PointerEvent) => {
      const block = e.target instanceof Element && e.target.closest<HTMLElement>(".ink-hover");
      if (!block || (e.relatedTarget instanceof Node && block.contains(e.relatedTarget))) return;
      const r = block.getBoundingClientRect();
      block.style.setProperty("--x", `${e.clientX - r.left}px`);
      block.style.setProperty("--y", `${e.clientY - r.top}px`);
    };

    void start();
    still.addEventListener("change", restart);
    document.addEventListener("pointerover", inkFrom);
    document.addEventListener("pointerout", inkFrom);
    return () => {
      gone = true;
      stop?.();
      still.removeEventListener("change", restart);
      document.removeEventListener("pointerover", inkFrom);
      document.removeEventListener("pointerout", inkFrom);
    };
  }, [images]);

  return null;
}
