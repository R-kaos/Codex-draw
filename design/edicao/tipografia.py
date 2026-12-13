"""Confere quebras dentro de palavras no primeiro nível de leitura e nomes de marca."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

dist=Path(__file__).resolve().parents[1]/'atlas/dist'
issues=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for w in (320,390,768,1440):
        page=b.new_page(viewport={'width':w,'height':850},offline=True,reduced_motion='reduce')
        for section in ('apps','sites'):
            for path in sorted((dist/section).glob('*.html')):
                page.goto(path.as_uri())
                bugs=page.evaluate(r"""async()=>{
                    await document.fonts.ready
                    const found=[]
                    for(const e of document.querySelectorAll('h1,.mast b,header b,#tabs button')){
                        const range=new Range()
                        for(const node of e.childNodes){
                            if(node.nodeType!==3)continue
                            for(const m of node.data.matchAll(/[\p{L}\p{N}]+/gu)){
                                range.setStart(node,m.index)
                                range.setEnd(node,m.index+m[0].length)
                                if(range.getClientRects().length>1)found.push(m[0])
                            }
                        }
                        if(e.scrollWidth>e.clientWidth+2)found.push('excesso '+e.innerText)
                    }
                    if(document.documentElement.scrollWidth>innerWidth)found.push('largura')
                    return found
                }""")
                if bugs:issues.append((section,path.stem,w,bugs))
        page.close()
        print(w,[x for x in issues if x[2]==w],flush=True)
    b.close()
assert not issues,issues
