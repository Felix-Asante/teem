import { describe, expect, it } from "vitest";
import { buildVCard } from "./vcard";

const contact = {
  name: "Aisha Benali",
  role: "Product designer",
  organisation: "Atlas, Inc; Morocco",
  location: "Casablanca",
  note: "Line one\nLine two",
  url: "https://teem.to/u/aisha",
  links: [
    { kind: "linkedin", value: "https://www.linkedin.com/in/aishabenali" },
    { kind: "email", value: "mailto:aisha@atlas.ma" },
    { kind: "phone", value: "tel:+212612345678" },
  ],
};

describe("buildVCard", () => {
  const card = buildVCard(contact);
  const lines = card.split("\r\n");

  it("is a CRLF vCard 3.0", () => {
    expect(lines[0]).toBe("BEGIN:VCARD");
    expect(lines).toContain("VERSION:3.0");
    expect(card.endsWith("END:VCARD\r\n")).toBe(true);
  });

  it("splits the name and escapes special characters", () => {
    expect(lines).toContain("N:Benali;Aisha;;;");
    expect(lines).toContain("ORG:Atlas\\, Inc\\; Morocco");
    expect(lines).toContain("NOTE:Line one\\nLine two");
  });

  it("maps links to the right fields and adds the profile URL", () => {
    expect(lines).toContain("EMAIL;TYPE=INTERNET:aisha@atlas.ma");
    expect(lines).toContain("TEL;TYPE=CELL:+212612345678");
    expect(lines).toContain("URL:https://www.linkedin.com/in/aishabenali");
    expect(lines).toContain("URL:https://teem.to/u/aisha");
  });

  it("leaves out empty fields", () => {
    const bare = buildVCard({ ...contact, role: "", organisation: "", location: "", note: "", links: [] });
    expect(bare).not.toMatch(/TITLE|ORG|ADR|NOTE/);
  });
});
