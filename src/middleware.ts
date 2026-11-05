// ============================================================
// QR CODES MEDFIT — redirecionamento
//
// medfit.med.br/qrcode/<codigo>/  →  destino cadastrado no painel
//
// - Código ativo      → redireciona (307, para que trocas de destino
//                       valham na hora, sem cache no celular)
// - Código desativado → página neutra "link indisponível"
// - Código inexistente→ a mesma página neutra
// - Caminho do painel → segue para o painel (com login)
//
// Só roda em /qrcode/*; o resto do site não passa por aqui.
// ============================================================

import { NextResponse, type NextRequest } from "next/server";
import { readStorePublic } from "@/lib/qr/store";

export const config = {
  matcher: ["/qrcode/:path*"],
};

export async function middleware(req: NextRequest) {
  const parts = req.nextUrl.pathname.split("/").filter(Boolean); // ["qrcode", "<slug>"]
  const slug = (parts[1] || "").toLowerCase();
  const adminSlug = (process.env.QR_ADMIN_SLUG || "").toLowerCase();

  // /qrcode sozinho: não existe nada aqui.
  if (!slug) return unavailable(req);

  // Painel: deixa passar para a página (que exige login).
  if (adminSlug && slug === adminSlug) {
    return NextResponse.next();
  }

  // Página neutra: deixa passar.
  if (slug === "indisponivel" && parts.length === 2) {
    return NextResponse.next();
  }

  // Qualquer subcaminho além do código não existe.
  if (parts.length > 2) return unavailable(req);

  try {
    const store = await readStorePublic();
    const entry = store[slug];
    if (entry && entry.a && /^https?:\/\//i.test(entry.u)) {
      const res = NextResponse.redirect(entry.u, 307);
      res.headers.set("Cache-Control", "no-store");
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
      return res;
    }
  } catch (err) {
    console.error("[qrcode] falha ao ler o Edge Config:", err);
  }

  return unavailable(req);
}

function unavailable(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = "/qrcode/indisponivel/";
  const res = NextResponse.rewrite(url);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
