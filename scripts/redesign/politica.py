"""Gera a página de Política no visual do site: python3 scripts/redesign/politica.py (dados de /tmp/pol.json, exportados de src/config/content-politica.ts)"""
import json, html, re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
PG = ROOT / "src/redesign/pages"
d = json.load(open("/tmp/pol.json"))
base = (PG / "artigo-retorno.html").read_text()
head = base[: base.index("<main")]
tail = base[base.index('<section class="dark"'):]
tail = re.sub(r'<div class="rel">.*?</div>', '<div class="rel"><a href="/contato/" style="--rc:#1D9E75">Contato e endereço<span>→</span></a><a href="/sobre-a-medfit/" style="--rc:#1D9E75">Quem somos<span>→</span></a><a href="/atestado-medico/" style="--rc:#14724F">Atestado de aptidão física<span>→</span></a></div>', tail, count=1, flags=re.S)
e = html.escape
prazos = "".join(f'<tr><td><b>{e(p["prazo"])}</b><br><small>{e(p["detalhe"])}</small></td><td>{e(p["regra"])}</td></tr>' for p in d["prazos"])
secs = "".join(f'<h2>{i}. {e(s["titulo"])}</h2>' + "".join(f"<p>{e(t)}</p>" for t in s["itens"]) for i, s in enumerate(d["secoes"], 1))
main = f"""<main style="--ac:var(--accent)"><header class="sh ah">
  <div class="wrap shg">
    <div class="rv in">
      <nav class="crumb" aria-label="Você está em" style="position:static;padding:0"><a href="/">Início</a><span>›</span><span>Política de agendamento</span></nav>
      <h1 class="hx">{e(d["title"])} {e(d["titleAccent"])}</h1>
      <p class="lead">{e(d["subtitle"])}</p>
      <p style="font-size:14px;color:var(--muted);margin-top:8px">{e(d["vigencia"])}</p>
    </div>
  </div>
  <div class="sband"></div>
</header>
<section class="bk"><div class="wrap"><article class="art rv">
<h2>{e(d["resumo"]["title"])}</h2>
<p>{e(d["resumo"]["body"])}</p>
<div class="tbw"><table><thead><tr><th>Aviso de cancelamento</th><th>Destino do sinal</th></tr></thead><tbody>{prazos}</tbody></table></div>
{secs}
<div class="acta"><a class="btn" href="{d["final"]["button"]["href"]}" target="_blank" rel="noopener">{e(d["final"]["button"]["label"])} <span>→</span></a><a class="alink" href="{d["pdf"]}" target="_blank" rel="noopener">Baixar a política em PDF →</a></div>
</article></div></section>
"""
(PG / "politica.html").write_text(head + main + tail)
print("ok")
