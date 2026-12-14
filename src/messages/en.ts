// All interface copy lives here (PRD §9), ready for French and Arabic later.
export const en = {
  common: {
    close: "Close",
  },
  editor: {
    details: {
      title: "Make your card",
      hi: "Hi, I'm",
      and: "and I'm a",
      at: "at",
      based: "I'm based in",
      name: "Your name",
      role: "What you do",
      organisation: "Where",
      location: "City",
      note: "A note on your card (optional)",
      next: "Next: your links",
    },
    links: {
      title: "Where can people find you?",
      intro: "Add up to 8. The first one is required.",
      kind: "Link type",
      value: "Link, handle, email or number",
      add: "Add a link",
      remove: "Remove link",
      up: "Move up",
      down: "Move down",
      invalid: "That doesn't look like a valid link for this type.",
      needOne: "Add at least one link, and fix any marked in red.",
      next: "Next: your style",
      back: "Back",
    },
    style: {
      title: "Pick your inks and pattern",
      inks: "Inks",
      pattern: "Pattern",
      next: "Next: see your card",
      back: "Back",
    },
    done: {
      title: "Your card is ready!",
      intro: "Save the image to share it now. Hosted links and Wallet passes are coming next.",
      saveImage: "Save image",
      saving: "Saving",
      saved: "Image saved",
      failed: "The image couldn't be made. Check your details and links, then try again.",
      incomplete: "Your card needs a name and at least one link first.",
      edit: "Edit card",
      coffee: "Teem is free. If it helped, you can buy me a coffee.",
      lanyard: "Use the left and right arrow keys to swing it.",
    },
    placeholderName: "Your name",
  },
} as const;

export type Messages = typeof en;
