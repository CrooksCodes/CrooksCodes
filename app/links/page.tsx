import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Grain } from "@/components/links/Grain";
import { LinkIconGlyph } from "@/components/links/LinkIcons";
import { links, portfolio, profile } from "@/lib/links";
import "./links.css";

const platformList = links
  .filter((l) => l.external)
  .map((l) => l.label)
  .join(", ")
  .replace(/, ([^,]*)$/, " and $1");

const pageTitle = `${profile.name} · Links`;
const description = `${profile.name} (${profile.handle}) on ${platformList}. ${profile.bio}`;

export const metadata: Metadata = {
  title: "Links",
  description,
  alternates: { canonical: "/links" },
  openGraph: {
    type: "profile",
    url: "/links",
    siteName: "CrooksCodes",
    title: pageTitle,
    description,
    locale: "en_CA",
    firstName: "Jeremy",
    lastName: "Crooks",
    username: profile.handle.replace(/^@/, ""),
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
  },
};

export default function LinksPage() {
  return (
    <main className="links-page">
      <Grain />

      <header className="links-head">
        <div className="links-avatar">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={profile.name}
              width={208}
              height={208}
              priority
              className="links-avatar-img"
            />
          ) : (
            <span className="links-avatar-fallback" aria-hidden="true">
              {profile.initials}
            </span>
          )}
        </div>
        <p className="links-kicker">{profile.handle}</p>
        <h1 className="links-name">{profile.name}</h1>
        <p className="links-bio">{profile.bio}</p>
      </header>

      <nav className="links-nav" aria-label="Social links">
        <ol className="links-list">
          {links.map((link, i) => {
            const inner = (
              <>
                <span className="links-item-fill" aria-hidden="true" />
                <span className="links-item-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="links-item-icon">
                  <LinkIconGlyph name={link.icon} />
                </span>
                <span className="links-item-label">{link.label}</span>
                <span className="links-item-handle">{link.handle}</span>
                <span className="links-item-arrow" aria-hidden="true">
                  {link.external ? "↗" : "→"}
                </span>
              </>
            );
            return (
              <li key={link.href}>
                {link.external ? (
                  <a
                    className="links-item"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} (opens in a new tab)`}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link className="links-item" href={link.href}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <Link className="links-cta" href={portfolio.href}>
        <span className="links-cta-icon">
          <LinkIconGlyph name="portfolio" />
        </span>
        <span className="links-cta-label">{portfolio.label}</span>
        <span className="links-cta-note">{portfolio.note}</span>
        <span className="links-cta-arrow" aria-hidden="true">→</span>
      </Link>

      <footer className="links-foot">
        <span>CrooksCodes<em>.</em>com</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
