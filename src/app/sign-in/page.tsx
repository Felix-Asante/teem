import { Suspense } from "react";
import { SignInForm, safeNextPath } from "@/features/auth";
import { googleEnabled } from "@/features/auth/server";
import { en } from "@/messages/en";

export const metadata = { title: "Sign in to Teem" };

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 py-16">
      <h1 className="font-display text-display-m">{en.auth.title}</h1>
      <p className="text-body-l">{en.auth.intro}</p>
      <Suspense>
        <Form searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Form({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  const { next } = await searchParams;
  return <SignInForm next={safeNextPath(typeof next === "string" ? next : null)} google={googleEnabled} />;
}
