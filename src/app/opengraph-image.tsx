import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_NAME, TAGLINE } from "@/lib/site";

export const alt = `${SITE_NAME}: ${TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when a link to the app or to someone's page is shared. */
export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "src/app/icon.svg"), "base64");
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
          color: "white",
          background: "linear-gradient(135deg, #7c3aed, #db2777 55%, #f97316)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into the picture, not shown on a page */}
        <img src={`data:image/svg+xml;base64,${logo}`} alt="" width={180} height={180} />
        <div style={{ marginTop: 36, fontSize: 100, letterSpacing: -3 }}>{SITE_NAME}</div>
        <div style={{ marginTop: 8, fontSize: 42, opacity: 0.9 }}>{TAGLINE}</div>
      </div>
    ),
    size,
  );
}
