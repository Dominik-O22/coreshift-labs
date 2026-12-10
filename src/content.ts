// Page copy as data. Services are written as general journal lines because that is the language our buyers post in.

export const CONTACT_EMAIL = "hello@coreshift-labs.com";

/** Booking page for the intro call (30 minutes, video), linked from "Book a call" and F9. */
export const CAL_URL = "https://cal.com/dominik-op-99onq4/coreshift-intro";

/** Search snippet and structured-data description. Google truncates around 155 characters. */
export const SITE_DESCRIPTION =
  "coreshift labs implements Microsoft Dynamics 365 Business Central, moves you off NAV, GP and older ERPs, runs Microsoft 365, and teaches Copilot and AI agents.";

/** `href` points a line at the section that details it. */
export type JournalLine = { docNo: string; service: string; detail: string; length: string; href?: string };

export const journal: JournalLine[] = [
  {
    docNo: "BC-1001",
    service: "Business Central implementation",
    detail:
      "Fit-gap, setup, data migration, training, go-live. Lot tracking and recalls for food and chemicals, store stock for retail, and the reports your auditor keeps asking for.",
    length: "8 to 16 weeks",
  },
  {
    docNo: "BC-1002",
    service: "Moves to Business Central",
    detail:
      "From Dynamics NAV, GP, another ERP, or a server under someone's desk into Business Central online. Open entries and the history you actually need.",
    length: "6 to 12 weeks",
  },
  {
    docNo: "BC-1003",
    service: "AI inside Business Central",
    detail:
      "Copilot configured properly, agents for sales orders and payables, AL extensions that call models you control.",
    length: "2 to 6 weeks",
  },
  {
    docNo: "IT-2001",
    service: "IT services",
    detail: "Microsoft 365 tenants, Entra ID, devices, backups, security baselines. The plumbing your ERP sits on.",
    length: "Monthly",
  },
  {
    docNo: "AI-3001",
    service: "AI workshops",
    href: "#workshops",
    detail: "Hands-on sessions for finance and operations teams. You leave with working automations, not a slide deck.",
    length: "2 hours to 2 days",
  },
];

export type Workshop = { title: string; length: string; audience: string; outcome: string };

export const workshops: Workshop[] = [
  {
    title: "AI for finance teams",
    length: "Half day",
    audience: "controllers, AP and AR",
    outcome: "Where AI saves hours in month-end close, and where it confidently invents numbers.",
  },
  {
    title: "Copilot in Business Central",
    length: "1 day",
    audience: "key users",
    outcome: "The Copilot features worth having, tested against your own data.",
  },
  {
    title: "Build your first agent",
    length: "2 days",
    audience: "ops and IT",
    outcome: "One agent that handles a real process end to end, running in your tenant by the end of day two.",
  },
  {
    title: "Prompting for people who hate prompting",
    length: "2 hours",
    audience: "everyone",
    outcome: "Ten patterns that cover most of what your team will ever ask a model.",
  },
];

export type Step = { name: string; length: string; detail: string };

export const steps: Step[] = [
  { name: "Intro call", length: "30 minutes", detail: "You tell us what hurts. We tell you whether Business Central fits." },
  { name: "Fit-gap", length: "1 to 2 weeks", detail: "Your processes against standard BC. Every gap gets a price or gets dropped." },
  { name: "Build and migrate", length: "6 to 12 weeks", detail: "Setup, extensions, and trial migrations until the numbers tie out." },
  { name: "Go-live", length: "1 weekend", detail: "Opening balances posted Saturday. First invoice out Monday." },
  { name: "Hypercare", length: "30 days", detail: "We stay on call through your first month-end." },
];

export type Question = { q: string; a: string };

export const questions: Question[] = [
  {
    q: "Do we actually need AI?",
    a: "Sometimes the answer is a saved view and a filter. We tell you which one you need before you pay for anything.",
  },
  {
    q: "We are still on NAV 2013. Is that bad?",
    a: "It is fine. It is not fine. We move you to Business Central online with your history intact.",
  },
  {
    q: "Who owns the extensions you build?",
    a: "You do. Source goes into your repository, documented, with no licence key that only we can renew.",
  },
  {
    q: "Do you work outside Business Central?",
    a: "Yes. Microsoft 365, Entra ID, devices, networks, and that Power Automate flow someone built in 2019 that nobody dares to open.",
  },
];

