import { bigserial, index, pgTable, uuid } from "drizzle-orm/pg-core";
import { profiles } from "./profiles";
import { createdAt } from "./timestamps";

// One row each time someone downloads a profile's .vcf.
export const contactSaves = pgTable(
  "contact_saves",
  {
    id: bigserial({ mode: "number" }).primaryKey(),
    profileId: uuid()
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    createdAt: createdAt(),
  },
  (t) => [index().on(t.profileId, t.createdAt)],
);
