import "server-only";
import { z } from "zod";

// ARCHITECTURE §12. Add each service's variables when its milestone lands.
const schema = z.object({
  DATABASE_URL: z.url(),
});

export const env = schema.parse(process.env);
