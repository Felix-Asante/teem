// What a photo may be (ARCHITECTURE §6.7). No HEIC: sharp's standard build can't decode it, and
// browsers convert iPhone photos to JPEG when they're picked through a file input.
export const photoTypes = ["image/jpeg", "image/png", "image/webp"] as const;
export type PhotoType = (typeof photoTypes)[number];
export const maxPhotoBytes = 8 * 1024 * 1024;
