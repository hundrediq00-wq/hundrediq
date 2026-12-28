import { site } from "@/content/site";
import { Turning } from "../turning";

export function Work() {
  const { title, projects } = site.work;
  return (
    <section className="pb-air">
      <h2 data-turn className="title px-side">
        <Turning text={title} />
      </h2>
      <ul className="mt-[clamp(2rem,6vh,4rem)] border-t border-line">
        {projects.map(({ title: name, status, text, href }) => (
          <li
            key={name}
            className="ink-hover grid grid-cols-[1fr_auto] items-baseline gap-x-7 gap-y-2 border-b border-line px-side py-[clamp(1.25rem,3.4vh,2.5rem)] wide:grid-cols-[1.15fr_1fr_8em]"
          >
            <h3 className="title project-name">
              {href ? (
                <a href={href} className="underline-offset-6 hover:underline">
                  {name}
                </a>
              ) : (
                name
              )}
            </h3>
            <p className="max-w-[44ch] text-steel order-last col-span-full wide:order-none wide:col-span-1">
              {text}
            </p>
            <span className="text-end text-small text-steel">{status}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
