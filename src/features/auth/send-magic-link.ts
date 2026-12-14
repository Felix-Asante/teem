import "server-only";
import { env } from "@/lib/env";

/**
 * Emails a sign-in link through Resend's API. Without a Resend key (local and CI only; env.ts
 * requires it on Vercel) the link is printed to the terminal instead.
 * shortcut: plain HTML email; move to React Email when there are more emails (share-back digest, M6).
 */
export async function sendMagicLink(email: string, url: string) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) {
    console.info(`[auth] Sign-in link for ${email}: ${url}`);
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: email,
      subject: "Your Teem sign-in link",
      text: `Sign in to Teem with this link. It works once and expires in 10 minutes.\n\n${url}\n\nIf you didn't ask for it, you can ignore this email.`,
      html: `<p>Sign in to Teem with this link. It works once and expires in 10 minutes.</p><p><a href="${url}">Sign in to Teem</a></p><p>If you didn't ask for it, you can ignore this email.</p>`,
    }),
  });
  if (!response.ok) throw new Error(`Resend responded ${response.status}`);
}
