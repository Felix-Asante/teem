import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { getPublicProfile, getRedirectedHandle, ProfileView } from "@/features/profile/server";
import { profileUrl } from "@/lib/site-url";
import { publicUrl } from "@/lib/storage/public-url";
import { en } from "@/messages/en";

// The page must arrive whole: it has to work with JavaScript off (PRD FR-6).
// Streaming behind <Suspense> would hide the content until a script runs, so this route blocks
// instead. The profile itself is cached per handle until the owner edits it (ARCHITECTURE §6.2).
export const instant = false;

export default async function ProfilePage({ params }: PageProps<"/u/[handle]">) {
  const handle = (await params).handle.toLowerCase();
  const profile = await getPublicProfile(handle);
  if (!profile) {
    const current = await getRedirectedHandle(handle);
    if (current) permanentRedirect(`/u/${current}`);
    notFound();
  }
  if (profile.isPaused) {
    return <main className="mx-auto max-w-md px-5 py-16 text-body-l">{en.profile.paused}</main>;
  }
  return <ProfileView profile={profile} url={profileUrl(profile.handle)} photoUrl={publicUrl(profile.photoKey)} />;
}

export async function generateMetadata({ params }: PageProps<"/u/[handle]">): Promise<Metadata> {
  const profile = await getPublicProfile((await params).handle.toLowerCase());
  if (!profile || profile.isPaused) return { title: "Teem", robots: { index: false } };
  const work = [profile.role, profile.organisation].filter(Boolean).join(", ");
  return { title: `${profile.name} on Teem`, description: work || undefined };
}
