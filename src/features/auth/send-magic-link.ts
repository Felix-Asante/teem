import "server-only";
import { escapeHtml, sendEmail } from "@/lib/email";

export function sendMagicLink(email: string, url: string) {
  return sendEmail({
    to: email,
    subject: "Your Teem sign-in link",
    text: `Sign in to Teem with this link. It works once and expires in 10 minutes.\n\n${url}\n\nIf you didn't ask for it, you can ignore this email.`,
    html: `<p>Sign in to Teem with this link. It works once and expires in 10 minutes.</p><p><a href="${escapeHtml(url)}">Sign in to Teem</a></p><p>If you didn't ask for it, you can ignore this email.</p>`,
  });
}
