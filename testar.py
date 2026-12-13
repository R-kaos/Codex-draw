from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    for width in (320,390,768,1440):
        page.set_viewport_size(dict(width=width,height=850))
        page.goto((Path(__file__).parent/'design/index.html').resolve().as_uri())
        for mode in ('Site','Aplicativo'):
            page.get_by_role('button',name=mode,exact=True).click()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            page.screenshot(path=f'qa/{mode}-{width}.png',full_page=True)
            if mode=='Site':
                page.locator('#next').click()
                assert '20h' in page.locator('#show').inner_text()
            else:
                page.get_by_text('Abaixo de 60').click()
                assert page.locator('details:visible').count()==1
                page.locator('summary:visible').press('Enter')
                assert '16 + 18' in page.locator('details:visible').inner_text()
                page.get_by_text('Todas').click()
                assert page.locator('details:visible').count()==3
    assert not errors, errors
    browser.close()
    print('OK • 8 vistas')
