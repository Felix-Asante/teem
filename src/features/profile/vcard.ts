import { displayLink } from "@/features/card";

type Contact = {
  name: string;
  role: string;
  organisation: string;
  location: string;
  note: string;
  url: string;
  links: { kind: string; value: string }[];
};

// vCard 3.0 text values escape backslashes, commas, semicolons and newlines (RFC 2426 §4).
const escape = (value: string) => value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, (c) => `\\${c}`);

/** A .vcf for "Save contact" (PRD 1.7). Lines end in CRLF, as the format requires. */
export function buildVCard(contact: Contact) {
  const parts = contact.name.trim().split(/\s+/);
  const family = parts.length > 1 ? parts.pop()! : "";
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escape(family)};${escape(parts.join(" "))};;;`,
    `FN:${escape(contact.name)}`,
    contact.organisation && `ORG:${escape(contact.organisation)}`,
    contact.role && `TITLE:${escape(contact.role)}`,
    contact.location && `ADR;TYPE=WORK:;;;${escape(contact.location)};;;`,
    contact.note && `NOTE:${escape(contact.note)}`,
    ...contact.links.map(({ value }) =>
      value.startsWith("mailto:")
        ? `EMAIL;TYPE=INTERNET:${escape(displayLink(value))}`
        : value.startsWith("tel:")
          ? `TEL;TYPE=CELL:${escape(displayLink(value))}`
          : `URL:${value}`,
    ),
    `URL:${contact.url}`,
    "END:VCARD",
  ];
  return lines.filter(Boolean).join("\r\n") + "\r\n";
}
