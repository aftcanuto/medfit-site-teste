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
 dict(key="artigo-taf-mg", slug="taf-minas-gerais", color="var(--z3)",
  author="Profissional de Educação Física · CREF 063968-G/MG · 2º Sargento da PMMG",
  title="TAF em Minas Gerais: PMMG, Bombeiros, Polícia Penal e Polícia Civil",
  desc="Provas e índices mínimos do TAF da PMMG, Bombeiros, Polícia Penal e Polícia Civil de Minas Gerais, lado a lado, pelos editais mais recentes.",
  lead="As provas e os índices mínimos dos quatro principais concursos de segurança pública de Minas, lado a lado.",
  cta=("/taf/", "Treinamento e atestado para TAF"), extra=("/atestado-medico/", "Atestado com ECG no mesmo dia"), rel=["artigo-taf-pmmg", "artigo-taf-checklist"],
  body="""
<p>Os quatro principais concursos de segurança pública de Minas Gerais cobram testes físicos diferentes. A Polícia Militar e os Bombeiros medem a corrida pelo tempo nos 2.400 metros. A Polícia Penal e a Polícia Civil medem a distância percorrida em 12 minutos. Só os Bombeiros têm natação, e só a Polícia Civil não tem barra fixa. Em todos, o teste é eliminatório: ficar abaixo do mínimo em uma prova tira o candidato do concurso.</p>
<p>As tabelas usam o edital mais recente de cada corporação. Índices e provas mudam de um edital para outro: confira sempre o edital do seu concurso.</p>
<h2>Quais provas cada concurso cobra</h2>
<div class="tbw"><table>
<thead><tr><th>Concurso</th><th>Provas</th><th>Para passar</th></tr></thead>
<tbody>
<tr><td><b>PMMG</b><br>CFO/2027</td><td>Abdominal remador, barra fixa, corrida de 2.400 m e PAFPM</td><td>60% em cada prova</td></tr>
<tr><td><b>Bombeiros (CBMMG)</b><br>Soldado 2027</td><td>Corrida de 2.400 m, abdominal, barra fixa, shuttle run e natação de 50 m</td><td>60% em cada prova</td></tr>
<tr><td><b>Polícia Penal</b><br>2025</td><td>Barra fixa, abdominal, impulsão horizontal, flexão de braço no solo e corrida de 12 minutos</td><td>Índice mínimo em cada prova</td></tr>
<tr><td><b>Polícia Civil (PCMG)</b><br>Investigador 2024</td><td>Flexão de braço no solo, corrida de 50 m, impulsão horizontal e corrida de 12 minutos</td><td>Mínimo em cada prova e 60 dos 100 pontos no total</td></tr>
</tbody></table></div>
<h2>Corrida e barra: os índices mínimos</h2>
<p>Corrida e barra são as provas que mais pesam na preparação. Estes são os mínimos para não ser eliminado:</p>
<h3>Corrida</h3>
<div class="tbw"><table>
<thead><tr><th>Concurso</th><th>Masculino</th><th>Feminino</th></tr></thead>
<tbody>
<tr><td><b>PMMG</b></td><td>2.400 m em até 13min00</td><td>2.400 m em até 15min00</td></tr>
<tr><td><b>Bombeiros</b></td><td>2.400 m em até 12min45</td><td>2.400 m em até 16min26</td></tr>
<tr><td><b>Polícia Penal</b></td><td>2.300 m em 12 minutos</td><td>2.000 m em 12 minutos</td></tr>
<tr><td><b>Polícia Civil</b></td><td>1.401 m em 12 minutos</td><td>1.301 m em 12 minutos</td></tr>
</tbody></table></div>
<h3>Barra fixa</h3>
<div class="tbw"><table>
<thead><tr><th>Concurso</th><th>Masculino</th><th>Feminino</th></tr></thead>
<tbody>
<tr><td><b>PMMG</b></td><td>2 repetições</td><td>6 segundos</td></tr>
<tr><td><b>Bombeiros</b></td><td>3 repetições</td><td>1 segundo</td></tr>
<tr><td><b>Polícia Penal</b></td><td>3 repetições</td><td>10 segundos</td></tr>
<tr><td><b>Polícia Civil</b></td><td colspan="2">Não tem barra fixa</td></tr>
</tbody></table></div>
<p>Na barra, os homens fazem flexão dinâmica, contando repetições, e as mulheres fazem flexão estática, contando o tempo suspensas.</p>
<h2>Os demais índices de cada concurso</h2>
<h3>PMMG (Edital DRH/CRS nº 11/2026, CFO/2027)</h3>
<ul>
<li>Abdominal remador: 15 repetições em 30 segundos, para homens e mulheres.</li>
<li>PAFPM: percurso em até 2min45, para homens e mulheres.</li>
</ul>
<p>A tabela completa de pontos está no nosso <a href="/artigos/taf-pmmg-indices/">guia do TAF da PMMG</a>.</p>
<h3>Bombeiros (Edital CBMMG nº 10/2026, Soldado 2027)<sup><a href="#f2">2</a></sup></h3>
<ul>
<li>Abdominal em 60 segundos: 40 repetições (masc.) e 32 (fem.).</li>
<li>Shuttle run: até 10s84 (masc.) e 12s22 (fem.).</li>
<li>Natação de 50 m: até 58 segundos (masc.) e 1min10 (fem.).</li>
</ul>
<h3>Polícia Penal (Edital SEJUSP nº 01/2025)<sup><a href="#f3">3</a></sup></h3>
<ul>
<li>Abdominal em 1 minuto: 31 repetições (masc.) e 25 (fem.).</li>
<li>Impulsão horizontal: 1,86 m (masc.) e 1,46 m (fem.).</li>
<li>Flexão de braço no solo: 16 repetições (masc.) e 12 (fem.).</li>
</ul>
<h3>Polícia Civil (Edital nº 04/2024, Investigador de Polícia I)<sup><a href="#f4">4</a></sup></h3>
<ul>
<li>Flexão de braço em 60 segundos: 16 repetições (masc., com apoio nos pés) e 9 (fem., com joelhos apoiados).</li>
<li>Corrida de 50 m: até 10,3 segundos (masc.) e 11,9 (fem.).</li>
<li>Impulsão horizontal: 1,65 m (masc.) e 1,25 m (fem.).</li>
</ul>
<p>Na Polícia Civil, atingir o mínimo de cada prova não basta. Cada prova vale até 25 pontos e é preciso somar pelo menos 60 pontos no total, bem acima da soma dos mínimos.</p>
<h2>O que muda na preparação</h2>
<ul>
<li><b>Corrida por tempo ou por distância:</b> nos 2.400 m da PMMG e dos Bombeiros, o treino mira um ritmo para fechar a distância no tempo. Nos 12 minutos da Polícia Penal e da Polícia Civil, mira a maior distância possível. Em ambos, as zonas de um teste de VO₂máx deixam cada treino na intensidade certa.</li>
<li><b>Barra fixa:</b> pesa na PMMG, nos Bombeiros e na Polícia Penal. Depende da força em relação ao peso do corpo.</li>
<li><b>Potência e velocidade:</b> impulsão horizontal e corrida de 50 m, na Polícia Civil e na Polícia Penal, pedem treino de força e de explosão.</li>
<li><b>Natação:</b> só nos Bombeiros, e precisa entrar no plano desde o início.</li>
</ul>
<p>Em todos os casos, o primeiro passo é saber em que prova está o risco. Na MedFit, a avaliação para TAF usa os testes do edital do seu concurso.</p>
<h2>Atestado médico</h2>
<p>Todos os quatro concursos exigem documento médico de aptidão para o teste físico. Na PMMG, nos Bombeiros e na Polícia Civil, ele deve ter sido emitido até 30 dias antes do teste. O prazo e o modelo mudam a cada edital: confira os do seu.</p>
<h2>Quem escreveu</h2>
<p>André Canuto é Profissional de Educação Física (CREF 063968-G/MG) e 2º Sargento da Polícia Militar de Minas Gerais, há quase 25 anos na corporação. Conduz na MedFit a avaliação física e o treinamento para TAF.</p>
<div class="refs"><b>Referências</b><ol>
<li id="f1">Polícia Militar de Minas Gerais. Edital DRH/CRS nº 11/2026, CFO/2027. <a href="https://www.policiamilitar.mg.gov.br/site/crs" target="_blank" rel="noopener">Site do CRS</a></li>
<li id="f2">Corpo de Bombeiros Militar de Minas Gerais. Edital CBMMG nº 10/2026, CFSd 2027, Anexo III. <a href="https://bombeiros.mg.gov.br/storage/files/303/EDITAL%2010%20de%202026_CFSD__2027.pdf" target="_blank" rel="noopener">Edital</a></li>
<li id="f3">Secretaria de Estado de Justiça e Segurança Pública de Minas Gerais. Edital nº 01/2025, concurso para Policial Penal (Instituto AOCP).</li>
<li id="f4">Polícia Civil de Minas Gerais. Edital nº 04/2024, Investigador de Polícia I (FGV), Anexo III. <a href="https://conhecimento.fgv.br/sites/default/files/concursos/investigador-de-policia-edital-retificado-1_0.pdf" target="_blank" rel="noopener">Edital</a></li>
</ol></div>
"""),

 dict(key="artigo-taf-pmmg", slug="taf-pmmg-indices", color="var(--z5)",
  author="Profissional de Educação Física · CREF 063968-G/MG · 2º Sargento da PMMG",
  title="TAF da PMMG: índices, pontuação e o que elimina",
  desc="TAF da PMMG: abdominal remador, barra fixa, corrida de 2.400 m e PAFPM. Veja os índices mínimos e máximos, a pontuação e o que elimina.",
  lead="Os índices do Teste de Capacitação Física da Polícia Militar de Minas Gerais, explicados por quem é da caserna.",
  cta=("/taf/", "Treinamento e atestado para TAF"), extra=("/atestado-medico/", "Atestado com ECG no mesmo dia"), rel=["artigo-taf-checklist", "artigo-taf-mg"],
  body="""
<p>O teste físico da PMMG se chama Teste de Capacitação Física (TCF) e faz parte da Avaliação Física Militar (AFM). Ele tem quatro provas: abdominal remador, barra fixa, corrida de 2.400 metros e a Pista de Aptidão Física Policial Militar (PAFPM). É preciso atingir pelo menos 60% da pontuação em cada prova. Ficar abaixo do mínimo em qualquer uma delas elimina o candidato, mesmo que as outras tenham ido bem.</p>
<p>Os números abaixo são do Edital DRH/CRS nº 11/2026, do concurso para o Curso de Formação de Oficiais de 2027 (CFO/2027)<sup><a href="#f1">1</a></sup>. O último edital de Soldado usou os mesmos índices mínimos. Índices e regras podem mudar de um edital para outro: confira sempre o edital do seu concurso.</p>
<h2>Índices mínimos e máximos</h2>
<div class="tbw"><table>
<thead><tr><th>Prova</th><th>Mínimo para passar</th><th>Pontuação máxima</th></tr></thead>
<tbody>
<tr><td><b>Abdominal remador</b> (30 segundos)</td><td>15 repetições · 12 pontos</td><td>30 repetições · 20 pontos</td></tr>
<tr><td><b>Barra fixa, masculino</b> (flexão dinâmica)</td><td>2 repetições · 12 pontos</td><td>10 repetições · 20 pontos</td></tr>
<tr><td><b>Barra fixa, feminino</b> (flexão estática)</td><td>6 segundos · 12 pontos</td><td>38 segundos · 20 pontos</td></tr>
<tr><td><b>Corrida de 2.400 m, masculino</b></td><td>até 13min00 · 12 pontos</td><td>até 9min00 · 20 pontos</td></tr>
<tr><td><b>Corrida de 2.400 m, feminino</b></td><td>até 15min00 · 12 pontos</td><td>até 11min00 · 20 pontos</td></tr>
<tr><td><b>PAFPM</b> (masculino e feminino)</td><td>até 2min45 · 6 pontos</td><td>até 2min33 · 10 pontos</td></tr>
</tbody></table></div>
<p>A nota do TCF vai de 42 a 70 pontos e entra na classificação. Passar raspando garante a continuidade no concurso, mas custa posições na classificação.</p>
<h2>Corrida de 2.400 m: tempo e ritmo</h2>
<p>A corrida é a prova em que o ritmo faz mais diferença. Veja o tempo de cada faixa de pontos e o ritmo médio por quilômetro que ele exige:</p>
<div class="tbw"><table>
<thead><tr><th>Pontos</th><th>Masculino</th><th>Feminino</th></tr></thead>
<tbody>
<tr><td>20</td><td>até 9min00 (3min45/km)</td><td>até 11min00 (4min35/km)</td></tr>
<tr><td>18</td><td>9min31 a 10min00</td><td>11min31 a 12min00</td></tr>
<tr><td>16</td><td>10min31 a 11min00</td><td>12min31 a 13min00</td></tr>
<tr><td>14</td><td>11min31 a 12min00</td><td>13min31 a 14min00</td></tr>
<tr><td>12 (mínimo)</td><td>12min31 a 13min00 (5min25/km)</td><td>14min31 a 15min00 (6min15/km)</td></tr>
</tbody></table></div>
<p>Cada faixa intermediária vale 1 ponto a cada 30 segundos. Saber o seu ritmo atual mostra quantos pontos ainda estão em jogo e quanto tempo de treino isso exige.</p>
<h2>O que elimina o candidato</h2>
<ul>
<li><b>Ficar abaixo do mínimo em qualquer prova.</b> A pontuação de uma não compensa a outra.</li>
<li><b>Não apresentar a avaliação médica.</b> O documento deve ter sido feito até 30 dias antes do TCF e declarar o candidato apto para todas as provas. Sem ele, o candidato não faz o teste.</li>
<li><b>Faltar ao teste.</b> O não comparecimento elimina o candidato.</li>
<li><b>Execução incorreta.</b> Só contam as repetições feitas da forma descrita na Resolução nº 5.360/2024, que regula a avaliação física na PMMG<sup><a href="#f2">2</a></sup>. Treinar a técnica exatamente como a banca cobra evita perder repetições no dia.</li>
<li><b>Substâncias proibidas.</b> O edital prevê exame antidoping por sorteio. Recusar o exame ou ter resultado positivo elimina.</li>
</ul>
<h2>Onde concentrar o treino</h2>
<ul>
<li><b>Barra fixa:</b> depende da força em relação ao peso do corpo. Ganhar força e ajustar a composição corporal andam juntos.</li>
<li><b>Corrida:</b> treinar com zonas definidas por um teste de VO₂máx deixa cada sessão na intensidade certa para baixar o tempo.</li>
<li><b>Abdominal e PAFPM:</b> são provas de ritmo e técnica. O treino específico, cronometrado, mostra a evolução semana a semana.</li>
</ul>
<p>Na MedFit, o treinamento para o TAF começa com uma avaliação que usa os mesmos testes do edital. Assim você sabe em que prova está o risco e quantos pontos ainda pode ganhar.</p>
<h2>Quem escreveu</h2>
<p>André Canuto é Profissional de Educação Física (CREF 063968-G/MG) e 2º Sargento da Polícia Militar de Minas Gerais, há quase 25 anos na corporação. Conduz na MedFit a avaliação física e o treinamento para TAF.</p>
<div class="refs"><b>Referências</b><ol>
<li id="f1">Polícia Militar de Minas Gerais, Centro de Recrutamento e Seleção. Edital DRH/CRS nº 11/2026, concurso para o CFO/2027, itens 7.16 a 7.24. <a href="https://www.policiamilitar.mg.gov.br/site/crs" target="_blank" rel="noopener">Site do CRS</a></li>
<li id="f2">Polícia Militar de Minas Gerais. Resolução nº 5.360, de 9 de maio de 2024, que dispõe sobre a Avaliação Física Militar. Disponível no site do CRS.</li>
</ol></div>
"""),
 dict(key="artigo-taf-checklist", slug="convocado-para-o-taf", color="var(--z4)",
  author="Profissional de Educação Física · CREF 063968-G/MG · 2º Sargento da PMMG",
  title="Convocado para o TAF? Checklist dos últimos 15 dias",
  desc="Atestado no prazo do edital, treino mais leve na reta final, sono, alimentação e o que levar no dia: o checklist para chegar ao TAF no seu melhor.",
  lead="O que fazer, e o que evitar, entre a convocação e o dia do teste físico.",
  cta=("/taf/", "Treinamento e atestado para TAF"), extra=("/atestado-medico/", "Atestado com ECG no mesmo dia"), rel=["artigo-taf-pmmg", "artigo-taf-mg"],
  body="""
<p>Nos últimos 15 dias antes do TAF, o que você ganha de condicionamento é pequeno. O que você pode perder é grande: um atestado fora do prazo, uma lesão na véspera ou chegar cansado ao teste. Este checklist ajuda a chegar no dia com tudo em ordem.</p>
<h2>1. Atestado ou avaliação médica</h2>
<ul>
<li><b>Confira o prazo no edital.</b> Cada concurso define quantos dias antes do teste o documento pode ter sido emitido. No edital do CFO/2027 da PMMG, por exemplo, são até 30 dias antes do teste, declarando o candidato apto para todas as provas.</li>
<li><b>Use o modelo do edital.</b> Quando o edital traz um modelo próprio, leve-o impresso para a consulta.</li>
<li><b>Agende com antecedência.</b> Assim sobra tempo se o médico pedir algum exame a mais.</li>
</ul>
<h2>2. Treino: menos volume, mesma intensidade</h2>
<p>Na reta final, o objetivo é chegar descansado sem perder o condicionamento. Uma meta-análise com atletas mostrou que o melhor resultado veio de cerca de duas semanas de redução do volume de treino, entre 41% e 60%, mantendo a intensidade<sup><a href="#f1">1</a></sup>.</p>
<ul>
<li>Treine menos tempo, mas mantenha alguns estímulos no ritmo da prova.</li>
<li>Faça um simulado completo, na ordem das provas do edital, cerca de uma semana antes, e não na véspera.</li>
<li>Não comece exercício novo nem aumente carga nesta fase.</li>
<li>Deixe os dois últimos dias para treinos leves ou descanso.</li>
</ul>
<h2>3. Sono, alimentação e hidratação</h2>
<ul>
<li>Mantenha horários regulares de sono, principalmente nas três últimas noites.</li>
<li>Coma o que você já está acostumado. O dia do teste não é dia de experimentar suplemento, pré-treino ou alimento novo.</li>
<li>Beba água ao longo dos dias anteriores, sem exagerar na véspera.</li>
</ul>
<h2>4. Dor ou sintoma: não esconda</h2>
<p>Dor no peito, falta de ar fora do normal, tontura, palpitação ou uma dor muscular que não passa são motivo para procurar avaliação médica antes do teste. Treinar escondendo um sintoma coloca a saúde e a prova em risco.</p>
<h2>5. O dia do teste</h2>
<ul>
<li>Separe documentos, atestado e roupa exigidos pelo edital na noite anterior.</li>
<li>Use tênis e roupas que você já usou no treino.</li>
<li>Chegue cedo para não começar o aquecimento com pressa.</li>
<li>Faça o mesmo aquecimento que você usou nos simulados.</li>
</ul>
<h2>6. Nada de substância proibida</h2>
<p>Editais como o da PMMG preveem exame antidoping por sorteio, e resultado positivo elimina. Use apenas medicamentos prescritos e, se usar algum, leve a receita.</p>
<h2>Quem escreveu</h2>
<p>André Canuto é Profissional de Educação Física (CREF 063968-G/MG) e 2º Sargento da Polícia Militar de Minas Gerais, há quase 25 anos na corporação. Conduz na MedFit a avaliação física e o treinamento para TAF.</p>
<div class="refs"><b>Referências</b><ol>
<li id="f1">Bosquet L. et al. Effects of tapering on performance: a meta-analysis. <i>Med Sci Sports Exerc</i>, 2007. <a href="https://pubmed.ncbi.nlm.nih.gov/17762369/" target="_blank" rel="noopener">PubMed</a></li>
</ol></div>
"""),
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
 dict(key="artigo-atestado-taf", slug="atestado-medico-para-taf", color="var(--z5)",
  title="Atestado médico para TAF: quando tirar e o que a consulta inclui",
  desc="Quando tirar o atestado médico para o TAF, o que a consulta avalia e por que o ECG costuma fazer parte. Atendimento na Pampulha, BH.",
  lead="O que o edital costuma pedir, o que acontece na consulta e o que levar.",
  cta=("/taf/", "Atestado e treinamento para TAF"), rel=["artigo-treino", "artigo-vo2max"],
  body="""
<p>A maioria dos concursos com teste físico pede um atestado médico de aptidão antes da prova. Ele confirma que o candidato pode fazer os testes com segurança. Cada edital define o modelo do documento, o prazo de validade e os exames exigidos.</p>
<h2>Quando tirar</h2>
<p>O prazo vem no edital. Em vários concursos, o atestado precisa ter sido emitido poucos dias ou semanas antes do teste físico. Por isso, vale ler o edital assim que sair a convocação e marcar a consulta dentro da janela pedida.</p>
<h2>O que a consulta inclui</h2>
<ul>
<li>História clínica: doenças, cirurgias, medicamentos e sintomas ao esforço.</li>
<li>Exame físico, com pressão arterial e frequência cardíaca.</li>
<li>Eletrocardiograma (ECG), quando o edital pede ou quando a avaliação indica.</li>
<li>Emissão do atestado no modelo do edital.</li>
</ul>
<p>Na MedFit, a consulta é feita pela Dra. Denise, com o ECG no próprio consultório, e o atestado sai no mesmo dia.</p>
<h2>O que levar</h2>
<p>Se tiver, leve exames recentes. Caso não tenha, as orientações serão informadas pelo WhatsApp no agendamento.</p>
<h2>Depois do atestado</h2>
<p>Com a aptidão confirmada, o próximo passo é o treinamento para os testes do edital, a partir de uma avaliação física com os mesmos testes da banca.</p>
"""),
 dict(key="artigo-ergometrico", slug="teste-ergometrico-ou-vo2max", color="var(--z4)",
  title="Teste ergométrico ou teste de VO₂máx: qual a diferença",
  desc="O teste ergométrico é um exame médico do coração; o teste de VO₂máx com ventilometria mede a aptidão e gera zonas de treino. Veja quando cada um é indicado.",
  lead="Os dois são feitos na esteira, mas respondem a perguntas diferentes.",
  cta=("/vo2/", "Teste de VO₂máx"), rel=["artigo-vo2max", "artigo-zonas"],
  body="""
<p>Os dois testes são feitos em esteira, com esforço progressivo, mas respondem a perguntas diferentes.</p>
<h2>Teste ergométrico</h2>
<p>É um exame médico complementar. Avalia como o coração responde ao esforço, com eletrocardiograma, pressão arterial e sintomas durante o teste<sup><a href="#f1">1</a></sup>. É usado para investigar doenças cardiovasculares, avaliar risco e acompanhar tratamentos, e é solicitado e conduzido por médico. Quando o exame inclui a análise dos gases respirados, passa a se chamar teste cardiopulmonar de exercício.</p>
<h2>Teste de VO₂máx com ventilometria</h2>
<p>É um teste de aptidão física voltado ao treino. Mede a ventilação durante o esforço e entrega o VO₂máx, os limiares 1 e 2, a velocidade aeróbia máxima e as zonas de treino. Não é um exame diagnóstico e não substitui o teste ergométrico quando ele é indicado.</p>
<h2>Qual fazer</h2>
<div class="tbw"><table>
<thead><tr><th>Pergunta</th><th>Teste indicado</th></tr></thead>
<tbody>
<tr><td>Investigar sintomas, risco cardiovascular ou liberar para exercício com doença conhecida</td><td>Teste ergométrico, com médico</td></tr>
<tr><td>Saber a sua aptidão e treinar na intensidade certa</td><td>Teste de VO₂máx com ventilometria</td></tr>
</tbody></table></div>
<p>Na MedFit, a triagem antes do teste identifica quem precisa de avaliação médica antes do esforço máximo, e a Dra. Denise faz essa avaliação quando necessário.</p>
<div class="refs"><b>Referências</b><ol>
<li id="f1">Carvalho T. et al. Diretriz Brasileira de Ergometria em População Adulta – 2024. <i>Arq Bras Cardiol</i>, 2024. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11656589/" target="_blank" rel="noopener">Artigo completo</a></li>
</ol></div>
"""),
 dict(key="artigo-assimetria", slug="assimetria-de-forca", color="var(--z3)",
  title="Assimetria de força entre as pernas: o que significa",
  desc="O que é a assimetria de força entre os lados, como ela é medida com dinamometria e plataforma de salto e como o resultado orienta o treino.",
  lead="Como a diferença entre os lados é medida e como ela entra no plano de treino.",
  cta=("/performance/", "Avaliação de performance esportiva"), rel=["artigo-retorno", "artigo-treino"],
  body="""
<p>Assimetria é a diferença de desempenho entre o lado direito e o esquerdo: na força de um grupo muscular, na altura de um salto ou na força aplicada no chão.</p>
<h2>Como é medida</h2>
<ul>
<li><b>Dinamometria:</b> força máxima de cada lado, músculo a músculo (por exemplo, quadríceps e posteriores da coxa).</li>
<li><b>Plataforma de salto:</b> altura, força e tempo de cada perna em saltos com as duas pernas e com uma perna só.</li>
</ul>
<p>O resultado costuma ser expresso como índice de simetria: o lado mais fraco dividido pelo mais forte, em percentual.</p>
<h2>Como interpretar</h2>
<p>Na prática, diferenças acima de 10% a 15% costumam ser marcadas como ponto de atenção. A ciência ainda discute quanto a assimetria, sozinha, aumenta o risco de lesão. Mesmo pessoas sem lesão raramente são simétricas em todos os testes<sup><a href="#f1">1</a></sup>, e esportes de um lado só, como o tênis e o beach tennis, criam diferenças esperadas.</p>
<p>Por isso, a assimetria é lida junto com o esporte, o histórico de lesões e os outros resultados da avaliação, e não como um número isolado.</p>
<h2>O que muda no treino</h2>
<p>Quando a diferença é relevante, o treino passa a dar mais atenção ao lado mais fraco, com exercícios unilaterais, e a reavaliação mostra se a diferença diminuiu.</p>
<div class="refs"><b>Referências</b><ol>
<li id="f1">Markström J. L. et al. A minority of athletes pass symmetry criteria in a series of hop and strength tests irrespective of having an ACL reconstructed knee or being noninjured. <i>Sports Health</i>, 2022. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9808831/" target="_blank" rel="noopener">Artigo completo</a></li>
</ol></div>
"""),
 dict(key="artigo-composicao", slug="composicao-corporal-no-emagrecimento", color="var(--z2)",
  title="Composição corporal no emagrecimento: por que olhar além do peso",
  desc="No emagrecimento, o objetivo é reduzir massa adiposa e preservar massa muscular. Veja o que a composição corporal mostra e a balança não.",
  lead="O que a balança não mostra e como acompanhar o que realmente mudou.",
  cta=("/emagrecimento/", "Emagrecimento com acompanhamento médico"), rel=["artigo-bioimpedancia", "artigo-treino"],
  body="""
<p>A balança mostra o peso total. Ela não diz se o que saiu foi massa adiposa, massa muscular ou água.</p>
<h2>O que importa perder</h2>
<p>No emagrecimento, o objetivo é reduzir a massa adiposa e preservar a massa muscular. A massa muscular ajuda na força, na autonomia e no gasto de energia do dia a dia. Perder peso à custa dela pode deixar a pessoa mais leve, mas menos forte.</p>
<h2>Como acompanhar</h2>
<ul>
<li><b>Bioimpedância:</b> estima massa muscular, massa adiposa e água corporal.</li>
<li><b>Antropometria ISAK:</b> dobras cutâneas, perímetros e diâmetros medidos com protocolo padronizado.</li>
<li><b>Circunferência da cintura:</b> um indicador simples da gordura na região do abdômen.</li>
</ul>
<p>Cada método é comparado com ele mesmo, avaliação após avaliação, sempre com o mesmo preparo.</p>
<h2>Quando o peso não muda</h2>
<p>É comum o peso ficar parado enquanto a massa adiposa cai e a massa muscular sobe, principalmente quando o treino de força entra na rotina. Sem a composição corporal, esse progresso passa despercebido.</p>
<h2>Na MedFit</h2>
<p>O emagrecimento é conduzido pela Dra. Denise, com avaliação médica, e a composição corporal é medida no início e nas reavaliações, para ajustar o plano pelos resultados.</p>
"""),
 dict(key="artigo-retorno", slug="retorno-ao-esporte-apos-lesao", color="var(--z1)",
  title="Retorno ao esporte depois de lesão: quais testes ajudam",
  desc="Testes de força, saltos e simetria ajudam a medir a recuperação antes de voltar ao esporte. Veja o que eles mostram e quem decide a liberação.",
  lead="O que os testes mostram e como eles apoiam a decisão da equipe que acompanha a recuperação.",
  cta=("/performance/", "Avaliação de performance esportiva"), rel=["artigo-assimetria", "artigo-treino"],
  body="""
<p>Voltar ao esporte depois de uma lesão é uma decisão da equipe que acompanha a recuperação: médico, fisioterapeuta e profissional de educação física. Os testes físicos dão a essa decisão números para comparar com o lado sem lesão e com a própria evolução.</p>
<h2>O que costuma ser medido</h2>
<ul>
<li>Força dos músculos envolvidos, de cada lado, com dinamometria.</li>
<li>Saltos com uma perna e com as duas, em plataforma de salto.</li>
<li>Simetria entre os lados nesses testes.</li>
<li>Capacidade aeróbia, quando o esporte exige.</li>
</ul>
<h2>O critério dos 90%</h2>
<p>Em lesões de joelho, como a do ligamento cruzado anterior, um critério comum é chegar a pelo menos 90% de simetria entre os lados na força e nos saltos. Não há consenso sobre um único critério, e a simetria pode superestimar a recuperação quando o lado sem lesão também perdeu força<sup><a href="#f1">1</a></sup>. Por isso, a comparação com testes feitos antes da lesão, quando existem, e a evolução ao longo do tempo também contam.</p>
<h2>Onde a avaliação ajuda</h2>
<p>A avaliação mostra o que ainda falta recuperar, orienta a fase final do treino e registra a evolução até a liberação.</p>
<div class="refs"><b>Referências</b><ol>
<li id="f1">Wellsandt E., Failla M. J., Snyder-Mackler L. Limb symmetry indexes can overestimate knee function after anterior cruciate ligament injury. <i>J Orthop Sports Phys Ther</i>, 2017. <a href="https://pubmed.ncbi.nlm.nih.gov/28355978/" target="_blank" rel="noopener">PubMed</a></li>
</ol></div>
"""),
]
BY = {a["key"]: a for a in ARTS}
DATES = {"artigo-taf-mg": ("2026-12-30", "30 de dezembro de 2026"), "artigo-taf-pmmg": ("2026-12-28", "28 de dezembro de 2026"), "artigo-taf-checklist": ("2026-12-28", "28 de dezembro de 2026")}
SEO = {"artigo-taf-mg": "TAF em MG: PMMG, Bombeiros, Polícia Penal e Civil", "artigo-taf-pmmg": "TAF da PMMG: Índices, Pontuação e o que Elimina", "artigo-taf-checklist": "Convocado para o TAF? Checklist dos 15 Dias", "artigo-atestado-taf": "Atestado Médico para TAF: Quando Tirar", "artigo-composicao": "Composição Corporal no Emagrecimento", "artigo-retorno": "Retorno ao Esporte Após Lesão: Testes", "artigo-ergometrico": "Teste Ergométrico ou Teste de VO₂máx?", "artigo-assimetria": "Assimetria de Força entre as Pernas"}

CSS = """<style>
.ah .hx{font-size:clamp(34px,8.6vw,60px)}
.ah .shg{display:block}.ah .shg>div{max-width:860px}
.ah{padding-bottom:34px}
.by{display:flex;gap:12px;align-items:center;margin-top:18px;font-size:13.5px;color:var(--muted);line-height:1.4}
.by img{width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:50% 30%;flex:none}
.by b{display:block;color:var(--ink);font-size:15px}.by .dt{display:block;font-size:12.5px;color:var(--soft,#7a857f);margin-top:2px}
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
.arl{display:block;margin-top:22px;max-width:860px}
.ac{display:block;position:sticky;top:calc(104px + var(--i,0)*14px);margin-bottom:48px;background:#fff;border-radius:22px;padding:22px 22px 20px;border-left:6px solid var(--c);box-shadow:0 -14px 40px -24px rgba(12,20,17,.55)}.ac:last-child{margin-bottom:0}

.ac small{font:800 12px "Barlow Condensed";letter-spacing:1px;text-transform:uppercase;color:var(--c)}
.ac b{display:block;font-family:"Playfair Display",serif;font-size:23px;line-height:1.2;color:var(--ink);margin:6px 0 8px}
.ac p{font-size:15px;line-height:1.5;color:var(--muted);margin:0}
.ac i{display:inline-block;margin-top:12px;font-style:normal;font-weight:700;color:var(--green);font-size:14.5px}
@media(min-width:900px){.ac{padding:28px 32px;top:calc(110px + var(--i,0)*16px);margin-bottom:64px}}
</style>"""

def card(a, label="Artigo", i=0):
    return (f'<a class="ac" href="/artigos/{a["slug"]}/" style="--c:{a["color"]};--i:{i}"><small>{label}</small>'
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
      <div class="by"><img src="/midia/img/andre-retrato.jpg" alt="André Canuto"><span><b>Por {AUTHOR[0]}</b>{a.get("author", AUTHOR[1])}<small class="dt">Atualizado em <time datetime="{DATES.get(a["key"], ("2026-12-22",))[0]}">{DATES.get(a["key"], ("2026-12-22","22 de dezembro de 2026"))[1]}</time></small></span></div>
    </div>
  </div>
  <div class="sband"></div>
</header>
<section class="bk"><div class="wrap"><article class="art rv">{a['body']}
<div class="acta"><a class="btn" href="{a['cta'][0]}">{a['cta'][1]} <span>→</span></a>{extra}</div>
</article></div></section>
<section class="bk" style="padding-top:0"><div class="wrap"><div class="rv"><span class="chip"><i></i>Leia também</span></div><div class="arl">{''.join(card(r,i=k) for k,r in enumerate(rel))}</div></div></section>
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
<section class="bk"><div class="wrap"><div class="arl">{''.join(card(a,i=n) for n,a in enumerate([BY[k] for k in ['artigo-taf-mg','artigo-taf-pmmg','artigo-taf-checklist','artigo-retorno','artigo-composicao','artigo-assimetria','artigo-ergometrico','artigo-atestado-taf','artigo-treino','artigo-vo2max','artigo-zonas','artigo-bioimpedancia']]))}</div></div></section>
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
    meta[a["key"]] = {"route": f"/artigos/{a['slug']}/", "title": SEO.get(a["key"], a["title"]), "description": a["desc"], "faq": [],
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
