"use client";

import { useEffect, useRef } from "react";

/* AutoJukti traffic beacon — fires once per page load.
   Client component on purpose: a raw <script> in JSX is dropped by
   React/Next during rendering and never reaches the browser. */
export default function TrafficBeacon() {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    try {
      const device = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
        ? "mobile"
        : "desktop";
      const body = JSON.stringify({
        site: "agency",
        page: location.pathname,
        referrer: document.referrer || "",
        device,
        email: "",
      });
      const url =
        "https://n8n-f2ty.srv1670697.hstgr.cloud/webhook/autojukti-traffic";
      if (navigator.sendBeacon) {
        navigator.sendBeacon(url, new Blob([body], { type: "text/plain" }));
      } else {
        fetch(url, {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          body,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      /* tracking must never break the page */
    }
  }, []);
  return null;
}
