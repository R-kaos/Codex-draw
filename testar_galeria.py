import os,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    errors=[]
    for width in [320,390,1280]:
        p=b.new_page(viewport={'width':width,'height':844})
        p.set_default_timeout(3000)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto((base/'Codex-draw-102.html').as_uri())
        assert p.locator('#items button').count()==102
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.frame_locator('iframe').locator('#a').wait_for()
        p.screenshot(path=str(base/f'qa/indice-{width}.jpg'))
        p.fill('input','cinema')
        p.frame_locator('iframe').locator('#s0').click()
        assert '18' in p.frame_locator('iframe').locator('#result').inner_text()
        p.click('#full');p.click('#full')
        with p.expect_download() as got:
            p.click('#save')
        file=got.value
        path=Path(tmp)/file.suggested_filename
        file.save_as(path)
        assert path.read_bytes()==(base/'design/projetos'/path.name).read_bytes()
        p.fill('input','zzzzzz')
        assert p.locator('#stage').is_hidden()
        p.fill('input','')
        p.click('#prev')
        p.frame_locator('iframe').locator('#w').wait_for()
        p.close()
    assert not errors,errors
    b.close()
