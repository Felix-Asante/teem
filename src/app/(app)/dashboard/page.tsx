import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/features/auth/server";
import { CopyLink, SignOut } from "@/features/editor";
import { getProfileByUserId } from "@/features/profile/server";
import { Inbox } from "@/features/share-back/server";
import { PhotoUpload } from "@/features/uploads";
import { storage } from "@/lib/storage/client";
import { profileUrl } from "@/lib/site-url";
import { buttonStyles } from "@/ui/button";
import { ToastProvider } from "@/ui/toast";
import { en } from "@/messages/en";

export const metadata = { title: "Your card" };

// shortcut: link and inbox only; stats and settings arrive in M9.
export default function DashboardPage() {
  return (
    <ToastProvider>
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-5 py-16 md:px-12">
        <Suspense>
          <Dashboard />
        </Suspense>
      </main>
    </ToastProvider>
  );
}

async function Dashboard() {
  const user = await requireUser("/dashboard");
  const profile = await getProfileByUserId(user.id);
  if (!profile) redirect("/claim");
  const url = profileUrl(profile.handle);
  return (
    <>
      <h1 className="font-display text-display-m">{en.dashboard.title}</h1>
      <p className="text-body-l break-all">{url}</p>
      <div className="flex flex-wrap items-center gap-4">
        <a href={url} className={buttonStyles("primary")}>
          {en.dashboard.view}
        </a>
        <CopyLink url={url} />
        <SignOut />
      </div>
      {storage && <PhotoUpload hasPhoto={Boolean(profile.photoKey)} />}
      <div className="mt-10 max-w-2xl">
        <Inbox profileId={profile.id} />
      </div>
    </>
  );
}
