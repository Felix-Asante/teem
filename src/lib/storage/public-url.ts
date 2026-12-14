import "server-only";
import { storage } from "./client";

/** Keys are stored, never full URLs, so the domain can change (ARCHITECTURE §5). */
export const publicUrl = (key: string | null) => (key && storage ? `${storage.publicBaseUrl}/${key}` : null);
