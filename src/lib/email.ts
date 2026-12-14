import "server-only";
import { env } from "./env";

export { escapeHtml } from "./escape-html";

type Email = { to: string; subject: string; text: string; html: string };

/**
 * Sends through Resend's API. Without a Resend key (local and CI only; env.ts requires it on Vercel)
 * the email is printed to the terminal instead.
 * shortcut: hand-written HTML; move to React Email when the emails get richer.
 */
export async function sendEmail({ to, subject, text, html }: Email) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) {
    console.info(`[email] To ${to}: ${subject}\n${text}`);
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.EMAIL_FROM, to, subject, text, html }),
  });
  if (!response.ok) throw new Error(`Resend responded ${response.status}`);
}
