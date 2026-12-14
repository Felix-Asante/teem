import type { Draft } from "@/features/card";

/** Asks the server to render the draft as a PNG and downloads it. Returns false if that failed. */
export async function saveImage(draft: Draft): Promise<boolean> {
  try {
    const response = await fetch("/api/card/draft/image", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(draft),
    });
    if (!response.ok) return false;
    const url = URL.createObjectURL(await response.blob());
    const link = Object.assign(document.createElement("a"), { href: url, download: "teem-card.png" });
    link.click();
    URL.revokeObjectURL(url);
    return true;
  } catch {
    return false; // offline or the request was cut off
  }
}
