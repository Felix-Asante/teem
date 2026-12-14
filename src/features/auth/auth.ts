import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { magicLink } from "better-auth/plugins/magic-link";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import * as schema from "@/db/schema";
import { sendMagicLink } from "./send-magic-link";

const google =
  env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
    ? { google: { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET } }
    : undefined;

// Magic link + Google, no passwords (PRD FR-12). Sessions live in Postgres.
export const auth = betterAuth({
  baseURL: env.SITE_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "pg", schema }),
  socialProviders: google,
  // Sign-in emails are rate limited (ARCHITECTURE §9).
  // shortcut: Better Auth's in-memory store is per server instance; give it Redis storage if abuse shows up.
  rateLimit: { customRules: { "/sign-in/magic-link": { window: 3600, max: 5 } } },
  plugins: [
    magicLink({ expiresIn: 600, sendMagicLink: ({ email, url }) => sendMagicLink(email, url) }),
    nextCookies(), // must stay last: lets server actions set the session cookie
  ],
});

export const googleEnabled = Boolean(google);
