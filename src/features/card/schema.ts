import { z } from "zod";
import { linkKindKeys } from "./data/link-kinds";
import { paletteKeys } from "./data/palettes";
import { patternKeys } from "./data/patterns";
import { normaliseLink } from "./normalise-link";

// One schema for the form, the server actions and the database (ARCHITECTURE §1.5, PRD FR-1).
// Drafts keep spaces as typed (they're saved on every keystroke); finished cards are trimmed.
const fields = (text: (max: number) => z.ZodType<string>) => ({
  name: text(40),
  role: text(40),
  organisation: text(40),
  location: text(40),
  note: text(120),
  palette: z.enum(paletteKeys),
  pattern: z.enum(patternKeys),
});
const asTyped = (max: number) => z.string().max(max);
const trimmed = (max: number) => z.string().trim().max(max);

const rawLink = z.object({ kind: z.enum(linkKindKeys), value: z.string().max(200) });

/** A card being edited: anything may still be empty. */
export const draftSchema = z.object({ ...fields(asTyped), links: z.array(rawLink).max(8) });
export type Draft = z.infer<typeof draftSchema>;

/** A finished card: a name and 1–8 valid links, each normalised to a safe href. */
export const cardSchema = z.object({
  ...fields(trimmed),
  name: z.string().trim().min(1).max(40),
  links: z
    .array(
      rawLink.transform((link, ctx) => {
        const value = normaliseLink(link.kind, link.value);
        if (!value) ctx.addIssue({ code: "custom", message: "invalid link" });
        return { kind: link.kind, value: value ?? "" };
      }),
    )
    .min(1)
    .max(8),
});
export type Card = z.output<typeof cardSchema>;

export const emptyDraft: Draft = {
  name: "",
  role: "",
  organisation: "",
  location: "",
  note: "",
  links: [{ kind: "linkedin", value: "" }],
  palette: "federal",
  pattern: "dots",
};
