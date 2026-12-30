import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0D0E12",
          color: "#F4F4F0",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid #262A34",
        }}
      >
        {/* Top Row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#15171D",
                border: "1px solid #3A3F4C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              NH.
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "16px", color: "#A7AAB2" }}>Dhaka, Bangladesh · AUST CSE</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "999px",
              backgroundColor: "rgba(16, 185, 129, 0.16)",
              color: "#34D399",
              padding: "8px 18px",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#10B981",
              }}
            />
            3 First-Author IEEE ICCIT 2026 Papers
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: "28px", color: "#A7AAB2", lineHeight: 1.35 }}>
            {profile.tagline}
          </div>
        </div>

        {/* Bottom Inverted Chalk Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#F4F4F0",
            color: "#111113",
            borderRadius: "18px",
            padding: "22px 28px",
          }}
        >
          <div style={{ display: "flex", gap: "36px", fontSize: "18px", fontWeight: 600 }}>
            <span>Blockchain &amp; Media Provenance</span>
            <span style={{ color: "#8B8B92" }}>·</span>
            <span>Cross-Chain Gossip</span>
            <span style={{ color: "#8B8B92" }}>·</span>
            <span>Bengali RAG &amp; LLM Agents</span>
            <span style={{ color: "#8B8B92" }}>·</span>
            <span>Next.js Full-Stack</span>
          </div>
          <div style={{ fontSize: "17px", color: "#4D4D53", fontWeight: 600 }}>github.com/nahidhossain143</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
