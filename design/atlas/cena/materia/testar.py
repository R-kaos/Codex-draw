from pathlib import Path
import os
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
out=base.parents[3]/'qa/edicao'
out.mkdir(exist_ok=True,parents=True)
errors=[]
with sync_playwright() as pw:
 for gpu in [True,False]:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'] if gpu else ['--disable-webgl'])
    for w in ([390,1440,320,768] if gpu else [390]):
        page=b.new_page(viewport=dict(width=w,height=860),has_touch=w<500,is_mobile=w<500,offline=True,reduced_motion='reduce')
        page.set_default_timeout(6000)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
        page.goto((base/'dist/Materia.html').as_uri())
        for k,id in enumerate(['movel','casa','ceu']):
            if k:page.locator('nav a').nth(k).click()
            page.wait_for_selector(f'html[data-mode={id}]')
            page.wait_for_timeout(400)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            target=page.locator('#stage')
            if gpu or k==2:assert page.locator('#stage canvas').count()==1,errors
            else:assert page.locator('#stage svg').count()==1
            if gpu and w in [390,1440]:page.screenshot(path=str(out/f'{id}{w}.jpg'),quality=90)
            if gpu and w==390:
                before=target.screenshot()
                page.locator('#left').click()
                page.wait_for_timeout(260)
                assert before!=target.screenshot(),id
            page.locator('.cta').click()
            page.wait_for_timeout(350)
            if not page.locator('h2').evaluate('e=>{const b=e.getBoundingClientRect();return b.top>=0&&b.bottom<innerHeight&&document.elementFromPoint(b.left+4,b.top+8)===e}'):errors.append([w,id,'âncora'])
            if not k:
                for s in ['Freijó','Musgo','86 cm']:page.get_by_text(s,exact=True).click()
                assert 'Freijó · Musgo · 86' in page.locator('output').inner_text()
            else:
                page.locator('input').first.press('End' if k==1 else 'Home')
                assert ('Sem cobertura' if k==1 else 'Noite 0%') in page.locator('output').inner_text()
            if w==390 and gpu:page.screenshot(path=str(out/f'{id}-ed.jpg'),quality=85)
            with page.expect_download() as dl:page.locator('#save').click()
            assert page.locator('output').inner_text() in dl.value.path().read_text()
            page.locator('#reset').click()
            page.evaluate('window.scrollTo(0,0)')
            print(w,gpu,id,errors,flush=True)
        page.close()
    b.close()
assert not errors,errors
