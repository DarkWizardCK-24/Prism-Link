import { dayKey } from "./time";
import type { AnalyticsEvent } from "./types";

function detectDevice(): AnalyticsEvent["device"] {
  const ua = navigator.userAgent;
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(ua)) return "tablet";
  if (/Mobi|iPhone|Android/i.test(ua)) return "mobile";
  return "desktop";
}

function detectReferrer(): string {
  try {
    if (!document.referrer) return "Direct";
    const u = new URL(document.referrer);
    if (u.origin === window.location.origin) return "Direct";
    return u.hostname.replace(/^(www|m|l)\./, "").slice(0, 60);
  } catch {
    return "Direct";
  }
}

let country: Promise<string> | undefined;

/** Asked once per page load: a visitor doesn't change country between two clicks. */
function detectCountry(): Promise<string> {
  country ??= fetch("/api/geo", { cache: "no-store" })
    .then((res) => res.json())
    .then((body: { country?: string }) => body.country ?? "")
    .catch(() => "");
  return country;
}

/** The anonymous details stored with every view and click. */
export async function describeVisit(): Promise<Omit<AnalyticsEvent, "type" | "linkId">> {
  const ts = Date.now();
  return { ts, day: dayKey(ts), ref: detectReferrer(), device: detectDevice(), country: await detectCountry() };
}
