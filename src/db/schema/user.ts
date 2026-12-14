import { boolean, pgTable, text } from "drizzle-orm/pg-core";
import { createdAt, updatedAt } from "./timestamps";

// Managed by Better Auth (ARCHITECTURE §5). Field list from @better-auth/core getAuthTables.
export const user = pgTable("user", {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  emailVerified: boolean().notNull().default(false),
  image: text(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});
