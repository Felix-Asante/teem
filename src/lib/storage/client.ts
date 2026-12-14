import "server-only";
import { r2Client } from "./r2-client";
import { env } from "../env";

// The only code that talks to R2 is in lib/storage and features/uploads (ARCHITECTURE §6.7).
const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_UPLOADS_BUCKET, R2_PUBLIC_BUCKET, R2_PUBLIC_BASE_URL } = env;

export const storage =
  R2_ACCOUNT_ID && R2_ACCESS_KEY_ID && R2_SECRET_ACCESS_KEY && R2_UPLOADS_BUCKET && R2_PUBLIC_BUCKET && R2_PUBLIC_BASE_URL
    ? {
        s3: r2Client(R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY),
        uploadsBucket: R2_UPLOADS_BUCKET,
        publicBucket: R2_PUBLIC_BUCKET,
        publicBaseUrl: R2_PUBLIC_BASE_URL.replace(/\/$/, ""),
      }
    : null;

export type Storage = NonNullable<typeof storage>;
