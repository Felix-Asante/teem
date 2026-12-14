import Link from "next/link";
import { CardRender, cardDescription, displayLink, linkKinds, type CardFonts } from "@/features/card";
import { buttonStyles } from "@/ui/button";
import { ShareBackSheet, submitShareBack } from "@/features/share-back";
import { LinkRow } from "@/ui/link-row";
import { en } from "@/messages/en";
import type { Profile } from "../queries";
import { LinkGlyph } from "./link-glyph";
import { ScanBeacon } from "./scan-beacon";

const t = en.profile;
const fonts: CardFonts = { display: "var(--font-big-shoulders)", text: "var(--font-familjen)" };

/** What the scanner sees (DESIGN §5.4): readable and savable with no JavaScript. */
export function ProfileView({ profile, url, photoUrl }: { profile: Profile; url: string; photoUrl: string | null }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-8 px-5 py-10">
      <div role="img" aria-label={cardDescription(profile)} className="self-center rounded-card shadow-card [font-variation-settings:'opsz'_72]">
        <CardRender {...profile} qr={`${url}?s=qr`} width={300} fonts={fonts} />
      </div>
      <ProfileHeader profile={profile} photoUrl={photoUrl} />
      <div className="flex flex-col gap-3">
        <a href={`/api/card/${profile.id}/vcard`} className={buttonStyles("primary", "w-full")}>
          {t.saveContact}
        </a>
        {profile.shareBackEnabled && (
          <ShareBackSheet action={submitShareBack.bind(null, profile.id)} ownerName={profile.name.split(" ")[0]} />
        )}
      </div>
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

function ProfileHeader({ profile, photoUrl }: { profile: Profile; photoUrl: string | null }) {
  const work = [profile.role, profile.organisation].filter(Boolean).join(", ");
  return (
    <div className="flex flex-col gap-1">
      {photoUrl && (
        // Square corners: prints and photos have them (DESIGN §4.4). Plain <img>: already a sized, cached WebP.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photoUrl} alt={profile.name} width={96} height={96} className="mb-3 size-24 object-cover" />
      )}
      <h1 className="font-display text-display-m">{profile.name}</h1>
      {work && <p className="text-body">{work}</p>}
      {profile.location && <p className="text-body text-graphite">{profile.location}</p>}
    </div>
  );
}
