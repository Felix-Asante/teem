"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cardSchema, type Draft } from "@/features/card";
import { suggestHandle } from "@/features/profile";
import { Button, buttonStyles } from "@/ui/button";
import { Field } from "@/ui/field";
import { en } from "@/messages/en";
import { claimCard } from "../claim-actions";
import { clearDraft, useDraft, useDraftLoaded } from "../draft-store";
import { useHandleStatus } from "./use-handle-status";

const t = en.claim;

/** Pick a handle and save the browser draft to the account (PRD 7.2). */
export function ClaimForm({ site }: { site: string }) {
  const draft = useDraft();
  const loaded = useDraftLoaded();
  if (!loaded) return null;
  if (!cardSchema.safeParse(draft).success) {
    return (
      <div className="flex flex-col gap-6">
        <p className="text-body-l">{t.noDraft}</p>
        <Link href="/make/details" className={buttonStyles("primary", "self-start")}>
          {t.make}
        </Link>
      </div>
    );
  }
  return <HandleForm draft={draft} site={site} />;
}

function HandleForm({ draft, site }: { draft: Draft; site: string }) {
  const router = useRouter();
  const [handle, setHandle] = useState(() => suggestHandle(draft.name));
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const status = useHandleStatus(handle, draft.name);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    const result = await claimCard(draft, handle);
    if ("ok" in result) {
      clearDraft();
      return router.replace("/dashboard");
    }
    setSaving(false);
    if (result.error === "exists") return router.replace("/dashboard");
    setFailed(true);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <Field
        label={t.handle}
        value={handle}
        autoCapitalize="none"
        autoComplete="off"
        spellCheck={false}
        maxLength={24}
        onChange={(event) => setHandle(event.target.value.toLowerCase())}
        error={message(status)}
      />
      <HandleHint status={status} url={`${t.prefix(site)}${handle}`} />
      <p role="alert" className="text-small text-error empty:hidden">
        {failed ? t.failed : ""}
      </p>
      <Button type="submit" className="self-start" disabled={saving || status.status !== "available"}>
        {saving ? t.saving : t.submit}
      </Button>
    </form>
  );
}

function HandleHint({ status, url }: { status: ReturnType<typeof useHandleStatus>; url: string }) {
  return (
    <p className="text-small text-graphite" aria-live="polite">
      {status.status === "available" ? `${t.available} ${url}` : status.status === "checking" ? t.checking : ""}
    </p>
  );
}

function message(status: ReturnType<typeof useHandleStatus>) {
  if (status.status === "taken") return t.taken(status.suggestions.join(" or ") || "adding a word");
  if (status.status === "invalid") return t.invalid;
  if (status.status === "reserved") return t.reserved;
  if (status.status === "error") return t.failed;
  return undefined;
}
