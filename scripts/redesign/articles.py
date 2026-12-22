"""Gera /artigos/ e as páginas de cada artigo a partir de sobre.html (nav, menu, rodapé e scripts)."""
import json, re
from pathlib import Path

ROOT = Path("/home/claude/medsrc/repo")
PG = ROOT / "src/redesign/pages"
base = (PG / "sobre.html").read_text()
HEAD = base[: base.index("<main>")].replace("--pc:#14724F", "--pc:#1D9E75")
TAIL = base[base.index("<!-- ============ RODAPÉ PADRÃO"):]
WA = "https://wa.me/5531995995428?text=Ol%C3%A1%21%20Vim%20pelos%20artigos%20do%20site%20e%20quero%20agendar."

AUTHOR = ("André Canuto", "Profissional de Educação Física · CREF 063968-G/MG · Antropometrista ISAK nível 1")

ARTS = [
 dict(key="artigo-vo2max", slug="o-que-e-vo2max", color="var(--z4)",
  title="O que é VO₂máx e para que serve",
  desc="VO₂máx é a maior quantidade de oxigênio que o corpo consegue usar durante o exercício. Veja como ele é medido e como os resultados orientam o treino.",
  lead="O indicador mais usado para descrever a aptidão cardiorrespiratória, e como ele vira zonas de treino.",
  cta=("/vo2/", "Agende o seu teste de VO₂máx"), rel=["artigo-zonas", "artigo-treino"],
  body="""
<p>VO₂máx é a maior quantidade de oxigênio que o seu corpo consegue captar, transportar e usar por minuto durante um exercício intenso. Ele é expresso em mililitros de oxigênio por quilo de massa corporal por minuto (mL/kg/min) e é um dos indicadores mais usados para descrever a aptidão cardiorrespiratória.</p>
<h2>Por que ele importa</h2>
<p>Um VO₂máx mais alto indica um sistema cardiorrespiratório mais preparado para o esforço. Na saúde, a aptidão cardiorrespiratória está associada a menor risco cardiovascular e de mortalidade. No esporte, ajuda a explicar o desempenho em provas de resistência, como corrida, Hyrox e o teste de corrida dos concursos.</p>
<h2>Como é medido na MedFit</h2>
<p>O teste é feito em esteira, com ventilometria esportiva: o avaliado usa uma máscara que mede a ventilação durante todo o esforço. A esteira fica a 1% de inclinação e a velocidade começa em 5 km/h, aumentando 1 km/h a cada estágio até o limite do avaliado. A frequência cardíaca é registrada o tempo todo.</p>
<h2>O que você recebe</h2>
<ul>
<li>VO₂máx, com classificação para idade e sexo.</li>
<li>Limiares 1 e 2, os pontos em que o esforço muda de natureza.</li>
<li>Velocidade aeróbia máxima (VAM) e frequência cardíaca de pico.</li>
<li>Recuperação da frequência cardíaca após o esforço.</li>
<li>Zonas de treino em frequência cardíaca e em ritmo, calculadas a partir do seu teste.</li>
<li>Cartão de configuração do relógio e guia de interpretação do laudo.</li>
</ul>
<h2>Com que frequência repetir</h2>
<p>A cada ciclo de treinamento, por volta de 12 semanas, ou depois de uma mudança importante na rotina de treino. Assim as zonas acompanham a sua evolução.</p>
<h2>Para quem serve</h2>
<p>Para quem corre ou pratica esportes de resistência, para quem vai prestar concurso com teste de corrida e para quem quer começar a treinar sabendo a intensidade certa.</p>
"""),
 dict(key="artigo-treino", slug="treino-a-partir-da-avaliacao", color="var(--z3)",
  title="Treinar a partir da avaliação",
  desc="Como uma avaliação física completa define o ponto de partida, a intensidade e as prioridades do treino, e como as reavaliações mostram a sua evolução.",
  lead="Ponto de partida, intensidade certa e prioridades claras: o que os seus dados mudam no treino.",
  cta=("/avaliacao/", "Conheça a avaliação física completa"), rel=["artigo-vo2max", "artigo-bioimpedancia"],
  body="""
<p>Começar a treinar já é um bom passo. A avaliação física faz cada hora de treino render mais: mostra de onde você parte, onde estão as prioridades e em que intensidade treinar. Depois, as reavaliações mostram o quanto você evoluiu.</p>
<h2>O ponto de partida</h2>
<p>Uma avaliação completa reúne, num mesmo dia, informações que orientam o plano:</p>
<ul>
<li>Composição corporal: massa muscular, massa adiposa e massa óssea.</li>
<li>Força e potência, com a simetria entre os lados.</li>
<li>Resistência muscular, com classificação por idade e sexo.</li>
<li>Flexibilidade e mobilidade.</li>
<li>Aptidão aeróbia: VO₂máx, limiares e zonas de treino.</li>
<li>Biomecânica da corrida, para quem corre.</li>
</ul>
<h2>A intensidade certa para você</h2>
<p>Pessoas diferentes reagem de formas diferentes ao mesmo percentual de esforço. Em um estudo com adultos treinados, exercitar-se no mesmo percentual do VO₂máx gerou níveis de lactato muito diferentes de uma pessoa para outra<sup><a href="#f1">1</a></sup>. Por isso, as zonas de treino são mais precisas quando partem dos limiares medidos no seu teste, e não só de fórmulas pela idade.</p>
<p>Num estudo randomizado com adultos sedentários, 12 semanas de treino com intensidade definida pelos limiares ventilatórios geraram ganhos maiores de VO₂máx do que o treino por percentual da reserva da frequência cardíaca. No grupo dos limiares, todos os participantes melhoraram; no outro, cerca de 4 em cada 10<sup><a href="#f2">2</a></sup>. O estudo é pequeno, com 36 pessoas, mas vai na mesma direção de outros trabalhos sobre individualizar a intensidade.</p>
<h2>Prioridades claras</h2>
<p>A avaliação mostra onde há mais a ganhar: uma diferença de força entre as pernas, pouca mobilidade num movimento importante para o seu esporte, resistência muscular abaixo do esperado ou uma composição corporal que pede atenção. O treino passa a dar mais tempo ao que mais precisa.</p>
<h2>Mais segurança para começar</h2>
<p>A triagem antes do exercício e os sinais vitais ajudam a identificar quem precisa de avaliação médica antes de aumentar a intensidade. Na MedFit, quando algum achado pede atenção, a Dra. Denise faz a avaliação médica antes da progressão do treino.</p>
<h2>A evolução em números</h2>
<p>A cada 8 a 12 semanas, a reavaliação repete os mesmos testes, com os mesmos métodos. Assim você vê o que mudou, e o plano é ajustado a partir dos novos resultados.</p>
<div class="refs"><b>Referências</b><ol>
<li id="f1">Scharhag-Rosenberger F. et al. Exercise at given percentages of VO₂max: heterogeneous metabolic responses between individuals. <i>J Sci Med Sport</i>, 2010. <a href="https://pubmed.ncbi.nlm.nih.gov/19230766/" target="_blank" rel="noopener">PubMed</a></li>
<li id="f2">Wolpern A. E. et al. Is a threshold-based model a superior method to the relative percent concept for establishing individual exercise intensity? <i>BMC Sports Sci Med Rehabil</i>, 2015. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4491229/" target="_blank" rel="noopener">Artigo completo</a></li>
</ol></div>
"""),
 dict(key="artigo-zonas", slug="zonas-de-treino", color="var(--z5)",
  title="Zonas de treino na prática",
  desc="O que são as zonas de treino Z1 a Z5, por que elas devem vir de um teste e como usá-las no relógio para treinar na intensidade certa.",
  lead="O que cada zona trabalha, como distribuir a semana e como levar as zonas para o relógio.",
  cta=("/vo2/", "Descubra as suas zonas com o teste de VO₂máx"), rel=["artigo-vo2max", "artigo-treino"],
  body="""
<p>Zonas de treino são faixas de intensidade, de Z1 a Z5, definidas pela frequência cardíaca ou pelo ritmo. Cada zona tem um objetivo diferente no treino, e respeitar essas faixas ajuda a evoluir com menos desgaste.</p>
<h2>Por que as zonas devem vir de um teste</h2>
<p>Fórmulas pela idade estimam a frequência cardíaca máxima, mas não mostram onde estão os seus limiares. Duas pessoas com a mesma idade e a mesma frequência máxima podem ter limiares em pontos bem diferentes. No teste de VO₂máx, os limiares 1 e 2 são identificados no seu próprio esforço, e as zonas são calculadas a partir deles.</p>
<h2>O que cada zona trabalha</h2>
<div class="tbw"><table>
<thead><tr><th>Zona</th><th>Sensação</th><th>Para que serve</th></tr></thead>
<tbody>
<tr><td><span class="zn" style="--c:var(--z1)">Z1</span></td><td>Muito leve, conversa fácil</td><td>Recuperação e aquecimento</td></tr>
<tr><td><span class="zn" style="--c:var(--z2)">Z2</span></td><td>Leve, ainda dá para conversar</td><td>Base aeróbia, a maior parte do volume</td></tr>
<tr><td><span class="zn" style="--c:var(--z3)">Z3</span></td><td>Moderada, frases curtas</td><td>Ritmo sustentado, entre os limiares 1 e 2</td></tr>
<tr><td><span class="zn" style="--c:var(--z4)">Z4</span></td><td>Forte, poucas palavras</td><td>Treinos de limiar, resistência a ritmo alto</td></tr>
<tr><td><span class="zn" style="--c:var(--z5)">Z5</span></td><td>Muito forte, sem conversa</td><td>Intervalados curtos e capacidade máxima</td></tr>
</tbody></table></div>
<h2>Como distribuir a semana</h2>
<p>A maior parte do volume costuma ficar nas zonas leves, com uma fração menor em intensidades altas. Distribuições polarizadas e piramidais funcionam; a escolha depende da rotina, do objetivo e de como você responde ao treino. O plano é ajustado nas reavaliações.</p>
<h2>No relógio</h2>
<p>Junto com o laudo do teste, a MedFit entrega um cartão de configuração do relógio com as suas zonas em frequência cardíaca e ritmo, para você cadastrar uma vez e treinar com elas no pulso.</p>
<h2>Quando atualizar</h2>
<p>A cada ciclo de treinamento, por volta de 12 semanas, ou depois de uma mudança importante no treino. Com a evolução, os limiares mudam e as zonas também.</p>
"""),
 dict(key="artigo-bioimpedancia", slug="bioimpedancia", color="var(--z2)",
  title="O que a bioimpedância mostra",
  desc="O que a bioimpedância mede, qual o preparo para o exame e por que ela é usada junto com a antropometria ISAK na avaliação da composição corporal.",
  lead="Massa muscular, massa adiposa e água corporal: o que o exame informa e como se preparar.",
  cta=("/avaliacao/", "Avaliação física completa"), rel=["artigo-treino", "artigo-vo2max"],
  extra=("/emagrecimento/", "Emagrecimento com acompanhamento médico"),
  body="""
<p>A bioimpedância é um exame rápido e sem dor que estima a composição corporal: massa muscular, massa adiposa, massa óssea e água corporal. Uma corrente elétrica muito fraca passa pelo corpo, e a resistência que ela encontra varia conforme os tecidos.</p>
<h2>O que ela informa</h2>
<ul>
<li>Massa muscular e massa adiposa, em quilos e em percentual.</li>
<li>Água corporal, dentro e fora das células.</li>
<li>Distribuição por segmentos (braços, pernas e tronco), nos aparelhos multifrequenciais.</li>
</ul>
<p>Na MedFit, a avaliação usa uma bioimpedância profissional multifrequencial.</p>
<h2>Por que o peso sozinho não basta</h2>
<p>Duas pessoas com o mesmo peso podem ter composições muito diferentes. Em um emagrecimento, o objetivo é reduzir a massa adiposa e preservar a massa muscular, e só a composição corporal mostra se isso está acontecendo.</p>
<h2>Bioimpedância e antropometria juntas</h2>
<p>A bioimpedância e a antropometria ISAK são complementares. A bioimpedância estima os componentes do corpo; a antropometria mede dobras cutâneas, perímetros e diâmetros com protocolo padronizado. Para acompanhar a evolução, cada método é comparado com ele mesmo, avaliação após avaliação.</p>
<h2>Preparo</h2>
<p>O resultado depende do estado de hidratação, por isso o preparo importa:</p>
<ul>
<li>Não fazer exercício intenso antes do exame.</li>
<li>Manter a hidratação habitual.</li>
<li>Esvaziar a bexiga antes da medida.</li>
<li>Seguir o jejum orientado no agendamento.</li>
</ul>
<h2>Com que frequência repetir</h2>
<p>A cada 8 a 12 semanas, ou conforme o acompanhamento médico ou o plano de treino.</p>
"""),
]
BY = {a["key"]: a for a in ARTS}

CSS = """<style>
.ah .hx{font-size:clamp(34px,8.6vw,60px)}
.ah .shg{display:block}.ah .shg>div{max-width:860px}
.ah{padding-bottom:34px}
.by{display:flex;gap:12px;align-items:center;margin-top:18px;font-size:13.5px;color:var(--muted);line-height:1.4}
.by img{width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:76% 22%;flex:none}
.by b{display:block;color:var(--ink);font-size:15px}
.art{max-width:760px;font-size:17.5px;line-height:1.72;color:#26312c}
.art p{margin:0 0 18px}
.art h2{font-family:"Playfair Display",serif;font-weight:800;font-size:clamp(25px,5.6vw,32px);line-height:1.15;color:var(--ink);margin:38px 0 12px;padding-left:14px;border-left:5px solid var(--ac)}
.art ul{margin:0 0 20px;padding:0;list-style:none;display:grid;gap:10px}
.art li{position:relative;padding-left:26px}
.art ul li:before{content:"";position:absolute;left:4px;top:.62em;width:9px;height:9px;border-radius:3px;background:var(--ac)}
.art sup a{color:var(--green);font-weight:700;font-size:12px;padding:0 2px}
.tbw{overflow-x:auto;margin:0 0 22px;border-radius:18px;background:#fff;box-shadow:0 10px 30px -22px rgba(0,0,0,.4)}
.art table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.4}.art th,.art td{padding:10px 10px!important}@media(min-width:700px){.art table{font-size:15px}.art th,.art td{padding:12px 14px!important}}
.art th{background:var(--ink);color:#fff;text-align:left;padding:12px 14px;font-weight:700}
.art td{padding:12px 14px;border-top:1px solid #ECE5D8;vertical-align:top}
.zn{display:inline-block;background:var(--c);color:#fff;font:800 14px/1 "Barlow Condensed";padding:5px 9px;border-radius:999px}
.refs{margin-top:34px;padding:20px 22px;border-radius:18px;background:#fff;font-size:14px;line-height:1.55;color:var(--muted)}
.refs b{color:var(--ink)}
.refs ol{margin:10px 0 0;padding-left:20px;display:grid;gap:10px}
.refs li{padding:0}
.refs a{color:var(--green);font-weight:600}
.acta{margin-top:34px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.acta .btn{background:var(--ac)}
.acta .btn span{color:var(--ac)}
.alink{font-weight:700;color:var(--green)}
.arl{display:grid;gap:14px;margin-top:22px}
.ac{display:block;background:#fff;border-radius:22px;padding:22px 22px 20px;border-left:6px solid var(--c);box-shadow:0 12px 34px -26px rgba(0,0,0,.5);transition:transform .2s}
.ac:hover{transform:translateY(-3px)}
.ac small{font:800 12px "Barlow Condensed";letter-spacing:1px;text-transform:uppercase;color:var(--c)}
.ac b{display:block;font-family:"Playfair Display",serif;font-size:23px;line-height:1.2;color:var(--ink);margin:6px 0 8px}
.ac p{font-size:15px;line-height:1.5;color:var(--muted);margin:0}
.ac i{display:inline-block;margin-top:12px;font-style:normal;font-weight:700;color:var(--green);font-size:14.5px}
@media(min-width:900px){.arl{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.ac{padding:28px}}
</style>"""

def card(a, label="Artigo"):
    return (f'<a class="ac" href="/artigos/{a["slug"]}/" style="--c:{a["color"]}"><small>{label}</small>'
            f'<b>{a["title"]}</b><p>{a["desc"]}</p><i>Ler artigo →</i></a>')

def tail(rel_links):
    t = TAIL
    return t

def dark(rel):
    links = "".join(f'<a href="{h}" style="--rc:{c}">{n}<span>→</span></a>' for h, n, c in rel)
    return (f'<section class="dark" style="padding:56px 0 0"><div class="wrap"><span class="chip"><i></i>Veja também</span><div class="rel">{links}</div></div>\n'
            f'<div class="scta wrap" id="agendar"><h2>Sua <em>meta</em>, nossa <em>ciência.</em></h2><p>Fale com a nossa equipe e agende pelo WhatsApp.</p>'
            f'<a class="btn" href="{WA}" target="_blank" rel="noopener">Agendar pelo WhatsApp <span>→</span></a></div><div class="zl2" style="position:relative"></div></section>\n')

def article(a):
    rel = [BY[k] for k in a["rel"]]
    extra = f'<a class="alink" href="{a["extra"][0]}">{a["extra"][1]} →</a>' if a.get("extra") else ""
    h = HEAD + CSS + f"""
<main style="--ac:{a['color']}"><header class="sh ah">
  <div class="wrap shg">
    <div class="rv in">
      <nav class="crumb" aria-label="Você está em" style="position:static;padding:0"><a href="/">Início</a><span>›</span><a href="/artigos/">Artigos</a><span>›</span><span>{a['title']}</span></nav>
      <h1 class="hx">{a['title']}</h1>
      <p class="lead">{a['lead']}</p>
      <div class="by"><img src="/midia/img/andre-avaliacao.jpg" alt="André Canuto"><span><b>Por {AUTHOR[0]}</b>{AUTHOR[1]}</span></div>
    </div>
  </div>
  <div class="sband"></div>
</header>
<section class="bk"><div class="wrap"><article class="art rv">{a['body']}
<div class="acta"><a class="btn" href="{a['cta'][0]}">{a['cta'][1]} <span>→</span></a>{extra}</div>
</article></div></section>
<section class="bk" style="padding-top:0"><div class="wrap"><div class="rv"><span class="chip"><i></i>Leia também</span></div><div class="arl rv">{''.join(card(r) for r in rel)}</div></div></section>
""" + dark([("/artigos/", "Todos os artigos", "#1D9E75"), ("/avaliacao/", "Avaliações", "#1D9E75"), ("/vo2/", "Teste de VO₂máx", "#E09A2E")]) + TAIL
    return h

def index():
    h = HEAD + CSS + f"""
<main style="--ac:var(--accent)"><header class="sh ah">
  <div class="wrap shg">
    <div class="rv in">
      <nav class="crumb" aria-label="Você está em" style="position:static;padding:0"><a href="/">Início</a><span>›</span><span>Artigos</span></nav>
      <h1 class="chip"><i style="background:#1D9E75"></i>Artigos MedFit</h1>
      <p class="hx">Conhecimento para <em>treinar melhor.</em></p>
      <p class="lead">Textos curtos sobre avaliação física, fisiologia do exercício e saúde, escritos pela equipe da MedFit.</p>
    </div>
  </div>
  <div class="sband"></div>
</header>
<section class="bk"><div class="wrap"><div class="arl rv">{''.join(card(a) for a in [BY['artigo-treino'], BY['artigo-vo2max'], BY['artigo-zonas'], BY['artigo-bioimpedancia']])}</div></div></section>
""" + dark([("/avaliacao/", "Avaliações", "#1D9E75"), ("/vo2/", "Teste de VO₂máx", "#E09A2E"), ("/sobre-a-medfit/", "Quem somos", "#14724F")]) + TAIL
    return h

(PG / "artigos.html").write_text(index())
for a in ARTS:
    (PG / f"{a['key']}.html").write_text(article(a))

# meta.json
mf = ROOT / "src/redesign/meta.json"
meta = json.loads(mf.read_text())
meta["artigos"] = {"route": "/artigos/", "title": "Artigos sobre avaliação física e treino",
                   "description": "Artigos da MedFit sobre avaliação física, VO₂máx, zonas de treino, composição corporal e treino a partir de dados. Pampulha, BH.", "faq": []}
for a in ARTS:
    meta[a["key"]] = {"route": f"/artigos/{a['slug']}/", "title": a["title"], "description": a["desc"], "faq": [],
                      "article": True, "parent": "artigos"}
mf.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n")

# rotas
app = ROOT / "src/app/(site)"
def route(dirp, key):
    dirp.mkdir(parents=True, exist_ok=True)
    (dirp / "page.tsx").write_text(f'''import {{ RedesignPage, pageMetadata }} from "@/redesign/site";

export const metadata = pageMetadata("{key}");

export default function Page() {{
  return <RedesignPage name="{key}" />;
}}
''')
route(app / "artigos", "artigos")
for a in ARTS:
    route(app / "artigos" / a["slug"], a["key"])
print("ok", [a["slug"] for a in ARTS])
