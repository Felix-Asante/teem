"use client";

import { useState } from "react";
import { ArrowDownIcon, ArrowUpIcon, TrashIcon } from "@phosphor-icons/react/ssr";
import { linkKindKeys, linkKinds, normaliseLink, type Draft, type LinkKind } from "@/features/card";
import { Field } from "@/ui/field";
import { en } from "@/messages/en";

const t = en.editor.links;
type Link = Draft["links"][number];
type Props = {
  link: Link;
  index: number;
  count: number;
  onChange: (link: Link) => void;
  onRemove: () => void;
  onMove: (by: -1 | 1) => void;
};

const inputType = (kind: LinkKind) => (kind === "email" ? "email" : kind === "phone" || kind === "whatsapp" ? "tel" : "text");

export function LinkEditorRow({ link, index, count, onChange, onRemove, onMove }: Props) {
  const [touched, setTouched] = useState(false);
  const invalid = touched && link.value.trim() !== "" && !normaliseLink(link.kind, link.value);
  const n = index + 1;

  return (
    <li className="flex flex-wrap items-end gap-x-4 gap-y-2 border-b border-hairline py-4">
      <label className="flex flex-col gap-1 text-small text-graphite">
        {`${t.kind} ${n}`}
        <select
          value={link.kind}
          onChange={(event) => onChange({ ...link, kind: event.target.value as LinkKind })}
          className="min-h-11 border-b border-hairline bg-transparent text-body text-ink"
        >
          {linkKindKeys.map((kind) => (
            <option key={kind} value={kind}>
              {linkKinds[kind].label}
            </option>
          ))}
        </select>
      </label>
      <Field
        label={`${t.value} ${n}`}
        className="min-w-48 flex-1"
        type={inputType(link.kind)}
        value={link.value}
        maxLength={200}
        error={invalid ? t.invalid : undefined}
        onChange={(event) => onChange({ ...link, value: event.target.value })}
        onBlur={() => setTouched(true)}
      />
      <div className="flex">
        <IconButton label={`${t.up} ${n}`} disabled={index === 0} onClick={() => onMove(-1)} icon={<ArrowUpIcon size={20} />} />
        <IconButton label={`${t.down} ${n}`} disabled={index === count - 1} onClick={() => onMove(1)} icon={<ArrowDownIcon size={20} />} />
        <IconButton label={`${t.remove} ${n}`} disabled={count === 1} onClick={onRemove} icon={<TrashIcon size={20} />} />
      </div>
    </li>
  );
}

function IconButton({ label, icon, ...props }: { label: string; icon: React.ReactNode; disabled: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} className="flex size-11 items-center justify-center rounded-button text-ink hover:bg-laminate disabled:text-hairline" {...props}>
      {icon}
    </button>
  );
}
