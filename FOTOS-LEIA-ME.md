# Como trocar as fotos do site

Todas as fotos ficam em `public/midia/img/`. Para trocar uma foto, substitua o
arquivo por outro **com o mesmo nome** (mesmo formato, .jpg). A Vercel publica
sozinha em 1 a 2 minutos. Não precisa mexer em código.

| Arquivo | Onde aparece | Formato ideal |
|---|---|---|
| `equipe.jpg` | Topo da página inicial; Quem somos | Vertical 3:4 (900x1200), Dra. Denise e André juntos |
| `denise.jpg` | Quem somos (início); Medicina (topo); Quem somos | Vertical 3:4, rosto no terço de cima |
| `andre-avaliacao.jpg` | Quem somos (início); card Resistência muscular; TAF e performance (topo) | Vertical 3:4 |
| `adipometro.jpg` | Card Composição corporal; Avaliações (topo) | Vertical 3:4 |
| `composicao.jpg` | Card Força e potência muscular (provisória) | Vertical 3:4 |
| `vo2.jpg` | Card Teste de VO₂máx; página Avaliações | Vertical 3:4 |
| `emagrecimento.jpg` | Emagrecimento (topo) | Vertical 2:3 |
| `sala2.jpg` | Contato (topo) | Vertical 3:4 |
| `laudo-1.jpg`, `laudo-2.jpg`, `laudo-3.jpg` | Prévia do laudo (início) | Página A4 em pé, 1000x1416, sem nome do avaliado |

Dicas
- Tamanho: até 1200 px no lado maior e até ~300 KB. Fotos grandes deixam o site lento no celular.
- Fotos com pacientes só com autorização de uso de imagem por escrito.
- Depois de trocar, as imagens de compartilhamento (`public/og/`) podem ser refeitas com
  `python3 scripts/redesign/og.py`.

Como subir pelo GitHub (sem programar)
1. Abra github.com/aftcanuto/medfit-site-teste → pasta `public/midia/img`.
2. Clique em **Add file → Upload files** e arraste a foto nova com o mesmo nome.
3. Clique em **Commit changes**. Pronto: em 1 a 2 minutos o site atualiza.
