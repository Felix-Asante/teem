"use client";

import { useState } from "react";
import { Field } from "@/ui/field";
import { en } from "@/messages/en";
import type { ShareBackState } from "../submit-action";

const t = en.shareBack;

/** Controlled, so what someone typed survives an error (React resets uncontrolled forms after an action). */
export function ShareBackFields({ errors }: { errors: NonNullable<ShareBackState["errors"]> }) {
  const [values, setValues] = useState({ name: "", contact: "", message: "" });
  const bind = (key: keyof typeof values) => ({
    name: key,
    value: values[key],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => setValues({ ...values, [key]: event.target.value }),
  });

  return (
    <>
      <Field label={t.name} required maxLength={60} autoComplete="name" error={errors.name && t.nameError} {...bind("name")} />
      <Field label={t.contact} required maxLength={200} autoComplete="email" error={errors.contact && t.contactError} {...bind("contact")} />
      <Field label={t.message} maxLength={140} error={errors.message && t.messageError} {...bind("message")} />
      {/* Honeypot: hidden from people and screen readers; bots fill it in (ARCHITECTURE §6.5). */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}
