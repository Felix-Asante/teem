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
});

export const env = schema.parse(process.env);
