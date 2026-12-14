import { index, pgTable, smallint, text, uuid } from "drizzle-orm/pg-core";
import type { LinkKind } from "@/features/card";
import { profiles } from "./profiles";
import { createdAt } from "./timestamps";

export const profileLinks = pgTable(
  "profile_links",
  {
    id: uuid().primaryKey().defaultRandom(),
    profileId: uuid()
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    kind: text().$type<LinkKind>().notNull(), // only validated kinds are written
    value: text().notNull(), // normalised: https:, mailto: or tel: only
    position: smallint().notNull(),
    createdAt: createdAt(),
  },
  (t) => [index().on(t.profileId, t.position)],
);
