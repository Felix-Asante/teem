import "server-only";
import { z } from "zod";

// ARCHITECTURE §12, validated once at startup.
// On Vercel (preview and production) every service is required. Locally and in CI, email goes to the
// terminal and rate limits are off when their keys are missing, so the app runs with no accounts.
const onVercel = Boolean(process.env.VERCEL_ENV);
const service = <T extends z.ZodType>(schema: T) => (onVercel ? schema : schema.optional());

const schema = z.object({
  DATABASE_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32),
  /** Public origin of the app; profile URLs and QR codes are built from it. */
  SITE_URL: z.url().default("http://localhost:3000"),
  RESEND_API_KEY: service(z.string().min(1)),
  EMAIL_FROM: service(z.string().min(3)),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  UPSTASH_REDIS_REST_URL: service(z.url()),
  UPSTASH_REDIS_REST_TOKEN: service(z.string().min(1)),
  /** Vercel sends it to scheduled jobs; without it, the job routes refuse every call. */
  CRON_SECRET: service(z.string().min(16)),
  // Cloudflare R2 for photos (ARCHITECTURE §6.7). Optional everywhere: photo uploads stay off until all are set.
  R2_ACCOUNT_ID: z.string().optional(),
  R2_ACCESS_KEY_ID: z.string().optional(),
  R2_SECRET_ACCESS_KEY: z.string().optional(),
  R2_UPLOADS_BUCKET: z.string().optional(),
  R2_PUBLIC_BUCKET: z.string().optional(),
  /** e.g. https://files.teem.to, the custom domain on the public bucket. */
  R2_PUBLIC_BASE_URL: z.url().optional(),
});

export const env = schema.parse(process.env);
