import "server-only";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import type { Storage } from "./client";

/**
 * A PUT URL valid for 5 minutes. The type and exact size are part of the signature, so the browser
 * can't use it to upload a different type or a bigger file (R2 has no POST policies to limit size).
 */
export function presignedPut(storage: Storage, key: string, contentType: string, contentLength: number) {
  return getSignedUrl(
    storage.s3,
    new PutObjectCommand({ Bucket: storage.uploadsBucket, Key: key, ContentType: contentType, ContentLength: contentLength }),
    { expiresIn: 300, signableHeaders: new Set(["content-type", "content-length"]) },
  );
}
