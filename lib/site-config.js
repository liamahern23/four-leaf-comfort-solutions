// Single source of truth for which tracking tools are switched on.
// The privacy policy is generated from this list, so the site can never load a tool it does not disclose.
const VENDORS = ["ga4", "google_ads", "google_call_forwarding", "meta_pixel", "remarketing"];

const GTM_ID = (process.env.NEXT_PUBLIC_GTM_ID || "").trim();
const ACTIVE_VENDORS = (process.env.NEXT_PUBLIC_PRIVACY_VENDORS || "")
  .split(",")
  .map((v) => v.trim())
  .filter(Boolean);

/** Throws when the tracking settings are incomplete, so a bad build fails instead of going live. */
function validateTrackingConfig() {
  const unknown = ACTIVE_VENDORS.filter((v) => !VENDORS.includes(v));
  if (unknown.length) {
    throw new Error(`NEXT_PUBLIC_PRIVACY_VENDORS has unknown values: ${unknown.join(", ")}. Allowed: ${VENDORS.join(", ")}`);
  }
  if (GTM_ID && !/^GTM-(?!X+$)[A-Z0-9]{5,}$/.test(GTM_ID)) {
    throw new Error("NEXT_PUBLIC_GTM_ID is not a real container ID.");
  }
  if (GTM_ID && !ACTIVE_VENDORS.length) {
    throw new Error("NEXT_PUBLIC_GTM_ID is set but NEXT_PUBLIC_PRIVACY_VENDORS is empty. List the tools published in GTM so the privacy policy discloses them.");
  }
  if (!GTM_ID && ACTIVE_VENDORS.length) {
    throw new Error("NEXT_PUBLIC_PRIVACY_VENDORS is set but NEXT_PUBLIC_GTM_ID is not. The policy would describe tools the site does not load.");
  }
}

module.exports = { GTM_ID, ACTIVE_VENDORS, validateTrackingConfig };
