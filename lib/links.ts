// Everything shown on /links lives here. To add, remove or reorder a social
// button, edit the `links` array below; the page, its icons and its share
// preview all read from this file. The portfolio call-to-action under the
// list is `portfolio`.

import type { LinkIcon } from "@/components/links/LinkIcons";

export const profile = {
  name: "Jeremy Crooks",
  handle: "@crookscodes",
  bio: "CS student at Dalhousie. Building websites as CrooksCodes.",
  // Path (under /public) to a square profile photo, e.g. "/jeremy.jpg".
  // Leave null to show the initials placeholder instead.
  photo: null as string | null,
  initials: "JC",
};

export interface SocialLink {
  /** Platform name shown on the button. */
  label: string;
  /** Handle or short note shown beside the label (hidden on very narrow screens). */
  handle: string;
  href: string;
  icon: LinkIcon;
  /** External links open in a new tab; internal ones navigate in place. */
  external: boolean;
}

export const links: SocialLink[] = [
  { label: "TikTok",    handle: "@crookscodes",   href: "https://www.tiktok.com/@crookscodes",       icon: "tiktok",    external: true },
  { label: "Instagram", handle: "@crookscodes",   href: "https://www.instagram.com/crookscodes",     icon: "instagram", external: true },
  { label: "YouTube",   handle: "@crookscodes",   href: "https://www.youtube.com/@crookscodes",      icon: "youtube",   external: true },
  { label: "X",         handle: "@crookscodes",   href: "https://x.com/crookscodes",                 icon: "x",         external: true },
  { label: "LinkedIn",  handle: "jeremygcrooks",  href: "https://www.linkedin.com/in/jeremygcrooks", icon: "linkedin",  external: true },
  { label: "GitHub",    handle: "@CrooksJeremy",  href: "https://github.com/CrooksJeremy",           icon: "github",    external: true },
  { label: "Discord",   handle: "Say hi",         href: "https://crookscodes.com/discord",           icon: "discord",   external: true },
];

/** Stand-alone button under the socials, pointing at the main site. */
export const portfolio = {
  label: "Go to full portfolio",
  note: "crookscodes.com",
  href: "/",
};
