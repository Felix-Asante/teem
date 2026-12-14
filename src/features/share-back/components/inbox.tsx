import { en } from "@/messages/en";
import { inboxFor } from "../queries";
import { ContactValue } from "./contact-value";
import { MarkRead } from "./mark-read";

const t = en.inbox;
const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

/** People who shared their details back (DESIGN §5.5): a list with hairline dividers. */
export async function Inbox({ profileId }: { profileId: string }) {
  const rows = await inboxFor(profileId);
  return (
    <section aria-labelledby="inbox-title" className="flex flex-col">
      <h2 id="inbox-title" className="mb-4 text-title">{t.title}</h2>
      {rows.length === 0 && <p className="text-body text-graphite">{t.empty}</p>}
      <ul className="flex flex-col">
        {rows.map((row) => (
          <li key={row.id} className="flex flex-col gap-1 border-b border-hairline py-4">
            <div className="flex items-baseline gap-3">
              {!row.readAt && <span aria-hidden className="size-2 shrink-0 rounded-full bg-ink" />}
              <span className={row.readAt ? "text-body" : "text-body font-semibold"}>{row.name}</span>
              {!row.readAt && <span className="sr-only">{t.unread}</span>}
              <span className="ml-auto text-small text-graphite">{date.format(row.createdAt)}</span>
            </div>
            <div className="text-body"><ContactValue contact={row.contact} /></div>
            {row.message && <p className="text-body text-graphite">{row.message}</p>}
          </li>
        ))}
      </ul>
      <MarkRead ids={rows.filter((row) => !row.readAt).map((row) => row.id)} />
    </section>
  );
}
