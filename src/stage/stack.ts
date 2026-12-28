import { clamp } from "./math";

type Tone = { name: string; from: number };

type Layer = {
  el: HTMLElement;
  /** Where the layer starts when nothing is pinned, in page pixels. */
  top: number;
  size: number;
  /** "slide" comes up over the one before. "iris" opens on top of it. */
  entrance: string;
  tones: Tone[];
};

/**
 * Sections that pile up. Each layer scrolls through to its end, then stays
 * while the next one comes over it and pushes it back.
 */
export function createStack() {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const layers: Layer[] = [...document.querySelectorAll<HTMLElement>("[data-layer]")].map((el) => ({
    el,
    top: 0,
    size: 0,
    entrance: el.dataset.entrance ?? "slide",
    /* "light dark@0.2" means light first, then dark from a fifth of the way in. */
    tones: (el.dataset.tone ?? "light").split(" ").map((tone) => {
      const [name, from] = tone.split("@");
      return { name, from: Number(from ?? 0) };
    }),
  }));
  let height = innerHeight;
  let lastScroll = scrollY;

  const layerOf = (el: Element) => layers.find((l) => l.el.contains(el));

  return {
    elements: layers.map((l) => l.el),
    get height() {
      return height;
    },

    measure() {
      /* 100lvh, so a phone's address bar can come and go. */
      const pin = document.querySelector<HTMLElement>("[data-pin]");
      height = pin?.offsetHeight ?? innerHeight;
      let top = 0;
      for (const layer of layers) {
        layer.el.style.transform = "";
        layer.size = layer.el.offsetHeight;
        top += parseFloat(getComputedStyle(layer.el).marginTop) || 0;
        layer.top = top;
        top += layer.size;
        layer.el.style.top = `${Math.min(0, height - layer.size)}px`;
        layer.el.style.transformOrigin = `50% ${layer.size - height / 2}px`;
      }
    },

    /** The last layer opens from the middle of this element, in the layer under it. */
    aimIris(target: HTMLElement | null) {
      const layer = target && layerOf(target);
      if (!target || !layer) return;
      const next = layers[layers.indexOf(layer) + 1];
      if (next?.entrance !== "iris") return;
      const a = target.getBoundingClientRect();
      const b = layer.el.getBoundingClientRect();
      const y = a.top + a.height / 2 - b.top - Math.max(0, layer.size - height);
      /* Under a ring drawn from the left edge of its box, as tall as the box. */
      next.el.style.setProperty("--iris-x", `${a.left - b.left + Math.min(a.width, a.height) / 2}px`);
      next.el.style.setProperty("--iris-y", `${y}px`);
    },

    /** The part of the page in which a scene inside a layer plays. */
    range(scene: HTMLElement) {
      const layer = layerOf(scene) ?? layers[0];
      const next = layers[layers.indexOf(layer) + 1];
      const offset = scene === layer.el ? 0 : offsetWithin(scene, layer.el);
      return {
        top: layer.top + offset,
        length: Math.max(1, scene.offsetHeight - height),
        /* From here on, the next layer hides it completely. */
        gone: next ? next.top + (next.entrance === "iris" ? height : 0) : Infinity,
      };
    },

    update(scroll: number) {
      for (const [i, layer] of layers.entries()) {
        const next = layers[i + 1];
        const covered =
          next?.entrance === "slide" ? clamp((scroll + height - next.top) / height) : 0;
        layer.el.style.transform = covered
          ? `translateY(${-0.12 * height * covered}px) scale(${1 - 0.1 * covered})`
          : "";
        layer.el.style.setProperty("--covered", covered.toFixed(3));

        if (layer.entrance === "iris") {
          const open = clamp((scroll - layer.top) / (layer.size - height));
          layer.el.style.setProperty("--open", (clamp(open / 0.62) ** 2).toFixed(4));
        }
      }

      if (!nav) return;
      const line = scroll + 40;
      const under = layers.findLast(
        (l) => l.top <= line && (l.entrance !== "iris" || scroll > l.top + height * 0.6),
      );
      const layer = under ?? layers[0];
      const at = (scroll - layer.top) / Math.max(1, layer.size - height);
      nav.dataset.tone = layer.tones.findLast((t) => at >= t.from)?.name ?? layer.tones[0].name;
      nav.toggleAttribute("data-solid", layer.el.hasAttribute("data-solid"));
      if (Math.abs(scroll - lastScroll) > 4) {
        nav.toggleAttribute("data-away", scroll > lastScroll && scroll > height * 0.5);
        lastScroll = scroll;
      }
    },

    /** Brings a focused element out from under the layers above it. */
    reveal(el: HTMLElement) {
      const layer = layerOf(el);
      if (!layer) return;
      const next = layers[layers.indexOf(layer) + 1];
      const hidden = next && scrollY + height > next.top + 40;
      if (layer.entrance === "iris") scrollTo({ top: layer.top + layer.size, behavior: "instant" });
      else if (hidden) scrollTo({ top: next.top - height, behavior: "instant" });
    },

    reset() {
      for (const { el } of layers) {
        el.style.top = el.style.transform = el.style.transformOrigin = "";
      }
    },
  };
}

function offsetWithin(el: HTMLElement, layer: HTMLElement) {
  let top = 0;
  for (let at: HTMLElement | null = el; at && at !== layer; at = at.offsetParent as HTMLElement) {
    top += at.offsetTop;
  }
  return top;
}
