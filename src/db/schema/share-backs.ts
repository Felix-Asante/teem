import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { profiles } from "./profiles";
import { createdAt } from "./timestamps";

// A scanner's details, sent to the card owner (PRD FR-9). Only the owner ever sees them.
export const shareBacks = pgTable(
  "share_backs",
  {
    id: uuid().primaryKey().defaultRandom(),
    profileId: uuid()
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    name: text().notNull(),
    contact: text().notNull(), // mailto:, https:, tel: or a plain @handle
    message: text().notNull().default(""),
    readAt: timestamp({ withTimezone: true }),
    digestedAt: timestamp({ withTimezone: true }), // set once it's been in a digest email
    createdAt: createdAt(),
  },
  (t) => [index().on(t.profileId, t.createdAt)],
);
