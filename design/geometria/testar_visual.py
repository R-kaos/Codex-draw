"""Optional browser tests: python design/geometria/testar_visual.py. No network."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
URL=(Path(__file__).parent/'laboratorio.html').resolve().as_uri()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox'])
    count=0
    for width in (320,390,768,1440):
        page=browser.new_page(viewport={'width':width,'height':900},reduced_motion='reduce')
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(URL)
        for theme in ('light','dark'):
            if theme=='dark': page.locator('#theme').click()
            for direction in ('ltr','rtl'):
                page.select_option('#direction',direction)
                for placement in ('leading','trailing','text','icon','wrap'):
                    page.select_option('#placement',placement)
                    for shape in ('pill','round'):
                        page.select_option('#shape',shape)
                        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
                        actual=page.locator('#after').evaluate("""e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {width:r.width,height:r.height,start:parseFloat(s.paddingInlineStart),end:parseFloat(s.paddingInlineEnd),radius:parseFloat(s.borderTopLeftRadius)}}""")
                        assert actual['height']>=43.5 and actual['width']>=43.5,actual
                        assert actual['start']>=0 and actual['end']>=0
                        if placement in ('text','icon','wrap'): assert abs(actual['start']-actual['end'])<.5,actual
                        if placement=='leading' and shape=='pill': assert abs(actual['radius']-actual['height']/2)<.75,actual
                        if placement=='leading' and shape=='pill': assert abs(actual['start']+10-actual['radius'])<.75,actual
                        if placement=='trailing' and shape=='pill': assert abs(actual['end']+10-actual['radius'])<.75,actual
                        count+=1
            page.locator('#after').focus();page.keyboard.press('Enter');assert 'depois' in page.locator('#action').inner_text()
        page.locator('#inset').fill('12')
        assert page.locator('#nest .og-inner').evaluate('e=>parseFloat(getComputedStyle(e).borderTopLeftRadius)')==12
        assert not errors,errors
        page.close()
    browser.close()
    print(f'{count} rendered geometry cases + keyboard/nesting passed')
