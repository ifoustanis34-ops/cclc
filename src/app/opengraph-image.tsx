import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "CCLC S.A. — Un Camerounais, un logement. Projet présidentiel de 100 000 logements sociaux au Cameroun.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/cclc-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#072614",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", height: 10 }}>
          <div style={{ flex: 1, background: "#05951c" }} />
          <div style={{ flex: 1, background: "#ed0006" }} />
          <div style={{ flex: 1, background: "#fefa13" }} />
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "0 80px", gap: 64 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: 26, letterSpacing: 6, color: "#f2e34a", fontWeight: 700 }}>CCLC S.A.</div>
            <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, marginTop: 24, textTransform: "uppercase" }}>
              Un Camerounais, un logement
            </div>
            <div style={{ fontSize: 30, marginTop: 28, color: "rgba(255,255,255,0.75)", lineHeight: 1.3 }}>
              Projet présidentiel de construction de 100 000 logements sociaux au Cameroun
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={300} height={300} alt="" style={{ borderRadius: 9999 }} />
        </div>
        <div style={{ display: "flex", padding: "0 80px 44px", fontSize: 22, color: "rgba(255,255,255,0.55)" }}>
          Cameroun Construction Logistique Consulting S.A.
        </div>
      </div>
    ),
    size,
  );
}
