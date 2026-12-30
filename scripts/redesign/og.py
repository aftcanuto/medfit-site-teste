"""Gera as imagens de compartilhamento (1200x630) de cada página: python3 scripts/redesign/og.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
ROOT = Path(__file__).resolve().parents[2]
IMG = ROOT / "public/midia/img"
F = "/usr/share/fonts/truetype/google-fonts/ofl"
serif = lambda s: ImageFont.truetype(f"{F}/gelasio/Gelasio[wght].ttf", s)
sans = lambda s: ImageFont.truetype(f"{F}/dmsans/DMSans[opsz,wght].ttf", s)
Z = ["#9AA8A2", "#3E8EC0", "#1D9E75", "#E09A2E", "#C8513A"]
P = {
 "home": ("equipe.jpg", "Sua meta,", "nossa ciência.", "Medicina e fisiologia do exercício · Pampulha, BH"),
 "medicina": ("denise.jpg", "Cuidado médico", "individualizado.", "Consulta, emagrecimento, prática esportiva e TAF"),
 "emagrecimento": ("emagrecimento.jpg", "Emagrecer com", "acompanhamento.", "Avaliação médica e composição corporal"),
 "performance": ("andre-avaliacao.jpg", "Performance medida,", "treino direcionado.", "Força, potência, VO₂máx e biomecânica"),
 "taf": ("denise.jpg", "Atestado e treinamento", "para TAF.", "ECG na consulta · preparação para concursos"),
 "vo2": ("vo2.jpg", "Teste de VO₂máx:", "conheça seus números.", "Limiares 1 e 2, VAM e zonas Z1 a Z5"),
 "avaliacao": ("adipometro.jpg", "Avaliação física", "completa.", "Composição corporal, força, VO₂máx e biomecânica"),
 "sobre": ("equipe.jpg", "Medicina e fisiologia", "do exercício juntas.", "Dra. Denise Lacerda e André Canuto"),
 "contato": ("sala2.jpg", "Fale com", "a MedFit.", "Todos os dias, somente com agendamento"),
 "atestado": ("atestado-ecg.jpg", "Atestado com ECG,", "no mesmo dia.", "Esporte, academia, clubes, escolinhas e TAF"),
 "servicos": ("composicao-bioimpedancia.jpg", "Serviços", "e pacotes.", "Consultas, avaliações e pacotes"),
 "politica": ("sala2.jpg", "Política de", "agendamento.", "Reserva, cancelamento e remarcação"),
 "artigos": ("andre-avaliacao.jpg", "Artigos", "MedFit.", "Avaliação física, fisiologia e treino"),
 "artigo-vo2max": ("vo2.jpg", "O que é VO₂máx", "e para que serve.", "Artigo · MedFit"),
 "artigo-treino": ("adipometro.jpg", "Treinar a partir", "da avaliação.", "Artigo · MedFit"),
 "artigo-zonas": ("vo2.jpg", "Zonas de treino", "na prática.", "Artigo · MedFit"),
 "artigo-bioimpedancia": ("composicao.jpg", "O que a bioimpedância", "mostra.", "Artigo · MedFit"),
 "artigo-atestado-taf": ("denise.jpg", "Atestado médico", "para TAF.", "Artigo · MedFit"),
 "artigo-ergometrico": ("vo2.jpg", "Teste ergométrico", "ou VO₂máx?", "Artigo · MedFit"),
 "artigo-assimetria": ("andre-avaliacao.jpg", "Assimetria de força", "entre as pernas.", "Artigo · MedFit"),
 "artigo-composicao": ("adipometro.jpg", "Composição corporal", "no emagrecimento.", "Artigo · MedFit"),
 "artigo-retorno": ("andre-avaliacao.jpg", "Retorno ao esporte", "depois de lesão.", "Artigo · MedFit"),
 "artigo-taf-mg": ("taf-wells.jpg", "TAF em Minas:", "4 concursos comparados.", "Artigo · MedFit"),
 "artigo-taf-pmmg": ("taf-wells.jpg", "TAF da PMMG:", "índices e pontuação.", "Artigo · MedFit"),
 "artigo-taf-checklist": ("taf-wells.jpg", "Convocado para o TAF?", "Checklist final.", "Artigo · MedFit"),
}
logo = Image.open(IMG / "logo-h.png").convert("RGBA")
for key, (img, l1, l2, sub) in P.items():
    im = Image.new("RGB", (1200, 630), "#F0EAE0"); d = ImageDraw.Draw(im)
    ph = ImageOps.fit(Image.open(IMG / img).convert("RGB"), (500, 630), centering=(0.5, 0.25))
    im.paste(ph, (700, 0))
    lg = logo.copy(); lg.thumbnail((260, 80)); im.paste(lg, (64, 56), lg)
    y = 210
    for t, col in ((l1, "#0C1411"), (l2, "#14724F")):
        s = 64
        while d.textlength(t, font=serif(s)) > 590: s -= 2
        d.text((64, y), t, font=serif(s), fill=col); y += s + 14
    d.text((64, y + 22), sub, font=sans(28), fill="#5E6B65")
    for i, c in enumerate(Z):
        d.rectangle((i * 240, 612, i * 240 + 240, 630), fill=c)
    im.save(ROOT / f"public/og/{key}.jpg", quality=86, optimize=True)
print("ok")
