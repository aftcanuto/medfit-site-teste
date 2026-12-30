import type { Metadata } from "next";
import { RedesignPage, pageMetadata } from "@/redesign/site";

// Os serviços vêm da Vitrine do sistema Diagnóstico Fisiometabólico
// (avaliacao.medfit.med.br/produtos/vitrine), pela função pública vitrine_publica_v2.
// A página é refeita a cada 10 minutos: o que for alterado na Vitrine aparece aqui
// sem publicar o site de novo. O agendamento e o pagamento continuam na Vitrine.
export const revalidate = 600;

const SUPABASE_URL = "https://kjfhhrdfsgvdqygbvmwb.supabase.co";
const SUPABASE_KEY = "sb_publishable_RILBXi2X6tC49b6F05nr0w_A9HW-JPg"; // chave pública (só leitura)
const CLINICA_ID = "e51ea29c-03ee-411e-906d-5726b67ac92f"; // MedFit Saúde e Bem-estar
const VITRINE = `https://avaliacao.medfit.med.br/catalogo/${CLINICA_ID}`;

// Enquanto a loja não for lançada, a página fica fora do Google.
const PUBLICADA = false;

export const metadata: Metadata = {
  ...pageMetadata("servicos"),
  ...(PUBLICADA ? {} : { robots: { index: false, follow: false } }),
};

type Item = {
  id: string;
  nome: string;
  subtitulo: string | null;
  descricao: string | null;
  selo: string | null;
  imagem_url: string | null;
  imagem_posicao_x: number | null;
  imagem_posicao_y: number | null;
  imagem_zoom?: number | null;
  itens_inclusos: string[] | null;
  duracao_minutos: number | null;
  preco: number | string | null;
  preco_sob_consulta: boolean | null;
  destaque: boolean | null;
  tipo_comercial: string | null;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function preco(p: Item) {
  const n = Number(p.preco);
  if (p.preco_sob_consulta || p.preco === null || !Number.isFinite(n) || n <= 0) return "Sob consulta";
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: n % 1 ? 2 : 0 });
}

function duracao(min: number | null) {
  if (!min) return "";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

async function vitrine(): Promise<Item[] | null> {
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/vitrine_publica_v2`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_clinica: CLINICA_ID }),
      next: { revalidate },
    });
    if (!r.ok) return null;
    return (await r.json()) as Item[];
  } catch {
    return null;
  }
}

function card(p: Item) {
  const pos = `${p.imagem_posicao_x ?? 50}% ${p.imagem_posicao_y ?? 50}%`;
  const href = `${VITRINE}?vista=todos#produto-${p.id}`;
  const dur = duracao(p.duracao_minutos);
  // Mesmo enquadramento da Vitrine: ponto de foco (X/Y) e zoom.
  // Zoom abaixo de 100% mostra a foto inteira sobre um fundo desfocado dela mesma.
  const zoom = Math.min(180, Math.max(60, Number(p.imagem_zoom) || 100));
  const src = p.imagem_url ? esc(p.imagem_url) : "";
  const img = !p.imagem_url
    ? `<span class="ph">MedFit</span>`
    : zoom < 100
      ? `<img class="bg" src="${src}" alt="" aria-hidden="true" loading="lazy"><img class="ct" src="${src}" alt="${esc(p.nome)}" loading="lazy" style="object-position:${pos}">`
      : `<img src="${src}" alt="${esc(p.nome)}" loading="lazy" style="object-position:${pos};transform:scale(${zoom / 100});transform-origin:${pos}">`;
  return `<a class="lp" href="${esc(href)}" target="_blank" rel="noopener"><div class="im">${img}</div>
<div class="bd"><span class="tag">${esc(p.selo || (p.tipo_comercial === "combo" ? "Pacote" : "Serviço"))}</span>
<h2>${esc(p.nome)}</h2><p>${esc(p.subtitulo || "")}</p>
<div class="ft"><b>${preco(p)}</b><small>${esc(dur)}</small><em><i>Ver e agendar </i>→</em></div></div></a>`;
}

function secao(titulo: string, itens: Item[]) {
  if (!itens.length) return "";
  return `<div class="lcat"><span>${titulo}</span><i></i></div><div class="lg">${itens.map(card).join("")}</div>`;
}

export default async function Page() {
  const lista = await vitrine();
  let html: string;
  if (!lista) {
    html = `<div class="lvz">Não foi possível carregar os serviços agora. Veja a <a href="${VITRINE}" target="_blank" rel="noopener">vitrine completa</a> ou fale com a equipe pelo WhatsApp: (31) 99599-5428.</div>`;
  } else if (!lista.length) {
    html = `<div class="lvz">Em breve, os serviços e pacotes da MedFit aqui.</div>`;
  } else {
    html =
      secao("Pacotes", lista.filter((p) => p.tipo_comercial === "combo")) +
      secao("Serviços", lista.filter((p) => p.tipo_comercial !== "combo"));
  }
  return <RedesignPage name="servicos" replace={{ "<!--PRODUTOS-->": html }} />;
}
