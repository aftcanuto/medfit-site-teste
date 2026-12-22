"""
Converte as páginas do protótipo (HTML estático) para o site Next.js.

Uso:  python3 scripts/redesign/convert.py <pasta-do-prototipo>

Gera:
  src/redesign/pages/<pagina>.html  -> estilos + corpo + script de cada página
  src/redesign/meta.json            -> título, descrição e FAQ (para metadados e schema)
  public/midia/{img,video,frames}   -> imagens e vídeos
O conteúdo que o protótipo monta por JavaScript (objetivos e FAQ da home)
é gravado já pronto no HTML, para que Google, ChatGPT e Claude consigam ler.
"""
import json, re, shutil, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

SRC = Path(sys.argv[1]).resolve()
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "src/redesign/pages"
PAGES = {  # arquivo do protótipo -> (chave, rota)
    "index.html": ("home", "/"),
    "medicina.html": ("medicina", "/medicina/"),
    "emagrecimento.html": ("emagrecimento", "/emagrecimento/"),
    "performance.html": ("performance", "/performance/"),
    "taf.html": ("taf", "/taf/"),
    "vo2.html": ("vo2", "/vo2/"),
    "avaliacao.html": ("avaliacao", "/avaliacao/"),
    "sobre.html": ("sobre", "/sobre-a-medfit/"),
    "contato.html": ("contato", "/contato/"),
}
LINKS = {f: r for f, (_, r) in PAGES.items()}

def rewrite(html: str) -> str:
    html = re.sub(r'(["\'`(])(img|video|frames)/', r"\1/midia/\2/", html)
    for f, r in LINKS.items():
        html = html.replace(f'href="{f}', f'href="{r}')
    html = html.replace('/"#', "/#").replace('href="/#', 'href="/#')
    html = html.replace('href="https://www.medfit.med.br/politica/"', 'href="/politica/"')
    html = html.replace('href="https://www.medfit.med.br"', 'href="/"')
    html = re.sub(r'<span class="tag"[^>]*>Prévia · página privada</span>\s*', "", html)
    # marco <main> (acessibilidade/SEO): do topo da página até o rodapé
    n = html.find("</nav>"); h = html.find("<header", n); f = html.find("<footer")
    if n > 0 and h > 0 and f > h:
        html = html[:h] + "<main>" + html[h:f] + "</main>" + html[f:]
    return html

def fill(html: str, el_id: str, inner: str) -> str:
    pat = re.compile(r'(<(\w+)[^>]*\bid="%s"[^>]*>)(\s*)(</\2>)' % el_id)
    assert pat.search(html), el_id
    return pat.sub(lambda m: m.group(1) + inner + m.group(4), html, count=1)

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    meta = {}
    with sync_playwright() as p:
        b = p.chromium.launch()
        for fname, (key, route) in PAGES.items():
            src = (SRC / fname).read_text(encoding="utf-8")
            pg = b.new_page(viewport={"width": 390, "height": 844})
            pg.goto((SRC / fname).as_uri()); pg.wait_for_timeout(600)
            faq = pg.evaluate("""[...document.querySelectorAll('.q')].map(q=>[
                q.querySelector('button').childNodes[0].textContent.trim(),
                q.querySelector('.a').innerText.trim()])""")
            baked = {}
            if key == "home":
                for el in ("og", "oa", "faq"):
                    baked[el] = pg.evaluate(f"document.getElementById('{el}').innerHTML")
            pg.close()
            head = src.split("<body", 1)[0]
            styles = "\n".join(re.findall(r"<style>.*?</style>", head, re.S))
            body = src.split("<body", 1)[1]
            bst = re.match(r'[^>]*style="([^"]*)"', body)
            if bst: styles = f"<style>#medfit{{{bst.group(1)}}}</style>\n" + styles
            body = body[body.index(">") + 1 : body.rindex("</body>")]
            for el, inner in baked.items():
                body = fill(body, el, inner)
            title = re.search(r"<title>(.*?)</title>", src).group(1)
            desc = re.search(r'name="description" content="(.*?)"', src)
            meta[key] = {
                "route": route,
                "title": re.sub(r"\s*\|\s*MedFit\s*$", "", title),
                "description": desc.group(1) if desc else "",
                "faq": [[q, a] for q, a in faq if q and a],
            }
            (OUT / f"{key}.html").write_text(rewrite(styles + "\n" + body), encoding="utf-8")
        b.close()
    (ROOT / "src/redesign/meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    for d in ("img", "video", "frames"):
        dst = ROOT / "public/midia" / d
        if dst.exists(): shutil.rmtree(dst)
        shutil.copytree(SRC / d, dst)
    print("ok:", ", ".join(meta))

main()
