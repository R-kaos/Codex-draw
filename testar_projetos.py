from playwright.sync_api import sync_playwright
from pathlib import Path
import os,tempfile
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    p=b.new_page(viewport={'width':360,'height':800})
    p.set_default_timeout(3000)
    issues=[]
    p.on("pageerror",lambda e:issues.append(str(e)))
    p.goto((Path(__file__).parent/'Codex-draw.html').resolve().as_uri())
    for tab in [0,1]:
        p.evaluate('t=>navigate(t)',tab)
        with p.expect_download() as dl:
            p.locator('#tools button').click()
        target=Path(tmp)/f'{tab}.html'
        dl.value.save_as(target)
        q=b.new_page(viewport={'width':320,'height':700})
        q.set_default_timeout(3000)
        q.on("pageerror",lambda e:issues.append(str(e)))
        q.goto(target.as_uri())
        links=q.locator('nav a')
        assert links.count()==[6,3][tab]
        for a in links.all():
            a.click()
            q.frame_locator('iframe').locator('header small').get_by_text(a.inner_text()).count()
            q.frame_locator('iframe').locator('header small').filter(has_text=a.inner_text()).wait_for()
            assert q.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if tab==1:
            links.first.click()
            inner=q.frame_locator('iframe')
            inner.locator('#list button').first.click()
            q.reload()
            inner.locator('#msg').filter(has_text='1 de 3').wait_for()
        q.close()
    assert not issues,issues
    print('Navegação e persistência OK')
    b.close()
