import { displayLink } from "@/features/card";

/** A share-back contact: a link when it is one, plain text for an @handle. */
export function ContactValue({ contact }: { contact: string }) {
  if (contact.startsWith("@")) return <span>{contact}</span>;
  return (
    <a href={contact} className="underline underline-offset-4" rel="noopener noreferrer nofollow">
      {displayLink(contact)}
    </a>
  );
}
