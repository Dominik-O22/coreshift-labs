// Cal.com popup booking. embed.js is ~100 KB and polls the page every 50 ms once loaded, so it is fetched on
// the first booking intent rather than with the page. This is a typed port of Cal.com's official loader snippet:
// calls are queued on window.Cal until embed.js arrives and drains the queue.

type CalCall = (...args: unknown[]) => void;
type CalQueue = CalCall & { q: unknown[][] };
type CalGlobal = CalQueue & { ns: Record<string, CalQueue>; loaded?: boolean };

declare global {
  interface Window {
    Cal?: CalGlobal;
  }
}

const EMBED_SRC = "https://app.cal.com/embed/embed.js";
const NAMESPACE = "coreshift-intro";

function loader(): CalGlobal {
  if (window.Cal) return window.Cal;
  const queue = (): CalQueue => {
    const api: CalQueue = Object.assign((...args: unknown[]) => void api.q.push(args), { q: [] as unknown[][] });
    return api;
  };
  const cal: CalGlobal = Object.assign(
    (...args: unknown[]) => {
      const [action, ns] = args;
      if (action === "init" && typeof ns === "string") {
        const api = (cal.ns[ns] ??= queue());
        api.q.push(args);
        cal.q.push(["initNamespace", ns]);
        return;
      }
      cal.q.push(args);
    },
    { q: [] as unknown[][], ns: {} as Record<string, CalQueue> },
  );
  window.Cal = cal;
  document.head.appendChild(document.createElement("script")).src = EMBED_SRC;
  return cal;
}

let booker: CalQueue | undefined;

/** Opens the booking popup for `url` (a cal.com event URL). `onBooked` fires once a booking is confirmed. */
export function openBooking(url: string, onBooked: () => void) {
  if (!booker) {
    const cal = loader();
    cal("init", NAMESPACE, { origin: "https://app.cal.com" });
    booker = cal.ns[NAMESPACE]!;
    booker("ui", { theme: "dark", cssVarsPerTheme: { dark: { "cal-brand": "#ede7dd" } }, layout: "month_view" });
    for (const action of ["bookingSuccessful", "bookingSuccessfulV2"]) booker("on", { action, callback: onBooked });
  }
  booker("modal", { calLink: new URL(url).pathname.slice(1), config: { theme: "dark", layout: "month_view" } });
}
