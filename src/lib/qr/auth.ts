// ============================================================
// QR CODES MEDFIT — autenticação do painel
//
// A senha NUNCA fica no código: só o hash (scrypt) fica na
// variável de ambiente QR_ADMIN_PASSWORD_HASH.
// Para trocar a senha: node scripts/gerar-hash-senha.mjs
//
// Variáveis de ambiente:
//   QR_ADMIN_EMAIL           → e-mail de login
//   QR_ADMIN_PASSWORD_HASH   → "scrypt$<salt>$<hash>"
//   QR_SESSION_SECRET        → segredo aleatório que assina a sessão
// ============================================================

import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "mf_qr_sess";
const SESSION_DAYS = 30;

function secret() {
  const s = process.env.QR_SESSION_SECRET;
  if (!s || s.length < 32) {
    throw new Error("QR_SESSION_SECRET ausente ou curto demais.");
  }
  return s;
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export function checkCredentials(email: string, password: string): boolean {
  const expectedEmail = (process.env.QR_ADMIN_EMAIL || "").trim().toLowerCase();
  const stored = process.env.QR_ADMIN_PASSWORD_HASH || "";
  const [algo, salt, hash] = stored.split("$");
  if (!expectedEmail || algo !== "scrypt" || !salt || !hash) return false;

  const derived = scryptSync(password, Buffer.from(salt, "hex"), 64).toString("hex");
  const emailOk = safeEqual(email.trim().toLowerCase(), expectedEmail);
  const passOk = safeEqual(derived, hash);
  return emailOk && passOk;
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createSession() {
  const exp = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ exp })).toString("base64url");
  const token = `${payload}.${sign(payload)}`;
  cookies().set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/qrcode",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export function destroySession() {
  cookies().set(COOKIE, "", { path: "/qrcode", maxAge: 0 });
}

export function isAuthenticated(): boolean {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  try {
    if (!safeEqual(sig, sign(payload))) return false;
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}
