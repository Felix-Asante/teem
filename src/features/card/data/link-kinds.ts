// Link types (PRD FR-2). `profile` builds a URL from a handle; `hosts` are the domains a pasted URL may use.
export const linkKinds = {
  website: { label: "Website" },
  linkedin: { label: "LinkedIn", profile: "https://www.linkedin.com/in/", hosts: ["linkedin.com"] },
  instagram: { label: "Instagram", profile: "https://www.instagram.com/", hosts: ["instagram.com"] },
  x: { label: "X", profile: "https://x.com/", hosts: ["x.com", "twitter.com"] },
  github: { label: "GitHub", profile: "https://github.com/", hosts: ["github.com"] },
  behance: { label: "Behance", profile: "https://www.behance.net/", hosts: ["behance.net"] },
  dribbble: { label: "Dribbble", profile: "https://dribbble.com/", hosts: ["dribbble.com"] },
  tiktok: { label: "TikTok", profile: "https://www.tiktok.com/@", hosts: ["tiktok.com"] },
  youtube: { label: "YouTube", profile: "https://www.youtube.com/@", hosts: ["youtube.com"] },
  email: { label: "Email" },
  phone: { label: "Phone" },
  whatsapp: { label: "WhatsApp" },
  custom: { label: "Other link" },
} as const;

export type LinkKind = keyof typeof linkKinds;
export const linkKindKeys = Object.keys(linkKinds) as [LinkKind, ...LinkKind[]];
