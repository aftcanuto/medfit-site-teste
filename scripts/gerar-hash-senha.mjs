// ============================================================
// Gera o hash da senha do painel de QR codes.
//
// Uso (na pasta do projeto):
//   node scripts/gerar-hash-senha.mjs "SuaNovaSenha"
//
// Copie o resultado para a variável QR_ADMIN_PASSWORD_HASH
// na Vercel (Settings → Environment Variables) e faça um
// novo deploy. A senha em si nunca fica salva em lugar nenhum.
// ============================================================
import { randomBytes, scryptSync } from "crypto";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error('Uso: node scripts/gerar-hash-senha.mjs "SuaNovaSenha"  (mínimo 8 caracteres)');
  process.exit(1);
}
const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64).toString("hex");
console.log(`scrypt$${salt.toString("hex")}$${hash}`);
