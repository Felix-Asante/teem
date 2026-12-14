import type { Draft } from "@/features/card";

/** Alternative text for the card image (DESIGN §10): "Teem card for Aisha Benali, Product designer at Atlas, Casablanca". */
export function cardDescription({ name, role, organisation, location }: Draft) {
  const work = role && organisation ? `${role} at ${organisation}` : role || organisation;
  return `Teem card for ${[name, work, location].map((part) => part.trim()).filter(Boolean).join(", ")}`;
}
