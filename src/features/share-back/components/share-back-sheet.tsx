"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button, buttonStyles } from "@/ui/button";
import { Sheet } from "@/ui/sheet";
import { en } from "@/messages/en";
import type { ShareBackState } from "../submit-action";
import { ShareBackFields } from "./share-back-fields";

const t = en.shareBack;
type Action = (state: ShareBackState, form: FormData) => Promise<ShareBackState>;

/** "Share yours back" (DESIGN §5.4): a bottom sheet with three fields. */
export function ShareBackSheet({ action, ownerName }: { action: Action; ownerName: string }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(action, { status: "idle" });

  return (
    <>
      <Button kind="secondary" className="w-full" onClick={() => setOpen(true)}>
        {t.open}
      </Button>
      <Sheet open={open} onClose={() => setOpen(false)} title={t.title}>
        {state.status === "sent" ? (
          <div className="flex flex-col gap-6">
            <p role="status" className="text-body-l">{t.sent(ownerName)}</p>
            <Link href="/make/details" className={buttonStyles("primary", "self-start")}>
              {t.makeYourOwn}
            </Link>
          </div>
        ) : (
          <form action={formAction} className="flex flex-col gap-6">
            <p className="text-body">{t.intro(ownerName)}</p>
            <ShareBackFields errors={state.errors ?? {}} />
            <p role="alert" className="text-small text-error empty:hidden">
              {state.status === "limited" ? t.limited : state.status === "closed" ? t.closed : ""}
            </p>
            <Button type="submit" className="self-start" disabled={pending}>
              {pending ? t.sending : t.send}
            </Button>
          </form>
        )}
      </Sheet>
    </>
  );
}

