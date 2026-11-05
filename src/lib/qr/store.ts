// ============================================================
// QR CODES MEDFIT — leitura e escrita no Edge Config da Vercel
//
// Leitura pública (redirecionamento): SDK @vercel/edge-config,
// que lê direto da borda da Vercel em poucos milissegundos.
// Leitura/escrita do painel: API REST da Vercel, que sempre
// devolve a versão mais recente (sem atraso de propagação).
//
// Variáveis de ambiente usadas:
//   EDGE_CONFIG          → criada sozinha ao conectar o Edge Config ao projeto
//   QR_EDGE_CONFIG_ID    → id do Edge Config (ecfg_...)
//   QR_VERCEL_TOKEN      → token de acesso da Vercel (só escrita do painel)
//   QR_VERCEL_TEAM_ID    → id do time na Vercel (team_...)
// ============================================================

import { get } from "@vercel/edge-config";
import { STORE_KEY, type QrStore } from "./types";

const API = () => process.env.QR_VERCEL_API || "https://api.vercel.com";

function restConfig() {
  const id = process.env.QR_EDGE_CONFIG_ID;
  const token = process.env.QR_VERCEL_TOKEN;
  const team = process.env.QR_VERCEL_TEAM_ID;
  if (!id || !token) {
    throw new Error(
      "Configuração incompleta: faltam QR_EDGE_CONFIG_ID e/ou QR_VERCEL_TOKEN nas variáveis de ambiente."
    );
  }
  const qs = team ? `?teamId=${encodeURIComponent(team)}` : "";
  return { id, token, qs };
}

/** Leitura pública e rápida, usada pelo redirecionamento. */
export async function readStorePublic(): Promise<QrStore> {
  if (process.env.EDGE_CONFIG) {
    const value = await get<QrStore>(STORE_KEY);
    return value ?? {};
  }
  // Sem conexão direta (ex.: ambiente local): cai para a API REST.
  return readStoreFresh();
}

/** Leitura sempre atualizada, usada pelo painel. */
export async function readStoreFresh(): Promise<QrStore> {
  const { id, token, qs } = restConfig();
  const res = await fetch(
    `${API()}/v1/edge-config/${id}/item/${STORE_KEY}${qs}`,
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
  );
  if (res.status === 404 || res.status === 204) return {};
  if (!res.ok) {
    throw new Error(`Erro ao ler o Edge Config (${res.status}): ${await safeText(res)}`);
  }
  // Edge Config recém-criado responde sem corpo: trata como lista vazia.
  const text = (await res.text()).trim();
  if (!text) return {};
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    throw new Error("Resposta inesperada do Edge Config ao ler os QR codes.");
  }
  if (body && typeof body === "object" && "value" in body) {
    const value = (body as { value?: unknown }).value;
    return isStore(value) ? value : {};
  }
  return isStore(body) ? body : {};
}

function isStore(v: unknown): v is QrStore {
  return !!v && typeof v === "object" && !Array.isArray(v);
}

/** Grava a lista inteira de QR codes. */
export async function writeStore(store: QrStore): Promise<void> {
  const { id, token, qs } = restConfig();
  const res = await fetch(`${API()}/v1/edge-config/${id}/items${qs}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      items: [{ operation: "upsert", key: STORE_KEY, value: store }],
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Erro ao salvar no Edge Config (${res.status}): ${await safeText(res)}`);
  }
}

async function safeText(res: Response) {
  try {
    return (await res.text()).slice(0, 300);
  } catch {
    return "";
  }
}
