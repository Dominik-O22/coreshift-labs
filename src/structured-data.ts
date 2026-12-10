// JSON-LD for search engines, built from the same typed copy the page renders so the two cannot drift.
// Only facts the page states: no address, phone, founding date, ratings or partner status.
import { CONTACT_EMAIL, SITE_DESCRIPTION, journal, questions } from "./content";

const NAME = "coreshift labs";

const KNOWS_ABOUT = [
  "Microsoft Dynamics 365 Business Central",
  "Microsoft Dynamics NAV",
  "Microsoft Dynamics GP",
  "ERP implementation",
  "ERP data migration",
  "Microsoft Copilot",
  "AI agents",
  "AL extensions",
  "Microsoft 365",
  "Microsoft Entra ID",
  "Power Automate",
];

/** The ProfessionalService and FAQPage blocks for the page at `siteUrl` (no trailing slash). */
export function structuredData(siteUrl: string) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: NAME,
      description: SITE_DESCRIPTION,
      url: `${siteUrl}/`,
      email: CONTACT_EMAIL,
      logo: `${siteUrl}/apple-touch-icon.png`,
      image: `${siteUrl}/og.png`,
      knowsAbout: KNOWS_ABOUT,
      makesOffer: journal.map((line) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: line.service, description: line.detail, provider: { "@id": `${siteUrl}/#business` } },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: questions.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
}
