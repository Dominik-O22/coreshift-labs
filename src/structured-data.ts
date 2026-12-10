import { CONTACT_EMAIL } from "./content";
import { copy, type Locale } from "./locale";

export function structuredData(root: string, page: string, locale: Locale) {
  const t = copy[locale];
  const organization = root + "#organization";
  const website = root + "#website";
  return [
    {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebSite", "@id": website, name: "coreshift labs", url: root, inLanguage: ["de", "en"], publisher: { "@id": organization } },
        { "@type": "Organization", "@id": organization, name: "coreshift labs", url: root, logo: root + "apple-touch-icon.png", email: CONTACT_EMAIL },
        { "@type": "WebPage", "@id": page + "#page", url: page, name: t.title, description: t.description, inLanguage: locale, isPartOf: { "@id": website }, mainEntity: { "@id": page + "#service" } },
        { "@type": "Service", "@id": page + "#service", name: t.name, serviceType: t.name, url: page, description: t.description, provider: { "@id": organization } },
      ],
    },
  ];
}
