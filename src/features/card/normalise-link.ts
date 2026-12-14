import { linkKinds, type LinkKind } from "./data/link-kinds";

const handlePattern = /^[\w.-]{1,60}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Turns what someone typed into a safe link, or null if it isn't valid (PRD FR-3, ARCHITECTURE §9).
 * The result is always https:, mailto: or tel:, so a javascript: link can never reach a page.
 */
export function normaliseLink(kind: LinkKind, raw: string): string | null {
  const value = raw.trim();
  if (!value || value.length > 200) return null;

  if (kind === "email") {
    const address = value.replace(/^mailto:/i, "");
    return emailPattern.test(address) ? `mailto:${address}` : null;
  }
  if (kind === "phone" || kind === "whatsapp") {
    const digits = value.replace(/[\s().-]/g, "");
    if (!/^\+?\d{7,15}$/.test(digits)) return null;
    return kind === "phone" ? `tel:${digits}` : `https://wa.me/${digits.replace("+", "")}`;
  }

  const spec = linkKinds[kind];
  if ("profile" in spec && !looksLikeUrl(value)) {
    const handle = value.replace(/^@/, "");
    return handlePattern.test(handle) ? spec.profile + handle : null;
  }

  const url = parseWebUrl(value);
  if (!url) return null;
  if ("hosts" in spec && !spec.hosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))) {
    return null;
  }
  return url.href;
}

function looksLikeUrl(value: string) {
  return value.includes("/") || /^[a-z][\w+.-]*:/i.test(value);
}

function parseWebUrl(value: string): URL | null {
  const hasScheme = /^[a-z][\w+.-]*:/i.test(value);
  if (hasScheme && !/^https?:\/\//i.test(value)) return null; // javascript:, data:, ftp: …
  try {
    const url = new URL(hasScheme ? value : `https://${value}`);
    url.protocol = "https:";
    return url.hostname.includes(".") ? url : null;
  } catch {
    return null;
  }
}

/** What a link looks like on the card or profile: no scheme, no "www.". */
export function displayLink(href: string): string {
  return href
    .replace(/^(https:\/\/|mailto:|tel:)/, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
}
