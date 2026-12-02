import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The home-screen icon on phones, drawn from the same artwork as the tab icon. */
export default function AppleIcon() {
  // Read synchronously, so the image can be generated once at build time.
  const svg = readFileSync(path.join(process.cwd(), "src/app/icon.svg"));
  // Phones round the corners themselves, so fill the square edge to edge.
  const square = svg.toString().replace(' rx="14"', "");
  const source = `data:image/svg+xml;base64,${Buffer.from(square).toString("base64")}`;

  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img src={source} width={size.width} height={size.height} />,
    size,
  );
}
