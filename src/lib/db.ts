import "server-only";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { env } from "./env";
import * as schema from "@/db/schema";

// A standard Postgres driver: Neon's pooled URL in production, Postgres in CI, PGlite locally.
// prepare: false because Neon's pooler runs in transaction mode.
export const db = drizzle(postgres(env.DATABASE_URL, { prepare: false, max: 5 }), { schema, casing: "snake_case" });
