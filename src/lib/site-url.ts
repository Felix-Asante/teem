import "server-only";
import { env } from "./env";

/** The public profile URL that QR codes and links point to (ARCHITECTURE §6.2.4). */
export const profileUrl = (handle: string) => `${env.SITE_URL}/u/${handle}`;
