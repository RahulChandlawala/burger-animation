import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when the site is shared. */
export default function OpenGraphImage() {
  const svg = readFileSync(path.join(process.cwd(), "src/app/icon.svg"));
  const icon = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: site.color,
        color: "#fff3da",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img src={icon} width={190} height={190} />
      <div style={{ fontSize: 190, color: "#ffb915", lineHeight: 1.1 }}>
        {site.name}
      </div>
      <div style={{ fontSize: 44 }}>Griddle-pressed burgers, piled high.</div>
    </div>,
    size,
  );
}
