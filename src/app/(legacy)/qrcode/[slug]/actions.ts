"use server";

// ============================================================
// QR CODES MEDFIT — ações do painel (rodam só no servidor)
// Todas, exceto o login, exigem sessão válida.
// ============================================================

import { revalidatePath } from "next/cache";
import { checkCredentials, createSession, destroySession, isAuthenticated } from "@/lib/qr/auth";
import { readStoreFresh, writeStore } from "@/lib/qr/store";
import {
  RESERVED_SLUGS,
  SLUG_RE,
  STORE_LIMIT_BYTES,
  type QrStore,
  type QrStyle,
} from "@/lib/qr/types";
import { slugify } from "@/lib/qr/slug";

export type ActionResult<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: string };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function requireAuth() {
  if (!isAuthenticated()) throw new Error("Sessão expirada. Entre novamente.");
}

function adminSlug() {
  return (process.env.QR_ADMIN_SLUG || "").toLowerCase();
}

function normalizeUrl(raw: string): string {
  let url = raw.trim();
  if (!url) throw new Error("Informe o link de destino.");
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error("Link de destino inválido.");
  }
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Use um link que comece com http:// ou https://.");
  }
  if (!parsed.hostname.includes(".")) throw new Error("Link de destino inválido.");
  return parsed.toString();
}

function validateSlug(slug: string) {
  if (!SLUG_RE.test(slug)) {
    throw new Error("Código inválido: use letras minúsculas, números e hífen (2 a 40 caracteres).");
  }
  if (slug.length < 2) throw new Error("O código precisa ter ao menos 2 caracteres.");
  if (RESERVED_SLUGS.includes(slug) || slug === adminSlug()) {
    throw new Error("Esse código é reservado. Escolha outro.");
  }
}

function checkSize(store: QrStore) {
  const size = new TextEncoder().encode(JSON.stringify(store)).length;
  // margem de segurança para os metadados do próprio Edge Config
  if (size > STORE_LIMIT_BYTES - 512) {
    throw new Error(
      "Espaço do plano gratuito esgotado. Exclua QR codes antigos ou remova estilos salvos."
    );
  }
}

async function mutate(fn: (store: QrStore) => void): Promise<QrStore> {
  requireAuth();
  const store = await readStoreFresh();
  fn(store);
  checkSize(store);
  await writeStore(store);
  revalidatePath("/qrcode/[slug]", "page");
  return store;
}

function wrap<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  return fn()
    .then((data) => ({ ok: true as const, data }))
    .catch((err: unknown) => ({
      ok: false as const,
      error: err instanceof Error ? err.message : "Erro inesperado.",
    }));
}

// ---------- sessão ----------

export async function loginAction(email: string, password: string): Promise<ActionResult> {
  if (checkCredentials(String(email || ""), String(password || ""))) {
    createSession();
    return { ok: true };
  }
  await sleep(1200); // atrasa tentativas por força bruta
  return { ok: false, error: "E-mail ou senha incorretos." };
}

export async function logoutAction(): Promise<ActionResult> {
  destroySession();
  return { ok: true };
}

// ---------- QR codes ----------

export async function listAction(): Promise<ActionResult<QrStore>> {
  return wrap(async () => {
    requireAuth();
    return readStoreFresh();
  });
}

export async function createAction(input: {
  name: string;
  url: string;
  slug?: string;
}): Promise<ActionResult<QrStore>> {
  return wrap(() =>
    mutate((store) => {
      const name = String(input.name || "").trim().slice(0, 60);
      if (!name) throw new Error("Dê um nome para o QR code.");
      const url = normalizeUrl(String(input.url || ""));
      const slug = (input.slug ? String(input.slug) : slugify(name)).trim().toLowerCase();
      validateSlug(slug);
      if (store[slug]) throw new Error(`Já existe um QR code com o código "${slug}".`);
      store[slug] = {
        n: name,
        u: url,
        a: true,
        c: new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" }),
      };
    })
  );
}

export async function updateAction(
  slug: string,
  patch: { name?: string; url?: string; active?: boolean }
): Promise<ActionResult<QrStore>> {
  return wrap(() =>
    mutate((store) => {
      const entry = store[slug];
      if (!entry) throw new Error("QR code não encontrado.");
      if (patch.name !== undefined) {
        const name = String(patch.name).trim().slice(0, 60);
        if (!name) throw new Error("O nome não pode ficar vazio.");
        entry.n = name;
      }
      if (patch.url !== undefined) entry.u = normalizeUrl(String(patch.url));
      if (patch.active !== undefined) entry.a = Boolean(patch.active);
    })
  );
}

export async function saveStyleAction(
  slug: string,
  style: QrStyle | null
): Promise<ActionResult<QrStore>> {
  return wrap(() =>
    mutate((store) => {
      const entry = store[slug];
      if (!entry) throw new Error("QR code não encontrado.");
      if (style) entry.s = sanitizeStyle(style);
      else delete entry.s;
    })
  );
}

export async function deleteAction(slug: string): Promise<ActionResult<QrStore>> {
  return wrap(() =>
    mutate((store) => {
      if (!store[slug]) throw new Error("QR code não encontrado.");
      delete store[slug];
    })
  );
}

// ---------- utilidades ----------

const HEX = /^#[0-9a-fA-F]{6}$/;
const pick = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(v as T) ? (v as T) : fallback;

function sanitizeStyle(s: QrStyle): QrStyle {
  const out: QrStyle = {
    d: pick(s.d, ["square", "dots", "rounded", "extra-rounded", "classy", "classy-rounded"] as const, "rounded"),
    cs: pick(s.cs, ["square", "dot", "extra-rounded"] as const, "extra-rounded"),
    cd: pick(s.cd, ["square", "dot"] as const, "dot"),
    fg: HEX.test(s.fg) ? s.fg : "#000000",
    bg: s.bg === "transparent" || HEX.test(s.bg) ? s.bg : "#FFFFFF",
    lg: s.lg === "medfit" ? "medfit" : "none",
    m: Math.min(10, Math.max(0, Math.round(Number(s.m) || 0))),
    ec: pick(s.ec, ["L", "M", "Q", "H"] as const, "Q"),
  };
  if (s.fg2 && HEX.test(s.fg2)) {
    out.fg2 = s.fg2;
    out.gt = s.gt === "radial" ? "radial" : "linear";
  }
  if (s.cc && HEX.test(s.cc)) out.cc = s.cc;
  if (out.lg === "medfit") {
    out.ls = Math.min(0.45, Math.max(0.2, Number(s.ls) || 0.3));
  }
  return out;
}
