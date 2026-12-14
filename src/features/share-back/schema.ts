import { z } from "zod";
import { normaliseContact } from "./contact";

// PRD FR-9: name (required), one contact (required), short message (optional, max 140).
export const shareBackSchema = z.object({
  name: z.string().trim().min(1).max(60),
  contact: z
    .string()
    .max(200)
    .transform((raw, ctx) => normaliseContact(raw) ?? (ctx.addIssue({ code: "custom", message: "contact" }), z.NEVER)),
  message: z.string().trim().max(140).default(""),
});
