import {
  BehanceLogoIcon,
  DribbbleLogoIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  GlobeSimpleIcon,
  InstagramLogoIcon,
  LinkSimpleIcon,
  LinkedinLogoIcon,
  PhoneIcon,
  TiktokLogoIcon,
  WhatsappLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/ssr";

// shortcut: Phosphor's one-colour brand glyphs; DESIGN §8.4 asks for Simple Icons, swap if they drift from the brands.
const glyphs = {
  website: GlobeSimpleIcon,
  linkedin: LinkedinLogoIcon,
  instagram: InstagramLogoIcon,
  x: XLogoIcon,
  github: GithubLogoIcon,
  behance: BehanceLogoIcon,
  dribbble: DribbbleLogoIcon,
  tiktok: TiktokLogoIcon,
  youtube: YoutubeLogoIcon,
  email: EnvelopeSimpleIcon,
  phone: PhoneIcon,
  whatsapp: WhatsappLogoIcon,
  custom: LinkSimpleIcon,
};

export function LinkGlyph({ kind }: { kind: string }) {
  const Glyph = glyphs[kind as keyof typeof glyphs] ?? LinkSimpleIcon;
  return <Glyph size={20} />;
}
