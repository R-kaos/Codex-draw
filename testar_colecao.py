import json,os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
folder=root/'design/projetos'
qa=root/'qa'
qa.mkdir(exist_ok=True)
items=json.loads((folder/'catalogo.json').read_text())
issues=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 p=b.new_page(reduced_motion="reduce")
 p.set_default_timeout(1400)
 p.on('pageerror',lambda e: issues.append((i,str(e))))
 for i,item in enumerate(items,1):
  if len(sys.argv)>1 and i<int(sys.argv[1]):continue
  for w in (320,1280):
   try:
    p.set_viewport_size(dict(width=w,height=820))
    p.goto((folder/item['file']).as_uri())
    if p.evaluate('document.documentElement.scrollWidth>innerWidth+1'):issues.append((i,w,'width'))
    p.screenshot(path=str(qa/f'{i:03}-{w}.jpg'),quality=65,full_page=True)
    steps,expected=item['test'].split('|')
    for step in steps.split(';'):
     target,op,value=step.partition('=')
     loc=p.locator('#'+target)
     if op:
      loc.evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}",value)
     else:loc.click()
    actual=p.locator('#result').inner_text()
    if expected not in actual:issues.append((i,w,expected,actual))
    if p.evaluate('document.documentElement.scrollWidth>innerWidth+1'):issues.append((i,w,'after'))
   except Exception as e:issues.append((i,w,str(e)[:110]))
 b.close()
print('Testados',len(items),issues)
assert not issues
