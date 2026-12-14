import { z } from "zod";
import { db } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { scans } from "@/db/schema";

const scan = z.object({ profileId: z.uuid(), source: z.enum(["qr", "nfc", "link", "event_wall"]).catch("link") });
const allow = rateLimit("scan", 30, "1 h"); // per IP, so one person can't inflate the stats

// The beacon from the profile page (ARCHITECTURE §6.2.3). Country only, never the IP (§9).
// shortcut: writes straight to Postgres instead of buffering in Redis; add the buffer when scan volume needs it.
export async function POST(request: Request) {
  const body = await request.text();
  if (body.length > 500) return new Response(null, { status: 413 });
  let parsed;
  try {
    parsed = scan.safeParse(JSON.parse(body));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!parsed.success) return new Response(null, { status: 400 });
  if (!(await allow(await clientIp()))) return new Response(null, { status: 204 });

  const country = request.headers.get("x-vercel-ip-country");
  await db
    .insert(scans)
    .values({ ...parsed.data, country: country?.length === 2 ? country : null })
    .onConflictDoNothing(); // a profile deleted a moment ago fails its foreign key; ignore it
  return new Response(null, { status: 204 });
}
