import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · ${profile.heroHeadline}`;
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
          backgroundColor: "#090A0E",
          color: "#F3F3F0",
          padding: "60px 72px",
          fontFamily: "sans-serif",
          border: "1px solid #202430",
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
                backgroundColor: "#101218",
                border: "1px solid #323848",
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
              <span style={{ fontSize: "17px", color: "#9FA3AD" }}>
                Dhaka, Bangladesh · Dept. of CSE, AUST
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "999px",
              backgroundColor: "rgba(20, 184, 166, 0.16)",
              color: "#2DD4BF",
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
                backgroundColor: "#14B8A6",
              }}
            />
            First Author · 3 IEEE ICCIT 2026 Papers
          </div>
        </div>

        {/* Center Identity & Research Thesis */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "1020px" }}>
          <div style={{ fontSize: "62px", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.06 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: "28px", color: "#D4D6DD", lineHeight: 1.32, fontWeight: 500 }}>
            {profile.heroHeadline}
          </div>
        </div>

        {/* Bottom Pillar Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#F8F8F5",
            color: "#101114",
            borderRadius: "16px",
            padding: "20px 28px",
          }}
        >
          <div style={{ display: "flex", gap: "28px", fontSize: "17px", fontWeight: 600 }}>
            <span>C2PA Media Provenance</span>
            <span style={{ color: "#8B8B92" }}>·</span>
            <span>Cross-Chain Trust</span>
            <span style={{ color: "#8B8B92" }}>·</span>
            <span>Bengali RAG &amp; NLI Audit</span>
            <span style={{ color: "#8B8B92" }}>·</span>
            <span>LLM Agent Evaluation</span>
          </div>
          <div style={{ fontSize: "16px", color: "#0F766E", fontWeight: 700 }}>
            md-nahid-hossain.netlify.app
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
