import { site } from "@/content/site";
import { Layer, SceneCanvas } from "../layer";
import { Shape } from "../shape";
import { Turning } from "../turning";

export function Services() {
  const { title, items, steps } = site.services;
  return (
    <Layer tone="light" solidNav className="bg-fog">
      <section>
        <div className="px-side pt-air">
          <h2 data-turn className="headline max-w-[14ch]">
            <Turning text={title} />
          </h2>
          <div className="mt-[clamp(3rem,9vh,6rem)] grid gap-4 wide:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.title}
                className="ink-hover flex min-h-[clamp(16rem,44vh,30rem)] flex-col justify-between bg-white p-[clamp(1.5rem,3vw,3.5rem)]"
              >
                <h3 className="title">{item.title}</h3>
                <p className="mt-10 max-w-[38ch] text-steel">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-scene="steps" className="motion:h-[440lvh]">
          <div data-pin className="pin">
            <SceneCanvas />
            <div className="motion:absolute motion:inset-x-0 motion:top-0 motion:grid motion:h-svh motion:grid-rows-[1fr_auto] motion:px-side motion:pt-20 motion:pb-8 wide:motion:grid-cols-[1fr_1.5fr] wide:motion:grid-rows-1 wide:motion:items-center wide:motion:gap-gap wide:motion:py-16">
              <div
                data-spot="steps"
                className="hidden h-full motion:block wide:order-last wide:h-[74svh]"
              />
              <ol className="steps grid grid-cols-2 gap-x-6 gap-y-12 px-side py-air motion:block motion:p-0 wide:grid-cols-4 wide:gap-x-[clamp(1.5rem,3.4vw,3.75rem)]">
                {steps.map((step) => (
                  <li key={step.shape} data-step className="step">
                    <Shape
                      kind={step.shape}
                      className="flat-only mb-8 h-[clamp(2.875rem,5.4vw,5.75rem)]"
                    />
                    <h3 className="subhead step-title">{step.title}</h3>
                    <p className="step-text mt-3 max-w-[38ch] motion:mt-0 text-steel">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </Layer>
  );
}
