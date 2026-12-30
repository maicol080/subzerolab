type W = Window & { fbq?: (...a: unknown[]) => void; ttq?: { track: (e: string) => void }; gtag?: (...a: unknown[]) => void };
export function track(e: "ViewContent" | "FormStart" | "Lead" | "FormError") {
  const w = window as W, std = e === "Lead" || e === "ViewContent";
  w.fbq?.(std ? "track" : "trackCustom", e);
  w.ttq?.track(e === "Lead" ? "SubmitForm" : e);
  w.gtag?.("event", e === "Lead" ? "generate_lead" : e);
}
