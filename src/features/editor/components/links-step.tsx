"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { normaliseLink, type Draft } from "@/features/card";
import { Button, buttonStyles } from "@/ui/button";
import { en } from "@/messages/en";
import { updateDraft, useDraft } from "../draft-store";
import { LinkEditorRow } from "./link-editor-row";
import { StepActions } from "./step-actions";

const t = en.editor.links;
type Links = Draft["links"];

const move = (links: Links, from: number, to: number) => {
  const next = links.toSpliced(from, 1);
  return next.toSpliced(to, 0, links[from]);
};

export function LinksStep() {
  const { links } = useDraft();
  const router = useRouter();
  const [error, setError] = useState(false);
  const save = (next: Links) => updateDraft({ links: next });

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const filled = links.filter((link) => link.value.trim());
    if (!filled.length || filled.some((link) => !normaliseLink(link.kind, link.value))) return setError(true);
    save(filled);
    router.push("/make/style");
  };

  return (
    <form onSubmit={submit} noValidate className="flex max-w-xl flex-col gap-6">
      <h1 className="font-display text-display-m">{t.title}</h1>
      <p className="text-body text-graphite">{t.intro}</p>
      <LinkList links={links} save={save} />
      {links.length < 8 && (
        <Button kind="secondary" className="self-start" onClick={() => save([...links, { kind: "website", value: "" }])}>
          {t.add}
        </Button>
      )}
      <p role="alert" className="text-small text-error empty:hidden">
        {error ? t.needOne : ""}
      </p>
      <StepActions>
        <Link href="/make/details" className={buttonStyles("text")}>
          {t.back}
        </Link>
        <Button type="submit">{t.next}</Button>
      </StepActions>
    </form>
  );
}

function LinkList({ links, save }: { links: Links; save: (next: Links) => void }) {
  return (
    <ol className="flex flex-col">
      {links.map((link, i) => (
        <LinkEditorRow
          key={i}
          link={link}
          index={i}
          count={links.length}
          onChange={(next) => save(links.with(i, next))}
          onRemove={() => save(links.toSpliced(i, 1))}
          onMove={(by) => save(move(links, i, i + by))}
        />
      ))}
    </ol>
  );
}
