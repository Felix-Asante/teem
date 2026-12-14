import { describe, expect, it } from "vitest";
import sharp from "sharp";
import { sniffImageType } from "./file-signature";
import { processPhoto } from "./process-image";

const photo = (format: "jpeg" | "png" | "webp") =>
  sharp({ create: { width: 800, height: 600, channels: 3, background: "#3255A4" } })
    .withExif({ IFD0: { Make: "TestCam" }, IFD3: { GPSLatitudeRef: "N", GPSLatitude: "33/1 35/1 0/1" } })
    .toFormat(format)
    .toBuffer();

describe("sniffImageType", () => {
  it.each(["jpeg", "png", "webp"] as const)("recognises %s by its bytes", async (format) => {
    expect(sniffImageType(await photo(format))).toBe(`image/${format}`);
  });

  it("rejects anything else, whatever it claims to be", () => {
    expect(sniffImageType(new TextEncoder().encode("<svg onload=alert(1)>"))).toBeNull();
    expect(sniffImageType(new Uint8Array([0x25, 0x50, 0x44, 0x46]))).toBeNull(); // %PDF
  });
});

describe("processPhoto", () => {
  it("makes a 512 px square WebP with no metadata, GPS included", async () => {
    const input = await photo("jpeg");
    expect((await sharp(input).metadata()).exif).toBeDefined(); // the test photo really has EXIF

    const { output, hash } = await processPhoto(input);
    const meta = await sharp(output).metadata();
    expect(meta).toMatchObject({ format: "webp", width: 512, height: 512 });
    expect(meta.exif).toBeUndefined();
    expect(hash).toMatch(/^[0-9a-f]{32}$/);
  });

  it("gives the same name to the same photo", async () => {
    const input = await photo("png");
    expect((await processPhoto(input)).hash).toBe((await processPhoto(input)).hash);
  });
});
