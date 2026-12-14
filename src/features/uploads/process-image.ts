import "server-only";
import sharp from "sharp";

/**
 * Makes an uploaded photo safe to publish: turned upright, cropped square, re-encoded as WebP.
 * Re-encoding drops all metadata, GPS location included (ARCHITECTURE §6.7.4).
 */
export async function processPhoto(input: Uint8Array) {
  const output = await sharp(input, { limitInputPixels: 50_000_000 })
    .rotate()
    .resize(512, 512, { fit: "cover" })
    .webp({ quality: 82 })
    .toBuffer();
  const hash = Buffer.from(await crypto.subtle.digest("SHA-256", output)).toString("hex").slice(0, 32);
  return { output, hash };
}
