"use client";

import { useEffect } from "react";
import { GTM_ID } from "@/lib/site-config";
import { captureAttribution, newEventId, pushEvent } from "@/lib/tracking";

function loadTagManager(id: string) {
  if (document.getElementById("gtm-script")) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "gtm-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  document.head.appendChild(script);
}

function linkLocation(link: HTMLElement): string {
  const tagged = link.closest<HTMLElement>("[data-loc]");
  if (tagged) return tagged.dataset.loc!;
  if (link.closest("header")) return "header";
  if (link.closest("footer")) return "footer";
  return link.closest("section[id]")?.id || "other";
}

export default function Tracking() {
  useEffect(() => {
    captureAttribution();

    const optedOut = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
    if (GTM_ID && !optedOut) loadTagManager(GTM_ID);

    // A tap on the phone number, not a completed call. Never count it as a lead.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLElement>('a[href^="tel:"]');
      if (link) pushEvent("phone_click", { link_location: linkLocation(link), event_id: newEventId() });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}
