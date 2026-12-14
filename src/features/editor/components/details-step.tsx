"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/ui/button";
import { Field } from "@/ui/field";
import { en } from "@/messages/en";
import { updateDraft, useDraft } from "../draft-store";
import { Blank } from "./blank";
import { StepActions } from "./step-actions";

const t = en.editor.details;

export function DetailsStep() {
  const draft = useDraft();
  const router = useRouter();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/make/links");
      }}
      className="flex max-w-xl flex-col gap-10"
    >
      <h1 className="font-display text-display-m">{t.title}</h1>
      <p className="text-body-l leading-[52px]">
        {t.hi} <Blank field="name" label={t.name} required autoComplete="name" className="w-[13ch]" /> {t.and}{" "}
        <Blank field="role" label={t.role} autoComplete="organization-title" className="w-[14ch]" /> {t.at}{" "}
        <Blank field="organisation" label={t.organisation} autoComplete="organization" className="w-[12ch]" />.{" "}
        {t.based} <Blank field="location" label={t.location} autoComplete="address-level2" className="w-[11ch]" />.
      </p>
      <Field label={t.note} value={draft.note} maxLength={120} onChange={(event) => updateDraft({ note: event.target.value })} />
      <StepActions>
        <Button type="submit">{t.next}</Button>
      </StepActions>
    </form>
  );
}
