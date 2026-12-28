import { site } from "@/content/site";
import { Mark } from "./logo";

export function Nav() {
  return (
    <nav aria-label="Main" data-nav data-tone="light" className="nav px-side py-4">
      {/* A plain link on purpose: the 3D layer starts with a full page load. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/#top" aria-label={`${site.name}, home`} className="block py-2">
        <Mark zero="nav" className="h-auto w-14" />
      </a>
      <ul className="flex gap-4 text-small wide:gap-10">
        {site.nav.map(({ label, href }) => (
          <li key={href} className="first:nth-last-4:max-[30rem]:hidden">
            <a href={href} className="nav-link flex min-h-11 items-center">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
