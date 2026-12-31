import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — Immobilier & véhicules importés du Burkina Faso`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Image de partage Open Graph générée à la compilation (aucun fichier binaire dans le dépôt). */
// Route de métadonnées : toujours générée à la compilation (compatible export statique).
export const dynamic = "force-static";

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
          padding: "72px 80px",
          background: "linear-gradient(135deg, #070f1f 0%, #0b1a33 60%, #11254a 100%)",
          color: "#f7f4ee",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              border: "2px solid #d8bc7c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#e6d3a4",
              fontSize: 34,
              fontStyle: "italic",
            }}
          >
            Aï
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontSize: 30, fontStyle: "italic" }}>{site.name}</div>
            <div style={{ fontSize: 14, letterSpacing: 6, color: "#d8bc7c", textTransform: "uppercase" }}>Burkina Faso</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 900 }}>
          <div style={{ width: 120, height: 2, background: "#c6a25c" }} />
          <div style={{ display: "flex", flexDirection: "column", fontSize: 68, lineHeight: 1.08 }}>
            <span>De la vision aux opportunités,</span>
            <span style={{ fontStyle: "italic", color: "#e6d3a4" }}>donnons vie à vos projets.</span>
          </div>
          <div style={{ display: "flex", gap: 18, fontSize: 18, fontFamily: "sans-serif", color: "rgba(247,244,238,0.75)" }}>
            <span style={{ border: "1px solid rgba(247,244,238,0.3)", borderRadius: 999, padding: "10px 18px" }}>A Immobilier</span>
            <span style={{ border: "1px solid rgba(247,244,238,0.3)", borderRadius: 999, padding: "10px 18px" }}>Véhicules importés de Chine</span>
            <span style={{ border: "1px solid rgba(247,244,238,0.3)", borderRadius: 999, padding: "10px 18px" }}>Contact sur WhatsApp</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
