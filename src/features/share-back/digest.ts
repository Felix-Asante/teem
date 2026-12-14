import "server-only";
import { and, eq, inArray, isNull } from "drizzle-orm";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { escapeHtml, sendEmail } from "@/lib/email";
import { profiles, shareBacks, user } from "@/db/schema";
import { en } from "@/messages/en";

const t = en.digest;
type Row = { id: string; email: string; name: string; contact: string; message: string };

/**
 * The daily digest (PRD FR-11): one email per owner with the share-backs they haven't seen yet.
 * Rows already read in the app are skipped; every row is marked so it's only ever sent once.
 */
export async function sendDigests() {
  const rows: Row[] = await db
    .select({ id: shareBacks.id, email: user.email, name: shareBacks.name, contact: shareBacks.contact, message: shareBacks.message })
    .from(shareBacks)
    .innerJoin(profiles, eq(profiles.id, shareBacks.profileId))
    .innerJoin(user, eq(user.id, profiles.userId))
    .where(and(isNull(shareBacks.digestedAt), isNull(shareBacks.readAt)));

  const byOwner = Map.groupBy(rows, (row) => row.email);
  for (const [email, items] of byOwner) {
    await sendEmail({ to: email, ...digestEmail(items) });
    // Marked per owner, so one failed email doesn't resend everyone else's next time.
    await db.update(shareBacks).set({ digestedAt: new Date() }).where(inArray(shareBacks.id, items.map((item) => item.id)));
  }
  return { owners: byOwner.size, shareBacks: rows.length };
}

export function digestEmail(items: Pick<Row, "name" | "contact" | "message">[]) {
  const inbox = `${env.SITE_URL}/dashboard`;
  const plain = (contact: string) => contact.replace(/^(mailto:|tel:)/, "");
  return {
    subject: t.subject(items.length),
    text: [t.intro, "", ...items.map((i) => `${i.name}: ${plain(i.contact)}${i.message ? `\n  "${i.message}"` : ""}`), "", `${t.open}: ${inbox}`].join("\n"),
    html: `<p>${t.intro}</p><ul>${items
      .map((i) => `<li><strong>${escapeHtml(i.name)}</strong>: ${escapeHtml(plain(i.contact))}${i.message ? `<br>“${escapeHtml(i.message)}”` : ""}</li>`)
      .join("")}</ul><p><a href="${escapeHtml(inbox)}">${t.open}</a></p>`,
  };
}
