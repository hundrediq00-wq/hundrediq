import Image from "next/image";
import { site } from "@/content/site";
import { Layer, SceneCanvas } from "../layer";
import { Shape } from "../shape";
import { Turning } from "../turning";

/* On an upright screen each solid stands beside its words, otherwise above them. */
const ENTRY = "grid grid-cols-[auto_1fr] items-center gap-6 wide:block";
const SOLID =
  "relative size-[min(40vw,21svh)] wide:mb-8 wide:size-[clamp(9rem,min(27vw,50svh),40rem)] short:mb-4";

export function People() {
  const { title, company, founders } = site.people;
  return (
    <Layer tone="dark" solidNav className="bg-ink text-white">
      <section
        data-scene="people"
        className="relative grid min-h-lvh content-center overflow-clip px-side py-air short:py-14"
      >
        <SceneCanvas />
        <h2 data-turn className="title relative">
          <Turning text={title} />
        </h2>
        <div className="relative mt-[clamp(2rem,6vh,5rem)] grid gap-6 wide:grid-cols-[0.5fr_1fr_1fr] wide:gap-x-[clamp(1rem,4vw,4.5rem)]">
          <div className={ENTRY}>
            <div data-spot="company" className={`${SOLID} wide:w-full`}>
              <Shape kind="1" className="flat-only h-full" />
            </div>
            <div>
              <h3 className="subhead">{company.title}</h3>
              <p className="mt-1.5 text-fog">{company.text}</p>
            </div>
          </div>
          {founders.map(({ name, role, photo }, i) => (
            <div key={name} className={ENTRY}>
              <div data-spot={`founder${i}`} className={SOLID}>
                {photo ? (
                  <div className="flat-only absolute inset-0 rounded-full bg-white">
                    <Image
                      src={photo}
                      alt=""
                      sizes="(min-width: 901px) 27vw, 40vw"
                      className="absolute inset-[11%] size-[78%] rounded-full"
                    />
                  </div>
                ) : (
                  <Shape kind="0" className="flat-only h-full" />
                )}
              </div>
              <div>
                <h3 className="subhead">{name}</h3>
                <p className="mt-1.5 text-fog">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layer>
  );
}
