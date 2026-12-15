import { ImageResponse } from "next/og";

export const alt =
  "James Lim — Full-Stack Developer in Singapore, creator of Asciility";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(145deg, #170b17 0%, #0e0b1e 58%, #0a1019 100%)",
          color: "#ffffff",
          fontFamily: "monospace",
          border: "8px solid #67e8f9",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#a5f3fc",
          }}
        >
          <span>Full-Stack Developer · Singapore</span>
          <span style={{ color: "#9ca3af" }}>jameslimzz.me</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1.02,
              color: "#ffffff",
            }}
          >
            James Lim
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 32,
              lineHeight: 1.4,
              color: "#e5e7eb",
              maxWidth: "900px",
            }}
          >
            Building web apps with React &amp; TypeScript — creator of Asciility.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 20,
            color: "#d1d5db",
          }}
        >
          {["TypeScript", "React", "Next.js", "Python", "AI"].map((tag) => (
            <span
              key={tag}
              style={{
                padding: "8px 18px",
                borderRadius: 6,
                border: "2px solid rgba(103, 232, 249, 0.55)",
                background: "rgba(103, 232, 249, 0.08)",
                color: "#cffafe",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
