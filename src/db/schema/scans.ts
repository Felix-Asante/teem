import { bigserial, char, index, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { profiles } from "./profiles";
import { createdAt } from "./timestamps";

// No IP addresses, ever (ARCHITECTURE §9).
export const scans = pgTable(
  "scans",
  {
    id: bigserial({ mode: "number" }).primaryKey(),
    profileId: uuid()
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    source: text().notNull(), // qr, nfc, link, event_wall
    country: char({ length: 2 }),
    createdAt: createdAt(),
  },
  (t) => [index().on(t.profileId, t.createdAt)],
);
