import { sendDigests } from "@/features/share-back/server";
import { env } from "@/lib/env";

// Daily, from vercel.json. Vercel sends the CRON_SECRET as a bearer token; nobody else can trigger it.
export async function GET(request: Request) {
  if (!env.CRON_SECRET || request.headers.get("authorization") !== `Bearer ${env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  return Response.json(await sendDigests());
}
