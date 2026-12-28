import { site } from "@/content/site";
import { Layer, SceneCanvas } from "../layer";
import { LimeRing } from "../lime-ring";
import { Logo } from "../logo";
import { Phone } from "../phone";

export function Eshtraky() {
  const { name, text, madeBy, screens, crowd } = site.eshtraky;
  const made = (
    <p className="flex items-end gap-3 text-small whitespace-nowrap">
      {madeBy}
      <Logo zero="same" className="mb-1 h-auto w-36" />
    </p>
  );
  return (
    <Layer tone="light lime@0.9" className="bg-white">
      <section data-scene="phone" className="motion:h-[480lvh]">
        <div data-pin className="phone-pin pin">
          <div className="lime-flood" aria-hidden="true" />
          <p data-step className="app-name motion-only" aria-hidden="true">
            {name}
          </p>
          <SceneCanvas />

          <div className="motion:absolute motion:inset-x-0 motion:top-0 motion:grid motion:h-svh motion:grid-rows-[auto_1fr_auto] motion:gap-2 motion:px-side motion:pt-20 motion:pb-7 wide:motion:grid-cols-[1fr_1.5fr_1fr] wide:motion:grid-rows-1 wide:motion:items-center wide:motion:gap-gap wide:motion:py-12">
            <div className="app-intro grid items-center gap-gap px-side pt-air motion:block motion:p-0 wide:grid-cols-[1fr_1.5fr_1fr]">
              <div>
                <h2 className="title">{name}</h2>
                <p className="mt-5 max-w-[44ch] text-steel motion:mt-2 wide:motion:mt-5">{text}</p>
                <div className="mt-6 motion:hidden wide:motion:block">{made}</div>
              </div>
              <div className="flat-only relative mx-auto w-full max-w-[32rem] pb-[9%]">
                <LimeRing half="back" className="absolute inset-x-0 bottom-0 w-full" />
                <Phone
                  image={crowd[0]}
                  alt=""
                  sizes="(min-width: 901px) 20vw, 55vw"
                  className="relative mx-auto w-[56%]"
                />
                <LimeRing half="front" className="absolute inset-x-0 bottom-0 w-full" />
              </div>
            </div>
            <div data-spot="phone" className="motion-only h-full wide:h-[84svh]" />
            <ul className="screens grid gap-12 px-side py-air motion:p-0 wide:grid-cols-3 wide:gap-gap">
              {screens.map((screen) => (
                <li
                  key={screen.title}
                  data-step
                  className="screen grid grid-cols-[2fr_3fr] items-center gap-6 motion:block wide:grid-cols-1 wide:content-start"
                >
                  <Phone
                    image={screen.image}
                    alt={screen.alt}
                    sizes="(min-width: 901px) 26vw, 40vw"
                    className="flat-only"
                  />
                  <div>
                    <h3 className="subhead">{screen.title}</h3>
                    <p className="mt-3 max-w-[44ch] text-steel motion:mt-1 wide:motion:mt-3">
                      {screen.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div data-step className="app-made motion-only">
            {made}
          </div>
        </div>
      </section>
    </Layer>
  );
}
