import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #5c1122 0%, #340712 100%)",
          borderRadius: "16px",
          border: "2px solid #e5c670",
          color: "#f5df9c",
          fontFamily: "Georgia, serif",
          fontSize: "24px",
          fontWeight: 700,
          letterSpacing: "0.02em",
        }}
      >
        S&amp;J
      </div>
    ),
    { ...size }
  );
}
