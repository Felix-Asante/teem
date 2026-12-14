import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db", () => ({ db: {} }));
vi.mock("@/lib/env", () => ({ env: { SITE_URL: "https://teem.to" } }));
const { digestEmail } = await import("./digest");

describe("digestEmail", () => {
  const email = digestEmail([
    { name: "Sam <b>", contact: "mailto:sam@studio.co", message: "Loved your talk <script>" },
    { name: "Lina", contact: "@lina.makes", message: "" },
  ]);

  it("counts people in the subject", () => {
    expect(email.subject).toBe("2 people shared their details with you");
    expect(digestEmail([{ name: "Lina", contact: "@l", message: "" }]).subject).toBe("Someone shared their details with you");
  });

  it("escapes what strangers typed in the HTML version", () => {
    expect(email.html).not.toContain("<script>");
    expect(email.html).toContain("Sam &lt;b&gt;");
    expect(email.html).toContain("https://teem.to/dashboard");
  });

  it("shows contacts without their scheme", () => {
    expect(email.text).toContain("Sam <b>: sam@studio.co");
    expect(email.text).toContain("Lina: @lina.makes");
  });
});
