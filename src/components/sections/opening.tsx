import { site } from "@/content/site";
import { Layer, SceneCanvas } from "../layer";
import { Mark } from "../logo";
import { Shape } from "../shape";
import { Turning } from "../turning";

/** The hero and the idea behind it. In motion they are one flight through the ring. */
export function Opening() {
  const { line, hero, about } = site;
  return (
    <Layer tone="light dark@0.26" className="bg-fog">
      <div data-scene="opening" className="motion:h-[340lvh]">
        <div data-pin className="opening-pin pin">
          <SceneCanvas />
          <section
            data-step
            className="hero grid min-h-svh grid-rows-[1fr_auto] gap-10 px-side pt-24 pb-[clamp(2rem,6vh,4.5rem)] motion:absolute motion:inset-x-0 motion:top-0 motion:h-svh short:gap-4 short:pt-16 short:pb-5"
          >
            <div data-spot="hero" className="relative min-h-[34vh] short:min-h-0">
              <Mark className="flat-only absolute inset-0 size-full" />
            </div>
            <div className="hero-words grid items-end gap-4 wide:grid-cols-[1.7fr_1fr] wide:gap-10">
              <h1 className="headline">{line}</h1>
              <p className="max-w-[44ch]">{hero.text}</p>
            </div>
          </section>
          <section
            data-step
            className="about grid min-h-svh content-center items-center gap-gap bg-ink px-side py-air text-white motion:absolute motion:inset-x-0 motion:top-0 motion:h-svh motion:bg-transparent wide:grid-cols-[1.15fr_1fr] short:py-10"
          >
            <div>
              <h2 className="title">
                <Turning text={about.title} />
              </h2>
              <p className="late mt-7 max-w-[44ch] text-fog">{about.text}</p>
            </div>
            <div
              data-spot="about"
              className="order-first motion:h-[clamp(11rem,38svh,34rem)] wide:order-none wide:motion:h-[56svh]"
            >
              <div className="flat-only flex gap-[12%] wide:justify-end">
                <Shape kind="0" className="h-[clamp(9rem,24vw,30rem)]" />
                <Shape kind="1" className="h-[clamp(9rem,24vw,30rem)]" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layer>
  );
}
