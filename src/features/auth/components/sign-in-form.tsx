"use client";

import { useState } from "react";
import { GoogleLogoIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/ui/button";
import { Field } from "@/ui/field";
import { en } from "@/messages/en";
import { authClient } from "../auth-client";

const t = en.auth;

export function SignInForm({ next, google }: { next: string; google: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    setState("sending");
    const { error } = await authClient.signIn.magicLink({ email, callbackURL: next });
    setState(error ? "failed" : "sent");
  };

  if (state === "sent") return <p role="status" className="text-body-l">{t.sent(email)}</p>;

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={send} className="flex flex-col gap-6">
        <Field label={t.email} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <p role="alert" className="text-small text-error empty:hidden">
          {state === "failed" ? t.failed : ""}
        </p>
        <Button type="submit" className="self-start" disabled={state === "sending"}>
          {state === "sending" ? t.sending : t.send}
        </Button>
      </form>
      {google && (
        <>
          <p className="text-small text-graphite">{t.or}</p>
          <Button kind="secondary" className="self-start" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: next })}>
            <GoogleLogoIcon size={20} aria-hidden />
            {t.google}
          </Button>
        </>
      )}
    </div>
  );
}
