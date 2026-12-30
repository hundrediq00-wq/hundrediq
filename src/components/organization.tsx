import { address } from "@/content/address";
import { site } from "@/content/site";

/* What search engines read about the site and the company. Only confirmed facts. */
export function Organization() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: site.name,
        alternateName: new URL(address).hostname.replace("www.", ""),
        url: `${address}/`,
      },
      {
        "@type": "Organization",
        name: site.name,
        url: address,
        logo: `${address}/icon.png`,
        description: site.meta.description,
        slogan: site.line,
        sameAs: site.profiles.map(({ href }) => href),
        address: { "@type": "PostalAddress", addressLocality: site.place, addressCountry: "EG" },
        founder: site.people.founders.map(({ name, role }) => ({
          "@type": "Person",
          name,
          jobTitle: role,
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
