import Link from "next/link";
import { CardRender, cardDescription, displayLink, linkKinds, type CardFonts } from "@/features/card";
import { buttonStyles } from "@/ui/button";
import { LinkRow } from "@/ui/link-row";
import { en } from "@/messages/en";
import type { Profile } from "../queries";
import { LinkGlyph } from "./link-glyph";
import { ScanBeacon } from "./scan-beacon";

const t = en.profile;
const fonts: CardFonts = { display: "var(--font-big-shoulders)", text: "var(--font-familjen)" };

/** What the scanner sees (DESIGN §5.4): readable and savable with no JavaScript. */
export function ProfileView({ profile, url }: { profile: Profile; url: string }) {
  const work = [profile.role, profile.organisation].filter(Boolean).join(", ");
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-8 px-5 py-10">
      <div role="img" aria-label={cardDescription(profile)} className="self-center rounded-card shadow-card [font-variation-settings:'opsz'_72]">
        <CardRender {...profile} qr={`${url}?s=qr`} width={300} fonts={fonts} />
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-display-m">{profile.name}</h1>
        {work && <p className="text-body">{work}</p>}
        {profile.location && <p className="text-body text-graphite">{profile.location}</p>}
      </div>
      <a href={`/api/card/${profile.id}/vcard`} className={buttonStyles("primary", "w-full")}>
        {t.saveContact}
      </a>
      <section aria-label={t.links} className="flex flex-col">
        {profile.links.map((link) => (
          <LinkRow
            key={link.value}
            href={link.value}
            glyph={<LinkGlyph kind={link.kind} />}
            label={linkKinds[link.kind]?.label ?? link.kind}
            value={displayLink(link.value)}
          />
        ))}
      </section>
      <Link href="/make/details" className="text-small text-ink underline underline-offset-4">
        {t.makeYourOwn}
      </Link>
      <ScanBeacon profileId={profile.id} />
    </main>
  );
}
