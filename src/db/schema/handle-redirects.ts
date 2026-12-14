import { pgTable, timestamp, uuid } from "drizzle-orm/pg-core";
import { citext } from "./citext";
import { profiles } from "./profiles";
import { createdAt } from "./timestamps";

// An old handle keeps working for 90 days after a change (PRD FR-14). Rows are written in M9.
export const handleRedirects = pgTable("handle_redirects", {
  handle: citext().primaryKey(),
  profileId: uuid()
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  expiresAt: timestamp({ withTimezone: true }).notNull(),
  createdAt: createdAt(),
});
