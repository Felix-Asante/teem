import { cardSchema } from "@/features/card";
import { cardImage } from "@/features/card/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const allow = rateLimit("draft-image", 20, "1 h"); // per IP (ARCHITECTURE §9)

// PNG of a card that hasn't been claimed: rendered from the request, never stored (ARCHITECTURE §6.1.3).
export async function POST(request: Request) {
  if (!(await allow(await clientIp()))) return new Response("Too many requests", { status: 429 });
  const body = await request.text();
  if (body.length > 8_000) return new Response("Too large", { status: 413 });

  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }
  const parsed = cardSchema.safeParse(json);
  if (!parsed.success) return new Response("Invalid card", { status: 400 });

  // An unclaimed card has no profile URL yet, so its QR opens the first link (plan.md M2 note).
  const image = cardImage(parsed.data, parsed.data.links[0].value);
  image.headers.set("Content-Disposition", 'attachment; filename="teem-card.png"');
  image.headers.set("Cache-Control", "no-store");
  return image;
}
