import "server-only";
import { Ratelimit, type Duration } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { headers } from "next/headers";
import { env } from "./env";

// Off when Redis isn't configured, which env.ts only allows locally and in CI.
const redis =
  env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({ url: env.UPSTASH_REDIS_REST_URL, token: env.UPSTASH_REDIS_REST_TOKEN })
    : null;

/** A sliding-window limit: `allow(key)` is false once `limit` calls in `window` are used up. */
export function rateLimit(prefix: string, limit: number, window: Duration) {
  const limiter = redis && new Ratelimit({ redis, prefix: `teem:${prefix}`, limiter: Ratelimit.slidingWindow(limit, window) });
  return async (key: string) => !limiter || (await limiter.limit(key)).success;
}

/** The caller's IP, only as a rate-limit key: it is never stored (ARCHITECTURE §9). */
export async function clientIp() {
  const forwarded = (await headers()).get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || "unknown";
}
