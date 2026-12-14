import type { PhotoType } from "./limits";

/** The real type from the file's first bytes; the name and declared type can't be trusted. */
export function sniffImageType(bytes: Uint8Array): PhotoType | null {
  const starts = (sig: number[], offset = 0) => sig.every((byte, i) => bytes[offset + i] === byte);
  if (starts([0xff, 0xd8, 0xff])) return "image/jpeg";
  if (starts([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (starts([0x52, 0x49, 0x46, 0x46]) && starts([0x57, 0x45, 0x42, 0x50], 8)) return "image/webp"; // RIFF....WEBP
  return null;
}
