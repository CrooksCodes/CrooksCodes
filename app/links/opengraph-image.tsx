import { ImageResponse } from "next/og";
import { links, profile } from "@/lib/links";

export const runtime = "edge";
export const alt = `${profile.name} · Links`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function LinksOpenGraphImage() {
  const platforms = links.filter((l) => l.external).map((l) => l.label).join(" · ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a08",
          color: "#f0ede4",
          padding: "72px 80px",
          fontFamily: "Georgia, 'Times New Roman', serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#6a6860",
            fontFamily: "'Courier New', monospace",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#c8a84b" }} />
            <span>Links · {profile.handle}</span>
          </span>
          <span style={{ color: "#f0ede4" }}>
            CrooksCodes<span style={{ color: "#c8a84b" }}>.</span>com
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
          <div
            style={{
              width: 200,
              height: 200,
              borderRadius: 999,
              border: "4px solid #c8a84b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#111110",
              color: "#c8a84b",
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: "0.02em",
              flexShrink: 0,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                fontSize: 26,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#6a6860",
                fontFamily: "'Courier New', monospace",
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <span style={{ width: 56, height: 2, background: "#c8a84b" }} />
              <span>All my links, one place</span>
            </div>
            <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 0.95, letterSpacing: "-0.01em" }}>
              {profile.name}
            </div>
            <div style={{ fontSize: 28, lineHeight: 1.35, fontStyle: "italic", color: "#f0ede4", opacity: 0.85, maxWidth: 760 }}>
              {profile.bio}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 40,
            fontSize: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#6a6860",
            fontFamily: "'Courier New', monospace",
            borderTop: "1px solid rgba(240, 237, 228, 0.12)",
            paddingTop: 28,
          }}
        >
          <span style={{ whiteSpace: "nowrap", flexShrink: 0 }}>crookscodes.com/links</span>
          <span style={{ color: "#f0ede4", textAlign: "right" }}>{platforms}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
