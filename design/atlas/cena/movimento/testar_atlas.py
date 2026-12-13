"""Integração com o Atlas, navegação e degradação sem WebGL."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

base=Path(__file__).resolve().parent
app=base/'dist/Movimento.html'
atlas=base.parents[1]/'dist/Atlas.html'
errors=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-webgl'])
    p=b.new_page(offline=True,viewport={'width':1280,'height':810})
    p.set_default_timeout(12000)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto(app.as_uri()+'#orbita')
    p.locator('.globe canvas').wait_for()
    assert p.evaluate("document.querySelector('.particles-canvas').getContext('webgl2')===null")
    assert p.locator('.globe canvas').evaluate("el=>el.getContext('2d').getImageData(420,420,1,1).data[3]===255")
    p.locator('.pill').click()
    p.wait_for_function('scrollY>100')
    p.goto(app.as_uri()+'#lume')
    p.locator('.legend button').hover()
    p.locator('[data-magnet-active]').wait_for()
    p.mouse.move(5,5)
    p.mouse.wheel(0,550)
    p.wait_for_function("scrollY>200&&getComputedStyle(document.querySelector('.vista')).transform!=='none'")
    p.goto(app.as_uri()+'#pulso')
    p.locator('.synth').wait_for()
    p.add_init_script("Object.defineProperty(navigator,'deviceMemory',{value:2})")
    p.goto(atlas.as_uri())
    p.get_by_role('button',name='Estudos 1').click()
    f=p.frame_locator('iframe')
    f.locator('.switch').click()
    f.locator('.pick').last.click()
    f.locator('.globe canvas').wait_for()
    assert not f.locator('.particles-canvas').count()
    with p.expect_download() as saved:
        p.locator('#download').click()
    assert saved.value.path().read_bytes()==app.read_bytes()
    b.close()
assert not errors,errors
print('OK • WebGL desativado, links, magnetismo, rolagem, pouca memória e download pelo Atlas')
