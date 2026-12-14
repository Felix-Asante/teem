import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/features/auth/server";
import { ClaimForm } from "@/features/editor";
import { getProfileByUserId } from "@/features/profile/server";
import { env } from "@/lib/env";
import { en } from "@/messages/en";

export const metadata = { title: "Get your link" };

export default function ClaimPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 py-16">
      <h1 className="font-display text-display-m">{en.claim.title}</h1>
      <p className="text-body-l">{en.claim.intro}</p>
      <Suspense>
        <Claim />
      </Suspense>
    </main>
  );
}

async function Claim() {
  const user = await requireUser("/claim");
  if (await getProfileByUserId(user.id)) redirect("/dashboard"); // one card per person (D6)
  return <ClaimForm site={new URL(env.SITE_URL).host} />;
}
