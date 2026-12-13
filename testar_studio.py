import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
(root/'qa').mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page=browser.new_page(viewport={'width':390,'height':844})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto((root/'Codex-draw.html').as_uri())
    print(errors,flush=True)
    assert page.evaluate('db.map(x=>x.length)')==[102,51,320,50,105,51]
    page.set_default_timeout(3000)
    for width in [320,390,768,1440]:
        page.set_viewport_size({'width':width,'height':880})
        for tab in range(6):
            page.evaluate('j=>navigate(j)',tab)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,tab)
            if tab in [0,3]:page.screenshot(path=str(root/f'qa/studio-{width}-{tab}.png'),full_page=True)
    print('24 layouts',flush=True)
    page.evaluate('navigate(5)')
    print(page.evaluate("""()=>{
      let c=document.createElement('canvas');c.width=c.height=80
      const gl=c.getContext('webgl')
      if(!gl)throw Error('WebGL')
      const imgs=new Set()
      for(let row of db[3]){
        const fx=render(c,shader(row.title,row.meta)),buf=new Uint8Array(80*80*4)
        gl.readPixels(0,0,80,80,gl.RGBA,gl.UNSIGNED_BYTE,buf)
        if(gl.getError()||Math.max(...buf.filter((_,j)=>j%4!==3))<80)throw Error(row.title+row.meta)
        imgs.add(c.toDataURL());fx.dispose()
      }
      if(imgs.size!==50)throw Error(imgs.size)
      return imgs.size
    }"""),'shaders',flush=True)
    page.evaluate("""()=>{
      for(const r of db[4]){
       const s=new CSSStyleSheet();s.replaceSync(motion(r.title,r.v))
       if(s.cssRules.length!==2)throw Error(r.title)
      }
      for(const r of db[5])if(!CSS.supports('color',tokens(r.i,r.v).accent))throw Error(r.title)
    }""")
    test=browser.new_page(viewport={'width':320,'height':820})
    test.on('pageerror',lambda e:errors.append(str(e)))
    test.set_default_timeout(2500)
    for idx in range(153):
        f=idx%9
        source=page.evaluate('idx=>template(Math.floor(idx/9),idx%9)',idx)
        test.set_content(source)
        assert test.evaluate('document.documentElement.scrollWidth<=innerWidth'),idx
        if f==0:
            test.click('#next');assert '2 / 3' in test.inner_text('#step')
        if f in [1,7,8]:
            test.fill('textarea' if f==7 else 'input',{1:'2027-03-01',7:'teste',8:'2027-03-01T09:00'}[f])
            test.click('form button');assert test.locator('.line').count()
            test.click('.line button')
        if f==2:
            test.click('[data-n="1"]');assert '30' in test.inner_text('#msg')
            test.click('#finish');test.click('.line button')
        if f==3:
            test.click('#list button');test.click('#close')
        if f==4:
            test.click('form button');assert '50' in test.inner_text('#msg')
        if f==5:
            for _ in range(3):test.click('#next')
            assert test.is_disabled('#next');test.click('#prev')
        if f==6:
            test.click('#list button');assert '1 de 3' in test.inner_text('#msg')
            test.click('#reset')
        assert not errors,errors[:3]
    print('153 fluxos',flush=True)
    for idx in range(320):
        test.set_content(page.evaluate('j=>{let {f,n,meta}=db[2][j];return f<16?part(f,n,meta):chart(f-16,n)}',idx))
        assert test.evaluate('document.documentElement.scrollWidth<=innerWidth'),idx
        if idx//10==8:
            test.click('section>button');test.click('dialog button')
        if idx//10==12:
            test.click('button:last-child');assert int(test.inner_text('output'))==idx%10+2
    assert not errors,errors[:5]
    print('320 componentes')
    browser.close()
