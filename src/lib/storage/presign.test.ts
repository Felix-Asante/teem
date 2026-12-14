import { describe, expect, it } from "vitest";
import { presignedPut } from "./presign";
import { r2Client } from "./r2-client";

// Signing happens locally, so fake credentials are enough to inspect the URL.
const storage = {
  s3: r2Client("acc", "id", "secret"),
  uploadsBucket: "teem-uploads-test",
  publicBucket: "teem-public-test",
  publicBaseUrl: "https://files.example.com",
};

describe("presignedPut", () => {
  it("signs the content type and exact length, and expires in 5 minutes", async () => {
    const url = new URL(await presignedPut(storage, "incoming/u/k", "image/jpeg", 12345));
    expect(url.host).toBe("acc.r2.cloudflarestorage.com");
    expect(url.pathname).toBe("/teem-uploads-test/incoming/u/k");
    expect(url.searchParams.get("X-Amz-Expires")).toBe("300");
    expect(url.searchParams.get("X-Amz-SignedHeaders")?.split(";")).toEqual(expect.arrayContaining(["content-length", "content-type", "host"]));
  });
});
