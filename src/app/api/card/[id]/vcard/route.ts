import { z } from "zod";
import { buildVCard } from "@/features/profile";
import { getProfileById } from "@/features/profile/server";
import { db } from "@/lib/db";
import { profileUrl } from "@/lib/site-url";
import { contactSaves } from "@/db/schema";

// "Save contact" on the profile page: a plain link, so it works without JavaScript (PRD FR-6).
export async function GET(_: Request, { params }: RouteContext<"/api/card/[id]/vcard">) {
  const id = z.uuid().safeParse((await params).id);
  const profile = id.success ? await getProfileById(id.data) : null;
  if (!profile || profile.isPaused) return new Response("Not found", { status: 404 });

  await db.insert(contactSaves).values({ profileId: profile.id });
  return new Response(buildVCard({ ...profile, url: profileUrl(profile.handle) }), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${profile.handle}.vcf"`,
      "Cache-Control": "no-store",
    },
  });
}
