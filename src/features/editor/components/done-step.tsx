"use client";

import Link from "next/link";
import { useState } from "react";
import { cardDescription, cardSchema, type Draft } from "@/features/card";
import { Button, buttonStyles } from "@/ui/button";
import { Lanyard } from "@/ui/lanyard";
import { useToast } from "@/ui/toast";
import { en } from "@/messages/en";

import { useDraft, useDraftLoaded } from "../draft-store";
import { saveImage } from "../save-image";
import { DraftCard } from "./draft-card";
import { StepActions } from "./step-actions";

const t = en.editor.done;
const coffeeUrl = process.env.NEXT_PUBLIC_COFFEE_URL;

export function DoneStep() {
  const draft = useDraft();
  const loaded = useDraftLoaded();

  if (!loaded) return null; // the saved draft is only readable in the browser
  if (!cardSchema.safeParse(draft).success) return <Incomplete />;

  return (
    <main className="grid flex-1 items-start gap-12 px-5 pb-32 md:grid-cols-2 md:px-12 md:pb-16">
      <div className="flex justify-center">
        <Lanyard label={`${cardDescription(draft)}. ${t.lanyard}`} length={120}>
          <DraftCard />
        </Lanyard>
      </div>
      <DoneActions draft={draft} />
    </main>
  );
}

function DoneActions({ draft }: { draft: Draft }) {
  const toast = useToast();
  const [state, setState] = useState<"idle" | "saving" | "failed">("idle");

  const save = async () => {
    setState("saving");
    const ok = await saveImage(draft);
    setState(ok ? "idle" : "failed");
    if (ok) toast(t.saved);
  };

  return (
    <div className="flex max-w-md flex-col gap-6 md:pt-40">
      <h1 className="font-display text-display-m">{t.title}</h1>
      <p className="text-body-l">{t.intro}</p>
      <p role="alert" className="text-small text-error empty:hidden">
        {state === "failed" ? t.failed : ""}
      </p>
      <StepActions>
        <Link href="/make/details" className={buttonStyles("text", "max-md:hidden")}>
          {t.edit}
        </Link>
        <Button kind="text" onClick={save} disabled={state === "saving"}>
          {state === "saving" ? t.saving : t.saveImage}
        </Button>
        <Link href="/claim" className={buttonStyles("primary")}>
          {en.editor.getLink}
        </Link>
      </StepActions>
      {coffeeUrl && (
        <a href={coffeeUrl} className="text-small text-graphite underline underline-offset-4" rel="noopener noreferrer">
          {t.coffee}
        </a>
      )}
    </div>
  );
}

function Incomplete() {
  return (
    <main className="flex max-w-md flex-col gap-6 px-5 py-16 md:px-12">
      <p className="text-body-l">{t.incomplete}</p>
      <Link href="/make/details" className={buttonStyles("primary", "self-start")}>
        {t.edit}
      </Link>
    </main>
  );
}
