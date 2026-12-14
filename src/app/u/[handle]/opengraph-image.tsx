import { cardOgImage } from "@/features/card/server";
import { getPublicProfile } from "@/features/profile/server";
import { profileUrl } from "@/lib/site-url";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "A Teem card";

export default async function Image({ params }: { params: Promise<{ handle: string }> }) {
  const profile = await getPublicProfile((await params).handle.toLowerCase());
  if (!profile || profile.isPaused) return new Response("Not found", { status: 404 });
  return cardOgImage(profile, `${profileUrl(profile.handle)}?s=qr`);
}
