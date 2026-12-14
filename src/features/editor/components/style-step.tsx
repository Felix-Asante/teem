"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { paletteKeys, patternKeys } from "@/features/card";
import { Button, buttonStyles } from "@/ui/button";
import { en } from "@/messages/en";
import { updateDraft, useDraft } from "../draft-store";
import { InkOption, PatternOption } from "./style-options";
import { StepActions } from "./step-actions";

const t = en.editor.style;

export function StyleStep() {
  const { palette, pattern } = useDraft();
  const router = useRouter();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push("/make/done");
      }}
      className="flex max-w-xl flex-col gap-10"
    >
      <h1 className="font-display text-display-m">{t.title}</h1>
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-title">{t.inks}</legend>
        <div className="flex flex-wrap gap-2">
          {paletteKeys.map((key) => (
            <InkOption key={key} palette={key} checked={key === palette} onSelect={() => updateDraft({ palette: key })} />
          ))}
        </div>
      </fieldset>
      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-title">{t.pattern}</legend>
        <div className="flex flex-wrap gap-2">
          {patternKeys.map((key) => (
            <PatternOption key={key} pattern={key} palette={palette} checked={key === pattern} onSelect={() => updateDraft({ pattern: key })} />
          ))}
        </div>
      </fieldset>
      <StepActions>
        <Link href="/make/links" className={buttonStyles("text")}>
          {t.back}
        </Link>
        <Button type="submit">{t.next}</Button>
      </StepActions>
    </form>
  );
}
