"use client";

import { useEffect } from "react";

/**
 * Counts a scan after the page has loaded, so the page itself stays fully cached (ARCHITECTURE D5).
 * The source comes from ?s= on the URL the QR code or NFC tag opens.
 */
const sent = new Set<string>(); // once per page load, even if the effect runs again

export function ScanBeacon({ profileId }: { profileId: string }) {
  useEffect(() => {
    if (sent.has(profileId)) return;
    sent.add(profileId);
    const source = new URLSearchParams(window.location.search).get("s") ?? "link";
    navigator.sendBeacon("/api/scan", JSON.stringify({ profileId, source }));
  }, [profileId]);
  return null;
}
