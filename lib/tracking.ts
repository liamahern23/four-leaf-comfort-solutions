// Event contract: HQ work order "Website Tracking & Privacy Policy", sections 3 and 6.
// Components only push to window.dataLayer. Google Tag Manager owns every vendor tag.
// Never push a name, phone number, email or address.

const STORAGE_KEY = "fl_attribution";
const CAMPAIGN_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "gclid", "fbclid", "gbraid", "wbraid",
] as const;

type Attribution = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

// Used when the browser blocks sessionStorage, so attribution still survives until the form is sent.
let memory: Attribution | null = null;

function read(): Attribution | null {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : memory;
  } catch {
    return memory;
  }
}

export function captureAttribution(): void {
  const params = new URLSearchParams(window.location.search);
  const campaign: Attribution = {};
  CAMPAIGN_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) campaign[key] = value.slice(0, 500);
  });

  const hasCampaign = Object.keys(campaign).length > 0;
  if (!hasCampaign && read()) return;

  memory = {
    ...(hasCampaign ? campaign : { utm_source: "direct_or_organic" }),
    landing_page: window.location.pathname,
    referrer: document.referrer.slice(0, 500),
    captured_at: new Date().toISOString(),
  };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
  } catch {
    // Storage is blocked; the in-memory copy is used.
  }
}

/** Extra fields for the Formspree submission, so each lead email shows which ad it came from. */
export function attributionFields(): Attribution {
  const saved = read() ?? {};
  const fields: Attribution = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid", "landing_page", "referrer"]
    .forEach((key) => { fields[key] = saved[key] ?? ""; });
  ["gbraid", "wbraid"].forEach((key) => { if (saved[key]) fields[key] = saved[key]; });
  return fields;
}

export function newEventId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function pushEvent(event: string, params: Record<string, unknown>): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
