import type { Metadata } from "next";
import type { ServicePage as Content } from "@/content/services";
import { site } from "@/content/site";
import { Nav } from "./nav";
import { Contact } from "./sections/contact";
import { Shape } from "./shape";
import { SkipLink } from "./skip-link";

export const serviceMetadata = ({ meta, path }: Content): Metadata => ({
  ...meta,
  alternates: { canonical: path },
  openGraph: { type: "website", url: path, siteName: site.name, images: "/opengraph-image.png", ...meta },
});

/** A quiet page for one service: no 3D, so it opens at once. */
export function ServicePage({ content }: { content: Content }) {
  const { shape, title, text, parts, process, next } = content;
  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main">
        <section className="grid min-h-[88svh] items-end gap-gap bg-fog px-side pt-28 pb-air wide:grid-cols-[1.7fr_1fr]">
          <div>
            <h1 className="headline max-w-[12ch]">{title}</h1>
            <p className="mt-7 max-w-[44ch]">{text}</p>
          </div>
          <Shape
            kind={shape}
            className="order-first h-[clamp(6rem,17vw,20rem)] wide:order-none wide:justify-self-end"
          />
        </section>

        <section className="grid gap-gap bg-white px-side py-air wide:grid-cols-[1fr_1.75fr]">
          <h2 className="title">{parts.title}</h2>
          <dl className="border-t border-line">
            {parts.items.map(({ term, detail }) => (
              <div
                key={term}
                className="grid gap-x-7 gap-y-2 border-b border-line py-7 wide:grid-cols-[1fr_1.6fr]"
              >
                <dt className="subhead">{term}</dt>
                <dd className="max-w-[48ch] text-steel">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-ink px-side py-air text-white">
          <h2 className="title">{process.title}</h2>
          <ol className="mt-[clamp(2.5rem,8vh,5rem)] grid grid-cols-2 gap-x-6 gap-y-12 wide:grid-cols-4 wide:gap-x-[clamp(1.5rem,3.4vw,3.75rem)]">
            {process.steps.map((step) => (
              <li key={step.shape}>
                <Shape kind={step.shape} className="mb-8 h-[clamp(2.875rem,5.4vw,5.75rem)]" />
                <h3 className="subhead">{step.title}</h3>
                <p className="mt-3 max-w-[38ch] text-fog">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-white px-side py-[clamp(2.5rem,8vh,5rem)]">
          <p className="text-steel">We also do</p>
          <a href={next.path} className="title mt-2 inline-block underline-offset-8 hover:underline">
            {next.label}
          </a>
        </section>
      </main>
      <Contact />
      <div id="contact" />
    </>
  );
}
