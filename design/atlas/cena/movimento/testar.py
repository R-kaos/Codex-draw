"""Testes de comportamento e limites geométricos, sem precisar de internet."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

BASE = Path(__file__).resolve().parent
QA = BASE.parents[3] / 'qa' / 'movimento'
QA.mkdir(exist_ok=True, parents=True)
errors = []

def check(page, label, width):
    page.wait_for_timeout(520)
    assert page.evaluate("""()=>{
      const inside=el=>el.getBoundingClientRect().left>=-1&&el.getBoundingClientRect().right<=innerWidth+1
      return [...document.querySelectorAll('header button,.pill,.title,.synth,.foot')].every(inside)
      && [...document.querySelectorAll('.pads,.hardware,header,.intro,.title')].every(e=>e.scrollWidth<=e.clientWidth+1)
    }"""), (width,label)
    page.screenshot(path=str(QA / f'{width}-{label}.jpg'),quality=85)

def goto(i):
    page.locator('.switch').click()
    page.locator('.pick').nth(i).click()

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for w,h in [(320,700),(390,844),(768,960),(1440,900)]:
        touch=w<500
        reduced=w in (320,768)
        page=b.new_page(viewport=dict(width=w,height=h),has_touch=touch,is_mobile=touch,
                        reduced_motion='reduce' if reduced else 'no-preference',offline=True)
        page.set_default_timeout(12000)
        page.on('pageerror',lambda err: errors.append(str(err)))
        page.on('request',lambda r: errors.append(r.url) if r.url.startswith('http') else None)
        page.goto((BASE/'dist/Movimento.html').as_uri())
        page.locator('.vista canvas').wait_for()
        assert page.evaluate("document.documentElement.classList.contains('lenis')")== (not touch and not reduced)
        check(page,'lume',w)
        if touch:page.locator('.foot button').last.tap()
        else:page.locator('.foot button').last.press('Enter')
        page.locator('.legend').get_by_text('A maré desenha um segundo céu.').wait_for()
        page.locator('.legend button').click()
        if w==390:
            with page.expect_download() as saved:
                page.locator('.sheet .pill').click()
            assert saved.value.suggested_filename=='Salinas.png'
            assert saved.value.path().read_bytes()[:8]==b'\x89PNG\r\n\x1a\n'
        page.keyboard.press("Escape")
        assert page.locator('.legend button').evaluate("e=>document.activeElement===e")
        page.locator('.under .arrows button').last.click()
        assert page.locator('.under b').inner_text()=='Lua Fria'
        page.locator('.gallery3d').scroll_into_view_if_needed()
        page.wait_for_timeout(620)
        page.screenshot(path=str(QA / f'{w}-acervo.jpg'),quality=85)
        goto(1)
        check(page,'pulso',w)
        page.locator('.rec').click()
        page.locator('.pads button').nth(1).click()
        page.keyboard.press('j')
        page.locator('.rec').click()
        assert '2/8' in page.locator('.synth').inner_text()
        page.locator('.intro button').click()
        page.get_by_text('Parar',exact=True).click()
        page.locator('.options button').last.click()
        assert 'Quadrada' in page.locator('.lcd').inner_text()
        page.locator('input').press('ArrowRight')
        assert '109 BPM' in page.locator('.synth').inner_text()
        goto(2)
        check(page,'orbita',w)
        assert page.locator('.particles-canvas').count()==int(not reduced)
        page.locator('.foot button').last.click()
        assert 'Névoa' in page.locator('.title').text_content()
        page.locator('.options button').last.click()
        assert page.locator('.world b').all_inner_texts()==['2','3','1']
        page.locator('.world').last.click()
        assert 'Íris' in page.locator('.title').text_content()
        if not reduced:
            page.locator('.toggle').click()
            assert not page.locator('.particles-canvas').count()
            assert not page.evaluate("document.documentElement.classList.contains('lenis')")
            page.locator('.toggle').click()
            page.emulate_media(reduced_motion='reduce')
            page.locator('.toggle').wait_for(state='detached')
        goto(0)
        assert 'Serra Azul' in page.locator('.title').text_content()
        page.close()
        print('OK',w,flush=True)
    b.close()
assert not errors,errors
