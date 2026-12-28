import { site } from "@/content/site";
import { Layer, SceneCanvas } from "../layer";
import { Mark } from "../logo";

/** The one orange screen. In motion it opens as a circle over the founders. */
export function Contact() {
  const { contact, email, whatsapp, profiles, name, place, line } = site;
  return (
    <Layer tone="signal" entrance="iris" className="contact">
      <footer data-scene="contact" className="motion:h-[190lvh]">
        <div data-pin className="contact-pin pin bg-signal">
          <SceneCanvas />
          <div className="grid min-h-svh grid-rows-[1fr_auto_auto] gap-[clamp(1.75rem,5vh,3.5rem)] px-side pt-20 pb-8 motion:absolute motion:inset-x-0 motion:top-0 motion:h-svh short:gap-4 short:pt-12 short:pb-4">
            <div data-spot="contact" className="relative min-h-[34vh] motion:min-h-0 short:min-h-0">
              <Mark zero="white" className="flat-only absolute inset-0 size-full" />
            </div>
            <div className="grid items-end gap-6 wide:grid-cols-[1.7fr_1fr] wide:gap-10">
              <h2 className="title">{contact.title}</h2>
              <div>
                <p className="max-w-[44ch]">{contact.text}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={`mailto:${email}`} className="button px-6">
                    {email}
                  </a>
                  {whatsapp && (
                    <a href={`https://wa.me/${whatsapp}`} className="button button-line px-6">
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </div>
            <p className="flex flex-wrap justify-between gap-x-7 gap-y-2 text-small">
              <span>
                {name}, {place}
              </span>
              {profiles.map(({ label, href }) => (
                <a key={href} href={href} className="underline underline-offset-4">
                  {label}
                </a>
              ))}
              <span>{line}</span>
            </p>
          </div>
        </div>
      </footer>
    </Layer>
  );
}
