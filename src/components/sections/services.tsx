import { site } from "@/content/site";
import { Layer } from "../layer";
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
                className="ink-hover flex min-h-52 wide:min-h-[clamp(16rem,44vh,30rem)] flex-col justify-between bg-white p-[clamp(1.5rem,3vw,3.5rem)]"
              >
                <h3 className="title">{item.title}</h3>
                <div className="mt-10">
                  <p className="max-w-[38ch] text-steel">{item.text}</p>
                  {/* The whole card is the link. */}
                  <a
                    href={item.path}
                    className="mt-4 inline-block font-bold underline underline-offset-4 after:absolute after:inset-0"
                  >
                    {item.more}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ol className="grid grid-cols-2 gap-x-6 gap-y-12 px-side py-air wide:grid-cols-4 wide:gap-x-[clamp(1.5rem,3.4vw,3.75rem)]">
          {steps.map((step) => (
            <li key={step.shape}>
              <Shape kind={step.shape} className="mb-8 h-[clamp(2.875rem,5.4vw,5.75rem)]" />
              <h3 className="subhead">{step.title}</h3>
              <p className="mt-3 max-w-[38ch] text-steel">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </Layer>
  );
}
