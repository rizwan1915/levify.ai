import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Levify: Hire once, works forever. AI development, AI SEO, VoIP and Real Estate CRM.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public", "levify-wordmark.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f4efe6" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={352} height={120} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, color: "#15120f", lineHeight: 1.05 }}>Get found. Get called.</div>
          <div style={{ fontSize: 72, fontWeight: 700, color: "#dc3800", lineHeight: 1.05 }}>Close faster with AI.</div>
        </div>
        <div style={{ fontSize: 28, color: "#6b635a" }}>Custom AI · AI SEO · WebX VoIP · Real Estate CRM</div>
      </div>
    ),
    size,
  );
}
