"""Inspeção básica de uma página de desenvolvimento confiável."""
import os
import sys
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright


def auditar(url):
    parsed = urlparse(url)
    if not (parsed.scheme in ("http","https") and parsed.hostname in ("localhost","127.0.0.1","::1")
            or parsed.scheme=="file" and not parsed.netloc):
        raise ValueError("Informe uma página local de desenvolvimento.")
    out = Path("qa")
    out.mkdir(exist_ok=True)
    problemas = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        for w in [320,390,768,1024,1440]:
            page = browser.new_page(viewport={"width":w,"height":860}, reduced_motion="reduce")
            page.on("pageerror",lambda err: problemas.append((w,str(err))))
            response = page.goto(url)
            if response and not response.ok:
                problemas.append((w,response.status))
            page.evaluate("document.fonts.ready")
            checks = page.evaluate("""() => ({
              largura:document.documentElement.scrollWidth>innerWidth+1,
              titulo:!document.title.trim(),
              idioma:!document.documentElement.lang,
              imagens:document.querySelectorAll('img:not([alt])').length,
              botoes:[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length &&
                !b.innerText.trim() && !b.getAttribute('aria-label') && !b.getAttribute('aria-labelledby')
                && !b.querySelector('img[alt],svg title')).length
            })""")
            problemas.extend((w,k,v) for k,v in checks.items() if v)
            page.screenshot(path=str(out/f"pagina-{w}.png"),full_page=True)
            page.close()
        browser.close()
    return problemas


if __name__=="__main__":
    issues = auditar(sys.argv[1])
    print(issues or "Sem alertas básicos. Revise as capturas em qa/.")
    sys.exit(bool(issues))
