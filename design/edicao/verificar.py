"""Verifica capas e salva mosaicos para revisão em cada largura."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
from PIL import Image
from io import BytesIO
root=Path(__file__).resolve().parents[2]
dist=root/'design/atlas/dist'
qa=root/'qa/edicao'
qa.mkdir(parents=True,exist_ok=True)
errors=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for w,h in [(390,844),(1440,900),(320,720),(768,990)]:
        page=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce',offline=True)
        page.set_default_timeout(4000)
        page.on('pageerror',lambda e:errors.append((w,j,str(e))))
        page.on('request',lambda r:errors.append((w,j,'http')) if r.url.startswith('http') else None)
        thumb=180 if w<500 else 255
        th=round(thumb*h/w)
        sheet=Image.new('RGB',(thumb*6,th*17))
        for j in range(1,103):
            page.goto((dist/f'sites/{j:03d}.html').as_uri())
            issue=page.evaluate("""async()=>{
                await document.fonts.ready
                const selectors=['.head','.hero','.mast','.call','.cover','.back','.folio','.cover h1','#oficina']
                let bad=selectors.filter(s=>{const e=document.querySelector(s);return !e||e.scrollWidth>e.clientWidth+2})
                const h=document.querySelector('.head').getBoundingClientRect()
                const f=document.querySelector('figure').getBoundingClientRect()
                if(Math.min(h.bottom,f.bottom)-Math.max(h.top,f.top)>10&&Math.min(h.right,f.right)-Math.max(h.left,f.left)>10)bad.push('sobreposição')
                if(document.documentElement.scrollWidth>innerWidth+1)bad.push('largura')
                if(document.querySelector('.call a').offsetHeight<44)bad.push('alvo')
                if(!document.querySelector('figure svg').getBBox().width)bad.push('arte')
                return bad
            }""")
            if issue:errors.append([w,j,issue])
            if w in [390,1440]:
                shot=page.screenshot(type='jpeg',quality=78)
                sheet.paste(Image.open(BytesIO(shot)).resize((thumb,th)),(thumb*((j-1)%6),th*((j-1)//6)))
                if j in [1,2,3,4,5,6,7,8,9,10,19,24,69,70,81,102]:(qa/f'{j}-{w}.jpg').write_bytes(shot)
            page.locator('.call a').click()
            if page.evaluate("document.querySelector('#oficina').getBoundingClientRect().top>innerHeight*.5"):errors.append([w,j,'âncora'])
        if w in [390,1440]:sheet.save(qa/f'mosaico-{w}.jpg',quality=88)
        print(w,errors,flush=True)
        page.close()
    b.close()
(qa/'sinais.json').write_text(json.dumps(errors))
assert not errors
