import { normaliseLink } from "@/features/card";

/**
 * The one contact a scanner leaves (PRD FR-9): an email, a link, a phone number or an @handle.
 * Returns a safe value (mailto:, https:, tel:, or plain "@handle" text), or null.
 */
export function normaliseContact(raw: string): string | null {
  const value = raw.trim();
  if (value.includes("@") && !value.startsWith("@")) return normaliseLink("email", value);
  if (/^@[\w.-]{1,60}$/.test(value)) return value;
  if (/^\+?[\d\s().-]{7,20}$/.test(value)) return normaliseLink("phone", value);
  return normaliseLink("website", value);
}
