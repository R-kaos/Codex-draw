"""Exercita pintura, arrasto, rolagem e croqui com movimento habilitado."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

here=Path(__file__).resolve().parent
out=here.parents[3]/'qa/edicao'
out.mkdir(parents=True,exist_ok=True)
errors=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),
        args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    for w in [390,1440]:
        p=b.new_page(viewport={'width':w,'height':860},offline=True,has_touch=w==390)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(9000)
        for mode in ['movel','casa','ceu']:
            p.goto((here/'dist/Materia.html').as_uri()+'#'+mode)
            p.wait_for_selector('html[data-mode='+mode+'] canvas')
            p.wait_for_timeout(800)
            stage=p.locator('#stage')
            def mark():
                p.wait_for_timeout(320)
                return stage.screenshot()
            if mode=='casa':
                p.locator('.cta').click()
                p.wait_for_function('document.querySelector("input").valueAsNumber>=82')
                p.wait_for_timeout(650)
                p.locator('.sketch').click()
                assert 'Croqui' in p.locator('output').inner_text()
                p.wait_for_timeout(640)
                p.screenshot(path=out/f'planta{w}.jpg')
                assert p.locator('.sketch').get_attribute('aria-pressed')=='true'
                assert p.locator('input').last.is_disabled()
                p.locator('input').first.press('Home')
                p.evaluate('window.scrollBy(0,40)')
                p.wait_for_timeout(480)
                assert 'Com cobertura' in p.locator('output').inner_text()
            else:
                before=mark()
                box=stage.bounding_box()
                x,y=box['x']+box['width']/2,box['y']+box['height']/2
                if w==390:
                    session=p.context.new_cdp_session(p)
                    for action,d in [('touchStart',-57),('touchMove',-30),('touchMove',0),('touchMove',64),('touchEnd',0)]:
                        session.send('Input.dispatchTouchEvent',dict(type=action,touchPoints=[] if action=='touchEnd' else [dict(x=x+d,y=y)]))
                        p.wait_for_timeout(85)
                    session.detach()
                else:
                    p.mouse.move(x-80,y)
                    p.mouse.down()
                    p.mouse.move(x+95,y,steps=10)
                    p.mouse.up()
                    p.mouse.move(1,1)
                assert before!=mark(),(mode,w)
                if mode=='ceu':p.screenshot(path=out/f'pintura{w}.jpg')
                p.locator('.cta').click()
                p.wait_for_timeout(900)
                if mode=='movel':
                    for wood in ['Freijó','Nogueira','Ébano']:
                        p.get_by_text(wood,exact=True).click()
                        for color in ['Argila','Musgo','Azul','Linho']:
                            p.get_by_text(color,exact=True).click()
                            for width in ['68','76','86']:
                                p.get_by_text(width+' cm',exact=True).click()
                                assert ' · '.join([wood,color,width]) in p.locator('output').inner_text()
                    p.screenshot(path=out/f'amostra{w}.jpg')
            print(mode,w,'OK',flush=True)
        p.close()
    b.close()
assert not errors,errors
