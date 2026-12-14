import { customType } from "drizzle-orm/pg-core";

/** Case-insensitive text (extension enabled in migration 0000). */
export const citext = customType<{ data: string }>({ dataType: () => "citext" });
