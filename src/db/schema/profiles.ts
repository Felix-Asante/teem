import { boolean, integer, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { citext } from "./citext";
import { createdAt, updatedAt } from "./timestamps";
import { user } from "./user";

// ARCHITECTURE §5. Length limits are enforced by the card schema before anything is written.
export const profiles = pgTable("profiles", {
  id: uuid().primaryKey().defaultRandom(),
  userId: text()
    .notNull()
    .unique() // one card per person in Phase 1 (D6)
    .references(() => user.id, { onDelete: "cascade" }),
  handle: citext().notNull().unique(),
  name: text().notNull(),
  role: text().notNull().default(""),
  organisation: text().notNull().default(""),
  location: text().notNull().default(""),
  note: text().notNull().default(""),
  photoKey: text(),
  palette: text().notNull(),
  pattern: text().notNull(),
  isPaused: boolean().notNull().default(false),
  shareBackEnabled: boolean().notNull().default(true),
  renderVersion: integer().notNull().default(1),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});
