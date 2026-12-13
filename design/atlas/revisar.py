"""Diagnóstico de HTML local confiável. Mantém a origem intacta."""
from pathlib import Path
import argparse,json,os
from playwright.sync_api import sync_playwright

probe="""() => {
 const vis=e=>e.getClientRects().length>0
 const nodes=[...document.querySelectorAll('body *')].filter(vis)
 const identify=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')
 const bad=nodes.filter(e=>e.getBoundingClientRect().right>innerWidth+2)
 const small=nodes.filter(e=>e.matches('button,input:not([type=hidden]),select,summary')&&e.getBoundingClientRect().height<43)
 const clipped=nodes.filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='hidden')
 const heads=nodes.filter(e=>e.matches('h1'))
 const font=new Set(nodes.filter(e=>e.innerText?.trim()).map(e=>getComputedStyle(e).fontFamily))
 const competing=nodes.filter(e=>e.matches('button.primary,[aria-pressed=true]'))
 return {overflow:document.documentElement.scrollWidth>innerWidth+1,
  excess:bad.map(identify).slice(0,10),small:small.map(identify),clip:clipped.map(identify),
  critique:[heads.length!==1?'Revisar título principal':'',font.size>3?'Revisar famílias tipográficas':'',competing.length>3?'Revisar ações concorrentes':''].filter(Boolean),
  dom:nodes.length,ms:performance.getEntriesByType('navigation')[0]?.duration,
  paints:performance.getEntriesByType('paint').map(x=>[x.name,x.startTime])}
}"""
changes=[
 ('overflow','*,*::before,*::after{box-sizing:border-box}body{overflow-wrap:anywhere}main,section,article,aside,fieldset,form,header,footer,nav,div{min-width:0}img,svg,canvas,iframe,video,pre,table,input,button,select,textarea{max-width:100%}pre{white-space:pre-wrap}'),
 ('small','button,summary,input:not([type=hidden],[type=checkbox],[type=radio]),select{min-height:46px}')]
def score(r):
    return sum(100*a['overflow']+len(a['small'])+5*len(a['clip'])+len(a['excess']) for a in r)

def review(source,out):
    out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        def run(css,stage):
            results=[]
            for w in [320,390,768,1440]:
                p=browser.new_page(viewport={'width':w,'height':860},reduced_motion='reduce')
                p.goto(source.resolve().as_uri())
                if css:p.add_style_tag(content=css)
                p.evaluate('document.fonts.ready')
                p.screenshot(path=str(out/f'{stage}-{w}.png'),full_page=True)
                results.append({'width':w,**p.evaluate(probe)})
                p.close()
            return results
        css=''
        current=run(css,'original')
        log={'original':current}
        for kind,patch in changes:
            if any(a[kind] for a in current):
                trial=run(css+patch,kind)
                log[kind]=trial
                if score(trial)<score(current) and all(score([a])<=score([b]) for a,b in zip(trial,current)):
                    css+=patch
                    current=trial
        log['final']=current
        (out/'relatorio.json').write_text(json.dumps(log,ensure_ascii=False,indent=2),encoding='utf8')
        (out/'proposta.css').write_text(css,encoding='utf8')
        browser.close()
        return score(log['original']),score(current)
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('arquivo',type=Path)
    parser.add_argument('--pasta',type=Path,default=Path('qa/revisao'))
    args=parser.parse_args()
    print('Ocorrências ponderadas antes e depois',review(args.arquivo,args.pasta))
