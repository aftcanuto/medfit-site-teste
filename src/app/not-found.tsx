import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#F0EAE0",
        color: "#0C1411",
        fontFamily: "Inter, system-ui, sans-serif",
        padding: 24,
        textAlign: "center",
      }}
    >
      <div>
        <img src="/midia/img/logo-v.png" alt="MedFit" width={96} height={96} />
        <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: 40, margin: "18px 0 8px" }}>
          Página não encontrada
        </h1>
        <p style={{ color: "#5E6B65", marginBottom: 24 }}>O endereço pode ter mudado. Comece pela página inicial.</p>
        <a
          href="/"
          style={{ background: "#14724F", color: "#fff", padding: "14px 22px", borderRadius: 999, fontWeight: 700, textDecoration: "none" }}
        >
          Ir para o início
        </a>
        <div style={{ display: "flex", height: 6, width: 240, margin: "32px auto 0", borderRadius: 3, overflow: "hidden" }}>
          {["#9AA8A2", "#3E8EC0", "#1D9E75", "#E09A2E", "#C8513A"].map((c) => (
            <span key={c} style={{ flex: 1, background: c }} />
          ))}
        </div>
      </div>
    </main>
  );
}
