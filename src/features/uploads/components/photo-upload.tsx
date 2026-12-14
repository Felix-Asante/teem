"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { en } from "@/messages/en";
import { maxPhotoBytes, photoTypes } from "../limits";
import { finaliseUpload, requestUpload } from "../upload-actions";

const t = en.photo;
type State = "idle" | "uploading" | "failed" | "tooBig" | "limited";

/** Upload a profile photo straight to R2; it never passes through our servers on the way in. */
export function PhotoUpload({ hasPhoto }: { hasPhoto: boolean }) {
  const router = useRouter();
  const [state, setState] = useState<State>("idle");

  const upload = async (file: File) => {
    if (file.size > maxPhotoBytes) return setState("tooBig");
    setState("uploading");
    const slot = await requestUpload({ type: file.type, size: file.size });
    if ("error" in slot) return setState(slot.error === "limited" ? "limited" : "failed");
    const put = await fetch(slot.url, { method: "PUT", body: file, headers: { "Content-Type": file.type } }).catch(() => null);
    const done = put?.ok ? await finaliseUpload(slot.key) : null;
    if (!done || "error" in done) return setState("failed");
    setState("idle");
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="inline-flex min-h-11 cursor-pointer items-center self-start rounded-button border-[1.5px] border-ink px-6 text-body font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-strap">
        {state === "uploading" ? t.uploading : hasPhoto ? t.replace : t.add}
        <input
          type="file"
          accept={photoTypes.join(",")}
          className="sr-only"
          disabled={state === "uploading"}
          onChange={(event) => event.target.files?.[0] && upload(event.target.files[0])}
        />
      </label>
      <p role="alert" className="text-small text-error empty:hidden">
        {state === "failed" ? t.failed : state === "tooBig" ? t.tooBig : state === "limited" ? t.limited : ""}
      </p>
    </div>
  );
}
