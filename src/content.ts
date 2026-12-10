// Shared offer, contact and FAQ copy for the landing page and search metadata.
export const CONTACT_EMAIL = "hello@coreshift-labs.com";
export const CAL_URL = "https://cal.com/dominik-op-99onq4/coreshift-intro";
export const CHECK_NAME = "ERP Process Check";
export const SITE_DESCRIPTION =
  "One ERP workflow. Five business days. Get a clear, vendor-independent plan for what to fix, who should fix it and how to test the result.";
export const CHECK_SCOPE =
  "We follow one real transaction through your process, data and systems. We separate what the evidence shows from what still needs testing, then tell you what to do next.";
export const MAIL_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(CHECK_NAME)}&body=${encodeURIComponent(
  "Hi coreshift labs,\n\nOur ERP or connected system: \nWhat should happen: \nWhat happens instead: \n\nThanks!",
)}`;

export const situations = [
  "Orders stalled between systems",
  "Stock and reports that don't agree",
  "Manual work holding up the close",
];

export const deliverables = [
  { title: "Where it breaks", detail: "A short map showing where the process fails, what supports the finding and what is still uncertain." },
  { title: "What to change first", detail: "A prioritised plan: what your team can change, what needs an integration fix and what to ask your vendor for." },
  { title: "How to know it worked", detail: "An acceptance test with a scenario and a clear expected result, ready to use with whoever implements the change." },
];

export const steps = [
  { title: "Agree one workflow", detail: "Tell us what is going wrong. We agree the scope, inputs, start date and fixed fee before you commit." },
  { title: "Trace a real example", detail: "Use a screenshare, redacted examples or agreed read-only access. We do not change production during the check." },
  { title: "Take the plan with you", detail: "Within five business days of kickoff, we walk you through the findings, priorities and acceptance test." },
];

export type Question = { q: string; a: string };
export const questions: Question[] = [
  { q: "Do you work with our ERP?", a: "The check starts with the workflow, not a particular vendor. We can assess mixed and legacy setups. If we need platform-specific access or expertise, we tell you before you commit." },
  { q: "Do you need access to change our software?", a: "No. A walkthrough, redacted examples or agreed read-only access is often enough. If only your vendor can make a change, we document what to ask for and how to test it." },
  { q: "What does it cost, and when do the five days start?", a: "We quote a fixed fee for the agreed workflow before you commit. The five business days start at kickoff once the agreed inputs and access are in place." },
  { q: "What if the root cause cannot be proved in five days?", a: "You still get the evidence, the most likely explanations and a specific next test. We flag what is unknown rather than presenting a guess as a finding." },
  { q: "Do we have to hire you for implementation?", a: "No. The plan and test are yours. Use them with your own team or existing vendor. If you want further help, we can scope that separately." },
];
