import { ImageResponse } from "next/og";

export const alt = "Suhana & Jiban — Wedding Invitation | 14 December 2026";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(145deg, #4b0c1b 0%, #340712 55%, #5c1122 100%)",
          color: "#fbf7f0",
          position: "relative",
          padding: "48px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer Gold Frame */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "2px solid rgba(229, 198, 112, 0.65)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: "34px",
            border: "1px solid rgba(229, 198, 112, 0.3)",
            display: "flex",
          }}
        />

        <div
          style={{
            fontSize: 20,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#e5c670",
            marginBottom: 22,
          }}
        >
          Shubh Vivah • Wedding Invitation
        </div>

        <div
          style={{
            fontSize: 88,
            fontWeight: 600,
            color: "#fdf6e4",
            letterSpacing: "0.04em",
            lineHeight: 1.05,
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <span>Suhana</span>
          <span style={{ color: "#e5c670", fontStyle: "italic", fontSize: 72 }}>
            &amp;
          </span>
          <span>Jiban</span>
        </div>

        <div
          style={{
            width: 220,
            height: 2,
            background:
              "linear-gradient(90deg, transparent, #e5c670, transparent)",
            marginTop: 10,
            marginBottom: 26,
          }}
        />

        <div
          style={{
            fontSize: 30,
            color: "#f4dfaa",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          14 December 2026 • 12 PM onwards
        </div>

        <div
          style={{
            fontSize: 26,
            color: "rgba(251, 247, 240, 0.88)",
            letterSpacing: "0.08em",
          }}
        >
          MM Royal Palace, Bhawanipatna
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 52,
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(229, 198, 112, 0.85)",
          }}
        >
          With love, we invite you
        </div>
      </div>
    ),
    { ...size }
  );
}
