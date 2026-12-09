# Novo visual (barras de zonas)

As 8 páginas principais (início, medicina, emagrecimento, performance, vo2,
avaliacao, sobre-a-medfit, contato) usam o novo visual. Política, loja e QR
codes continuam no visual antigo, em `src/app/(legacy)`.

- Visual de cada página: `src/redesign/pages/<pagina>.html` (gerado, não editar à mão)
- Metadados, schema.org e leitura das páginas: `src/redesign/site.tsx`
- Imagens e vídeos: `public/midia/`
- Imagens de compartilhamento (1200x630): `public/og/` (`python3 scripts/redesign/og.py`)

Para atualizar a partir do protótipo:

    python3 scripts/redesign/convert.py <pasta-do-prototipo>
    npm run build
