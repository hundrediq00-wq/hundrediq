import { site } from "@/content/site";
import { Turning } from "../turning";

export function Making() {
  const { title, facts, note } = site.making;
  return (
    <section className="grid content-center gap-gap px-side py-air motion:min-h-lvh wide:grid-cols-[1fr_1.75fr]">
      <h2 data-turn className="title">
        <Turning text={title} />
      </h2>
      <div>
        <dl className="border-t border-line">
          {facts.map(({ term, detail }) => (
            <div
              key={term}
              className="grid gap-x-7 gap-y-1 border-b border-line py-6 wide:grid-cols-[11em_1fr]"
            >
              <dt className="font-bold">{term}</dt>
              <dd className="max-w-[52ch] text-steel">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 max-w-[52ch] text-small text-steel">{note}</p>
      </div>
    </section>
  );
}
