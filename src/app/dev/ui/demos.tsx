"use client";

import { useState } from "react";
import { Button } from "@/ui/button";
import { Field } from "@/ui/field";
import { Sheet } from "@/ui/sheet";
import { ToastProvider, useToast } from "@/ui/toast";

export function Demos() {
  return (
    <ToastProvider>
      <section className="flex flex-col gap-4">
        <h2 className="text-title">Sheet and toast</h2>
        <div className="flex gap-4">
          <SheetDemo />
          <ToastDemo />
        </div>
      </section>
    </ToastProvider>
  );
}

function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button kind="secondary" onClick={() => setOpen(true)}>
        Share yours back
      </Button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Share yours back">
        <div className="flex flex-col gap-6">
          <Field label="Your name" />
          <Field label="Email or handle" />
          <Button onClick={() => setOpen(false)}>Send my details</Button>
        </div>
      </Sheet>
    </>
  );
}

function ToastDemo() {
  const toast = useToast();
  return (
    <Button kind="secondary" onClick={() => toast("Link copied")}>
      Copy link
    </Button>
  );
}
