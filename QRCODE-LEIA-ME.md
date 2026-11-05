# QR Codes MedFit

QR codes permanentes no domínio da MedFit, com painel privado para trocar o
destino, desativar e personalizar cada código.

## Como funciona

- O QR code impresso aponta para `https://www.medfit.med.br/qrcode/<codigo>/`.
- Esse endereço redireciona para o destino cadastrado no painel.
- Trocar o destino ou desativar vale para todos os QR codes já impressos.
- Os dados ficam no **Edge Config** da Vercel (gratuito, não pausa).
- Código desativado ou inexistente mostra uma página neutra "Link indisponível".

## Painel

- Fica em `/qrcode/<QR_ADMIN_SLUG>/`. O caminho secreto está só na variável de
  ambiente, nunca no código (este repositório é público).
- Não tem link no site, não entra no Google (noindex + X-Robots-Tag) e exige login.

## Variáveis de ambiente (Vercel → medfit-site-teste → Settings → Environment Variables)

| Variável | O que é |
|---|---|
| `EDGE_CONFIG` | Criada sozinha ao conectar o Edge Config ao projeto |
| `QR_EDGE_CONFIG_ID` | Id do Edge Config (`ecfg_...`) |
| `QR_VERCEL_TOKEN` | Token de acesso da Vercel (usado só para o painel gravar) |
| `QR_VERCEL_TEAM_ID` | Id do time na Vercel (`team_...`) |
| `QR_ADMIN_EMAIL` | E-mail de login do painel |
| `QR_ADMIN_PASSWORD_HASH` | Hash da senha (nunca a senha em si) |
| `QR_SESSION_SECRET` | Segredo aleatório que assina o login |
| `QR_ADMIN_SLUG` | Caminho secreto do painel |
| `QR_PUBLIC_BASE` | Opcional. Padrão: `https://www.medfit.med.br/qrcode/` |

## Trocar a senha

```powershell
node scripts/gerar-hash-senha.mjs "NovaSenhaAqui"
```

Cole o resultado em `QR_ADMIN_PASSWORD_HASH` na Vercel e faça um novo deploy
(Deployments → ⋯ → Redeploy).

## Limites do plano gratuito

- Edge Config: 8 KB no total. Cada QR code ocupa cerca de 120 bytes, ou ~290 com
  estilo salvo. O painel mostra o espaço usado.
- 250 gravações por mês (cada criação, edição ou ativação conta uma).

## Arquivos

- `src/middleware.ts` → redirecionamento de `/qrcode/*`
- `src/app/qrcode/[slug]/` → painel (login, lista, personalização)
- `src/app/qrcode/indisponivel/` → página neutra
- `src/lib/qr/` → armazenamento, autenticação e renderização do QR
