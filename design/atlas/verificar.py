from playwright.sync_api import sync_playwright
from pathlib import Path
import json,os,sys
base=Path(__file__).resolve().parent
dist=base/'dist'
qa=base.parent.parent/'qa'/'atlas'
qa.mkdir(parents=True,exist_ok=True)
errors=[]
group=sys.argv[1] if len(sys.argv)>1 else 'all'
def wants(x):
    return group in ['all',x]
def start(path,w=390):
    global current
    current=str(path)
    page.set_viewport_size({'width':w,'height':840})
    page.goto((dist/path).as_uri())
def width():
    if page.evaluate("document.documentElement.scrollWidth>innerWidth+1"):
        errors.append([current,'largura'])
def test_flow(frame,item):
    steps,expected=item['test'].split('|')
    for step in steps.split(';'):
        target,op,value=step.partition('=')
        loc=frame.locator('#'+target)
        if op:
            loc.evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}",value)
        else:loc.click()
    actual=frame.locator('#result').inner_text()
    if expected not in actual:errors.append([current,expected,actual[:100]])
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page=browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(2400)
    page.on('pageerror',lambda e:errors.append([current,str(e)[:180]]))
    current=''
    if wants('flows'):
        cat=json.loads((base.parent/'projetos'/'catalogo.json').read_text())
        pairs=[[int(n)-1 for n in x.split('|')[0].split()] for x in (base/'duplas.txt').read_text().splitlines()]
        for kind,groupids in [('sites',[[i] for i in range(102)]),('apps',pairs)]:
            for j,ids in enumerate(groupids,1):
                try:
                    start(kind+f'/{j:03}.html',320)
                    width()
                    for i,n in enumerate(ids):
                        page.locator('#tabs button').nth(i).click()
                        test_flow(page.frame_locator('iframe').nth(i),cat[n])
                    page.fill('#memo','verificação')
                    page.click('#save')
                    page.locator('#status').filter(has_text='salva').wait_for()
                    page.reload()
                    page.locator('#tabs button').last.click()
                    page.locator('#records article').filter(has_text='verificação').wait_for()
                    page.click('#records article button:last-child')
                    page.wait_for_selector('#status button')
                    page.click('#status button')
                    page.set_viewport_size({'width':1280,'height':840})
                    width()
                    if j%20==0: print(kind,j,errors[-1:],flush=True)
                except Exception as e:errors.append([current,str(e)[:120]])
    if wants('parts'):
        for path in sorted(dist.glob('componentes/controles/*.html'))+sorted(dist.glob('sistemas/*.html')):
            start(path,320)
            width()
            if path.parent.name=='sistemas':
                page.fill('input','Teste')
                page.click('.primary')
                if 'Teste' not in page.inner_text('output'):errors.append([current,'seleção'])
        start('Atlas.html')
        assert not page.evaluate("""()=>{
          const out=[]
          for(let i=0;i<102;i++){
            const sheet=new CSSStyleSheet();sheet.replaceSync(gesture(i))
            const svg=new DOMParser().parseFromString(icon(i),'image/svg+xml')
            if(sheet.cssRules.length!==2||svg.querySelector('parsererror'))out.push(i)
          }
          return out
        }""")
        for n in range(8):
            page.evaluate('n=>openArea(n)',n)
            page.click('#next')
            width()
        page.evaluate('openArea(0)')
        page.fill('input','cinema')
        with page.expect_download() as d:page.click('#download')
        assert d.value.path().read_bytes()==(dist/'sites/069.html').read_bytes()
        print('controles, sistemas e galeria concluídos')
    if wants('gpu'):
        start('Atlas.html')
        result=page.evaluate("""()=>{
        let c=document.createElement('canvas');c.width=c.height=84;
        const gl=c.getContext('webgl'),imgs=new Set(),failures=[]
        for(const k of Object.keys(campos)){
          const fx=render(c,shader(k,'Cobre')),buf=new Uint8Array(84*84*4)
          gl.readPixels(0,0,84,84,gl.RGBA,gl.UNSIGNED_BYTE,buf)
          const url=c.toDataURL()
          if(gl.getError()||Math.max(...buf.filter((_,j)=>j%4!==3))<80||imgs.has(url))failures.push(k)
          imgs.add(url);fx.dispose()
        }
        return failures
        }""")
        errors.extend(result)
        if (base/'cena/Mare.html').exists():
            start(base/'cena/Mare.html')
            page.locator('canvas').wait_for()
            page.get_by_text('Girar',exact=True).click()
            page.get_by_text('Animar',exact=True).click()
            page.get_by_text('Pausar',exact=True).click()
            page.screenshot(path=str(qa/'mare.jpg'))
    browser.close()
print('Pendências',len(errors),errors[:20])
assert not errors
