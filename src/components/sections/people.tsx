import Image from "next/image";
import { site } from "@/content/site";
import { Layer, SceneCanvas } from "../layer";
import { Shape } from "../shape";
import { Turning } from "../turning";

const COLUMNS =
  "grid gap-x-[clamp(1rem,4vw,4.5rem)] motion:grid-cols-[0.35fr_1fr_1fr] wide:motion:grid-cols-[0.6fr_1fr_1fr]";
const SHAPE = "h-[clamp(6rem,22vw,26rem)]";

export function People() {
  const { title, company, founders } = site.people;
  return (
    <Layer tone="light" solidNav className="bg-fog">
      <section
        data-scene="people"
        className="relative grid min-h-lvh content-center overflow-clip px-side py-air"
      >
        <h2 data-turn className="title">
          <Turning text={title} />
        </h2>
        {/* The three solids, with room around them for their shadows. */}
        <div className="motion-only relative mt-[clamp(2.5rem,7vh,5rem)] mb-8">
          <SceneCanvas className="-inset-x-side -top-[30%] h-[175%] w-[calc(100%+2*var(--spacing-side))]" />
          <div className={`${COLUMNS} h-[clamp(7rem,27vw,44svh)]`}>
            <div data-spot="company" />
            {founders.map(({ name, photo }, i) => (
              <div key={name} data-spot={`founder${i}`} className="relative">
                {photo && (
                  <Image src={photo} alt={name} fill sizes="35vw" className="object-cover" />
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="relative grid gap-12 wide:grid-cols-[0.6fr_1fr_1fr] wide:gap-x-[clamp(1rem,4vw,4.5rem)] motion:mt-0 mt-12">
          <div>
            <Shape kind="1" className={`flat-only mb-6 ${SHAPE}`} />
            <h3 className="subhead">{company.title}</h3>
            <p className="mt-3 text-steel">{company.text}</p>
          </div>
          {founders.map(({ name, role, text, photo }) => (
            <div key={name}>
              {photo ? (
                <Image
                  src={photo}
                  alt=""
                  sizes="(min-width: 901px) 30vw, 60vw"
                  className={`flat-only mb-6 w-auto object-cover ${SHAPE}`}
                />
              ) : (
                <Shape kind="0" className={`flat-only mb-6 ${SHAPE}`} />
              )}
              <h3 className="subhead">{name}</h3>
              <p className="mt-1.5 font-bold">{role}</p>
              <p className="mt-3 max-w-[44ch] text-steel">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </Layer>
  );
}
