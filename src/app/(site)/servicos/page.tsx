import type { Metadata } from "next";
import { RedesignPage, pageMetadata } from "@/redesign/site";

// Os produtos vêm do sistema Diagnóstico Fisiometabólico (Supabase), pela função
// pública catalogo_publico. A página é refeita a cada 10 minutos: preço ou produto
// alterado no sistema aparece aqui sem publicar o site de novo.
export const revalidate = 600;

const SUPABASE_URL = "https://kjfhhrdfsgvdqygbvmwb.supabase.co";
const SUPABASE_KEY = "sb_publishable_RILBXi2X6tC49b6F05nr0w_A9HW-JPg"; // chave pública (só leitura)
const CLINICA_ID = "e51ea29c-03ee-411e-906d-5726b67ac92f"; // MedFit Saúde e Bem-estar
const WHATSAPP = "5531995995428";

// Enquanto a loja não for lançada, a página fica fora do Google.
const PUBLICADA = false;

export const metadata: Metadata = {
  ...pageMetadata("servicos"),
  ...(PUBLICADA ? {} : { robots: { index: false, follow: false } }),
};

type Produto = {
  id: string;
  nome: string;
  descricao: string | null;
  preco: number | string | null;
  duracao_minutos: number | null;
  imagem_url: string | null;
  beneficios: unknown;
  cta_texto: string | null;
  cta_url: string | null;
  destaque_comercial: boolean | null;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function lista(v: unknown): string[] {
  if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
  if (typeof v === "string") return v.split("\n").map((x) => x.trim()).filter(Boolean);
  return [];
}

function preco(v: Produto["preco"]) {
  const n = Number(v);
  if (v === null || v === "" || !Number.isFinite(n) || n <= 0) return null;
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function duracao(min: number | null) {
  if (!min) return "";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

// Nomes cadastrados em caixa alta aparecem com iniciais maiúsculas.
function nome(s: string) {
  if (s !== s.toUpperCase()) return s;
  const minus = ["de", "da", "do", "e", "para", "com"];
  return s
    .toLowerCase()
    .split(" ")
    .map((w, i) => (i > 0 && minus.includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

async function produtos(): Promise<Produto[] | null> {
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/catalogo_publico`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_clinica: CLINICA_ID }),
      next: { revalidate },
    });
    if (!r.ok) return null;
    return (await r.json()) as Produto[];
  } catch {
    return null;
  }
}

function card(p: Produto) {
  const titulo = nome(p.nome);
  const valor = preco(p.preco);
  const dur = duracao(p.duracao_minutos);
  const itens = lista(p.beneficios);
  const msg = encodeURIComponent(`Olá! Vim pelo site e tenho interesse em: ${titulo}.`);
  const href = p.cta_url?.trim() || `https://wa.me/${WHATSAPP}?text=${msg}`;
  const cta = p.cta_texto?.trim() || "Tenho interesse";
  return `<article class="lp${p.destaque_comercial ? " fx" : ""}">
${p.imagem_url ? `<div class="im"><img src="${esc(p.imagem_url)}" alt="${esc(titulo)}" loading="lazy"></div>` : ""}
<div class="bd">${p.destaque_comercial ? '<span class="tag">Destaque</span>' : ""}
<h2>${esc(titulo)}</h2>${p.descricao ? `<p>${esc(p.descricao)}</p>` : ""}
${itens.length ? `<ul>${itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
<div class="ft"><div class="pr"><b>${valor ?? "Consulte"}</b><small>${esc(dur)}</small></div>
<a class="btn" href="${esc(href)}" target="_blank" rel="noopener">${esc(cta)} <span>→</span></a></div></div></article>`;
}

export default async function Page() {
  const lista_ = await produtos();
  const html = !lista_
    ? `<div class="lvz">Não foi possível carregar os serviços agora. Fale com a equipe pelo WhatsApp: (31) 99599-5428.</div>`
    : lista_.length
      ? `<div class="lg">${lista_.map(card).join("")}</div>`
      : `<div class="lvz">Em breve, os serviços e pacotes da MedFit aqui.</div>`;
  return <RedesignPage name="servicos" replace={{ "<!--PRODUTOS-->": html }} />;
}
