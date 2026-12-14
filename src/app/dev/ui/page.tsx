import { notFound } from "next/navigation";
import { GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react/ssr";
import { Button, buttonStyles } from "@/ui/button";
import { Field } from "@/ui/field";
import { LinkRow } from "@/ui/link-row";
import { Demos } from "./demos";

// A page to check every design-system state by eye (plan M1). Never served in production.
export default function UiPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-5 py-12 md:px-12">
      <h1 className="font-display text-display-l">Design system</h1>

      <section className="flex flex-col gap-4">
        <h2 className="text-title">Buttons</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Button>Save contact</Button>
          <Button kind="secondary">Share yours back</Button>
          <Button kind="text">Save image</Button>
          <Button kind="secondary" disabled>
            Disabled
          </Button>
          <a href="#buttons" className={buttonStyles("secondary")}>
            Link as button
          </a>
        </div>
      </section>

      <section className="flex max-w-md flex-col gap-6">
        <h2 className="text-title">Fields</h2>
        <Field label="Your name" placeholder="Aisha Benali" />
        <Field label="Handle" defaultValue="aisha" error="That handle is taken. Try aisha-designs or aisha.b." />
      </section>

      <section className="flex max-w-md flex-col">
        <h2 className="mb-4 text-title">Link rows</h2>
        <LinkRow href="#" glyph={<LinkedinLogoIcon size={20} />} label="LinkedIn" value="aishabenali" />
        <LinkRow href="#" glyph={<GithubLogoIcon size={20} />} label="GitHub" value="aisha-b" />
      </section>

      <TypeScale />

      <Demos />
    </main>
  );
}

function TypeScale() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-title">Type</h2>
      <p className="font-display text-display-xl">Meet someone.</p>
      <p className="font-display text-display-m">Aisha Benali</p>
      <p className="font-display text-display-s tabular-nums">128</p>
      <p className="text-body-l">One card for every room you walk into.</p>
      <p className="text-small text-graphite">Teem is free. If it helped, you can buy me a coffee.</p>
    </section>
  );
}
