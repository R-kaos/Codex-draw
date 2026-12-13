from pathlib import Path
import os
import json
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
dist=base.parent/'atlas/dist'
out=base.parents[1]/'qa/edicao'
out.mkdir(exist_ok=True,parents=True)
errors=[]
expected=['51%','0%','Mundo','45 cm','100%','#eae1ca','Confirmado','Duas vistas','Café','16:9','3 de 3','0 em']
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-webgl'])
 for w in [320,1280]:
    p=b.new_page(viewport={'width':w,'height':850},offline=True,reduced_motion='reduce')
    p.set_default_timeout(5200)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto((dist/'Atlas.html').as_uri())
    p.frame_locator('iframe').locator('.cover').wait_for()
    p.locator('#advisor summary').click()
    p.locator('#idea').fill('quero um app escolar')
    p.locator('#advisor form button').click()
    p.locator('#suggest button').first.click()
    assert 'quero um app escolar' in p.locator('#prompt').input_value()
    assert 'Simular recuperação' in p.locator('#prompt').input_value()
    p.locator('#brand').fill('Escola & Família')
    assert 'Escola & Família' in p.locator('#prompt').input_value()
    p.locator('#next').click()
    assert 'quero um app escolar' not in p.locator('#prompt').input_value()
    p.locator('#brand').fill('')
    p.locator('#brief summary').click()
    p.locator('#advisor summary').click()
    p.locator('#idea').fill('site de arquitetura sem 3D')
    p.locator('#advisor form button').click()
    assert p.locator('#suggest button').count()==2
    p.locator('#idea').fill('site de arquitetura')
    p.locator('#advisor form button').click()
    p.locator('#suggest button').last.click()
    frame=p.frame_locator('iframe')
    frame.get_by_text('Pátio 08',exact=True).wait_for()
    assert 'maquete' in p.locator('#prompt').input_value()
    frame.locator('nav a').last.click()
    frame.locator('html[data-mode=ceu]').wait_for()
    frame.locator('.cta').click()
    frame.locator('#save').wait_for()
    p.locator('nav').get_by_text('Sites 102').click()
    frame.locator('.call a').click()
    assert frame.locator('#oficina').evaluate('e=>e.getBoundingClientRect().top<innerHeight*.5')
    frame.locator('.back a').click()
    p.evaluate('scrollTo(0,0)')
    p.screenshot(path=str(out/f'atlas{w}.jpg'))
    p.locator('#brief summary').click()
    p.locator('#brand').fill('Maré & luz')
    p.locator('#part').select_option(index=1)
    assert 'Maré & luz' in p.locator('#prompt').input_value()
    assert 'Abertura' in p.locator('#prompt').input_value()
    p.locator('input[type=search]').fill('cinema')
    assert 'Luzes da última sessão' in p.locator('#prompt').input_value()
    with p.expect_download() as d:p.locator('#saveBrief').click()
    assert d.value.path().read_text()==p.locator('#prompt').input_value()
    p.locator('#brief summary').click()
    for key in ['#download','#extra']:
        with p.expect_download() as d:p.locator(key).click()
        assert d.value.path().read_bytes()==(dist/('sites/069.html' if key=='#download' else 'gravuras/069.svg')).read_bytes()
    p.locator('nav').get_by_text('Matéria 3').click()
    p.frame_locator('iframe').locator('#stage svg').wait_for()
    p.locator('nav').get_by_text('Interações 12').click()
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    p.frame_locator('iframe').locator('input').press('ArrowRight')
    assert '51%' in p.frame_locator('iframe').locator('output').inner_text()
    for k,s in enumerate(expected,1):
        p.goto((dist/f'componentes/interacoes/{k:03d}.html').as_uri())
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),k
        p.evaluate("window.changes=[];document.addEventListener('cd-change',e=>changes.push(e.detail))")
        if k==1:p.locator('input').press('ArrowRight')
        else:
            if k in [5,12]:p.locator('input').press('ArrowRight')
            buttons=p.locator('button')
            if k in [9,10,11]:buttons.last.click()
            else:buttons.first.click()
        assert s in p.locator('output').inner_text(),(k,p.locator('output').inner_text())
        assert p.evaluate("changes.length>0"),k
    print(w,'OK',flush=True)
    p.close()
 b.close()
assert not errors,errors
