import { clamp, damp, span } from "./math";
import { readColor } from "./palette";
import type { Box } from "./poses";
import { createContact } from "./scenes/contact";
import { createOpening } from "./scenes/opening";
import { createPeople } from "./scenes/people";
import { type AppImages, createPhone, TOUR } from "./scenes/phone";
import { createStack } from "./stack";
import { createStudio, type Studio } from "./studio";
import type { Pointer, SceneView } from "./types";

export type StageImages = {
  /** By the section's `data-app`. */
  apps: Partial<Record<string, AppImages>>;
  /** In the order of the page. Without a photo the ring stays open. */
  founders: (string | undefined)[];
};

type Recipe = {
  /** Too slow to build while the visitor scrolls, so it is built at the start. */
  early?: boolean;
  create: (studio: Studio, images: StageImages, wake: () => void, el: HTMLElement) => SceneView;
  /** Which `data-step` is showing. */
  step?: (progress: number, count: number) => number;
};

const RECIPES: Record<string, Recipe> = {
  opening: { create: createOpening, step: (p) => (p < 0.12 ? 0 : p > 0.68 ? 1 : -1) },
  phone: {
    early: true,
    create: (studio, { apps }, wake, el) => {
      const app = apps[el.dataset.app ?? ""];
      if (!app) throw new Error("An app section needs its screens");
      return createPhone(studio, app, readColor("--app", el), wake);
    },
    /* The steps are: arrival, one for each screen, finale. */
    step: (p, count) => {
      if (p < TOUR.from - 0.03) return 0;
      if (p > TOUR.to + 0.01) return count - 1;
      const screens = count - 2;
      const at = clamp((p - TOUR.from) / (TOUR.to - TOUR.from)) * screens;
      return 1 + Math.min(screens - 1, Math.floor(at + 0.15));
    },
  },
  people: { create: (studio, { founders }, wake) => createPeople(studio, founders, wake) },
  contact: { create: createContact },
};

type Section = {
  el: HTMLElement;
  pin: HTMLElement;
  canvas: HTMLCanvasElement;
  target: CanvasRenderingContext2D;
  recipe: Recipe;
  view: SceneView | null;
  steps: HTMLElement[];
  step: number;
  spots: Record<string, Box>;
  awake: boolean;
};

const MAX_SHARPNESS = 2;

/** The place the address points to, if the page is resting on it. */
function restingAnchor() {
  const anchor = location.hash && document.getElementById(location.hash.slice(1));
  if (!anchor) return null;
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  return atEnd || Math.abs(anchor.getBoundingClientRect().top) < 4 ? anchor : null;
}

/** Starts the whole moving layer. Returns a function that stops it. Throws without WebGL. */
export function startStage(images: StageImages): () => void {
  const studio = createStudio();
  const root = document.documentElement;
  /* Motion makes the page longer, so a link from another page has to land again. */
  const anchor = restingAnchor();
  root.classList.add("motion", "settling");

  const stop = new AbortController();
  const { signal } = stop;
  const stack = createStack();
  let request = 0;

  const sections: Section[] = [...document.querySelectorAll<HTMLElement>("[data-scene]")].map(
    (el) => {
      const canvas = el.querySelector("canvas");
      const target = canvas?.getContext("2d");
      if (!canvas || !target) throw new Error("A scene needs a canvas");
      return {
        el,
        canvas,
        target,
        pin: el.querySelector<HTMLElement>("[data-pin]") ?? el,
        recipe: RECIPES[el.dataset.scene ?? ""],
        view: null,
        steps: [...el.querySelectorAll<HTMLElement>("[data-step]")],
        step: -2,
        spots: {},
        awake: true,
      };
    },
  );

  let sharpness = Math.min(devicePixelRatio, MAX_SHARPNESS);
  let soft = scrollY;
  let last = 0;
  let slow = 0;
  let mouse: { x: number; y: number } | null = null;

  const wake = () => {
    for (const s of sections) s.awake = true;
    request ||= requestAnimationFrame(frame);
  };

  const measure = () => {
    stack.measure();
    for (const s of sections) {
      const r = s.canvas.getBoundingClientRect();
      if (!r.height) continue;
      const unit = 1000 / r.height;
      s.canvas.width = Math.round(r.width * sharpness);
      s.canvas.height = Math.round(r.height * sharpness);
      s.spots = {};
      for (const spot of s.el.querySelectorAll<HTMLElement>("[data-spot]")) {
        const b = spot.getBoundingClientRect();
        s.spots[spot.dataset.spot ?? ""] = {
          x: (b.left + b.width / 2 - r.left - r.width / 2) * unit,
          y: (r.top + r.height / 2 - b.top - b.height / 2) * unit,
          w: b.width * unit,
          h: b.height * unit,
        };
      }
    }
    stack.update(scrollY);
    wake();
  };

  const pointerOver = (s: Section): Pointer | null => {
    if (!mouse) return null;
    const r = s.canvas.getBoundingClientRect();
    const nx = ((mouse.x - r.left) / r.width) * 2 - 1;
    const ny = 1 - ((mouse.y - r.top) / r.height) * 2;
    if (Math.abs(nx) > 1 || Math.abs(ny) > 1) return null;
    return { nx, ny, x: (nx * 500 * r.width) / r.height, y: ny * 500 };
  };

  const showStep = (s: Section, step: number) => {
    if (step === s.step) return;
    s.step = step;
    s.pin.dataset.at = String(step);
    s.steps.forEach((el, i) => el.toggleAttribute("data-on", i === step));
  };

  const drawSection = (s: Section, dt: number) => {
    const range = stack.range(s.el);
    const inView = soft + stack.height > range.top && soft < range.gone;
    const near = soft + stack.height * 2.2 > range.top && soft < range.gone + stack.height;
    if ((near || s.recipe.early) && !s.view) s.view = s.recipe.create(studio, images, wake, s.el);
    if (!inView || !s.view) return false;

    const progress = span(soft, range.top, range.top + range.length);
    if (s.recipe.step) showStep(s, s.recipe.step(progress, s.steps.length));
    s.awake = s.view.update({
      progress,
      entered: span(soft + stack.height, range.top, range.top + stack.height),
      dt,
      width: (s.canvas.width / s.canvas.height) * 1000,
      spots: s.spots,
      pointer: pointerOver(s),
    });
    for (const [name, value] of Object.entries(s.view.style ?? {})) {
      s.pin.style.setProperty(name, value);
    }
    if (s.view.isPlaying) s.pin.toggleAttribute("data-playing", s.view.isPlaying());
    s.view.render(s.target);
    return s.awake;
  };

  function frame(now: number) {
    request = 0;
    const gap = (now - last) / 1000;
    const dt = Math.min(0.05, last ? gap : 0.016);
    last = now;

    const before = soft;
    soft = damp(soft, scrollY, 11, dt);
    if (Math.abs(soft - scrollY) < 0.3) soft = scrollY;
    const scrolling = soft !== before;

    let busy = soft !== scrollY;
    for (const s of sections) {
      if (scrolling || s.awake) busy = drawSection(s, dt) || busy;
    }

    /* A slow device gets a softer picture instead of a slow one. */
    if (gap < 0.2) slow = gap > 0.026 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 24 && sharpness > 1) {
      slow = 0;
      sharpness = Math.max(1, sharpness * 0.75);
      measure();
    }

    if (busy) request ||= requestAnimationFrame(frame);
    else last = 0;
  }

  addEventListener(
    "scroll",
    () => {
      stack.update(scrollY);
      wake();
    },
    { passive: true, signal },
  );
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      mouse = { x: e.clientX, y: e.clientY };
      wake();
    },
    { passive: true, signal },
  );
  root.addEventListener(
    "pointerleave",
    () => {
      mouse = null;
      wake();
    },
    { signal },
  );
  /* The keyboard can reach a link that is still under another section. */
  addEventListener("focusin", (e) => stack.reveal(e.target as HTMLElement), { signal });

  const turns = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.toggleAttribute("data-in", e.isIntersecting);
    },
    { rootMargin: "0px 0px -12% 0px" },
  );
  for (const el of document.querySelectorAll("[data-turn]")) turns.observe(el);

  const resize = new ResizeObserver(measure);
  for (const el of stack.elements) resize.observe(el);
  document.fonts.ready.then(() => !signal.aborted && measure());
  measure();
  anchor?.scrollIntoView({ behavior: "instant" });
  /* Everything takes its first place at once, without a transition. */
  setTimeout(() => root.classList.remove("settling"), 120);

  return () => {
    stop.abort();
    cancelAnimationFrame(request);
    resize.disconnect();
    turns.disconnect();
    stack.reset();
    studio.dispose();
    root.classList.remove("motion", "settling");
  };
}
