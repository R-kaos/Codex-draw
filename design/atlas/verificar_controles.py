"""Uma ação distinta por controle. Não inclui sensores ou serviços externos."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
cases=[
("q('summary').click()", "q('details').open"),
("b.click();const closed=new Promise(r=>q('dialog').addEventListener('close',r));q('dialog button').click();await closed", "o.textContent==='cancelado'"),
("type('bar')","q('li').hidden"),
("type('abc')","o.textContent.includes('77')"),
("all('input')[1].click()","f.indeterminate"),
("all('button')[1].click()","o.textContent==='2'"),
("type('2028-02')","o.textContent.includes('29')"),
("b.click()","f.type==='text'"),
("b.click();b.click()","!q('p').hidden"),
("await b.onclick()","!!o.textContent"),
("b.click()","q('td').innerText==='Sol'"),
("all('button')[1].click()","q('li').textContent==='Rio'"),
("b.click()","!q('aside')"),
("type('nome@example.org');b.click()","o.textContent.includes('válido')"),
("file()","!q('img').hidden"),
("file()","o.textContent.includes('bytes')"),
("type('tag');b.click()","q('div button').textContent.includes('tag')"),
("all('button')[2].click()","o.textContent==='3/5'"),
("type('12')","o.textContent.includes('12')"),
("type('monospace')","q('p').style.fontFamily==='monospace'"),
("type('26')","q('p').style.fontSize==='26px'"),
("type('60')","q('div').style.opacity==='0.6'"),
("type('55')","q('i').style.width==='55%'"),
("b.click()","q('div').style.flexDirection==='column'"),
("type('40')","o.textContent.includes('40')"),
("b.dispatchEvent(new KeyboardEvent('keydown',{key:'a'}))","o.textContent==='a'"),
("type('Oi');b.click()","q('li').textContent==='Oi'"),
("b.click()","o.textContent.startsWith('1')"),
("type('SP')","all('select')[1].value==='Santos'"),
("type('Recife')","f.list.options[1].value===f.value"),
("type('Lia');b.click();all('input')[1].value='BH';b.click()","o.textContent.includes('BH')"),
("b.click()","!f.hidden"),
("b.click()","b.textContent.includes('Horizonte')"),
("b.click();b.click()","b.disabled"),
("b.click();await new Promise(r=>setTimeout(r,900))","o.textContent==='Concluído'"),
("b.click()","b.textContent==='Pausar'"),
("b.click()","o.textContent==='720'"),
("type('2026-05-10')","all('input')[1].min===f.value"),
("type('a12345')","f.value==='12345'"),
("b.click()","b.textContent==='Modo claro'"),
("b.click()","q('progress').value===1"),
("type('Ana Dias')","o.textContent==='AD'"),
("type('#447788')","o.textContent==='#447788'"),
("all('button')[1].click()","o.textContent.includes('Beto')"),
("type('25')","o.textContent==='100.0%'"),
("type('Rua');b.click()","all('input')[1].value==='Rua'"),
("type('Verduras')","q('li').textContent==='Alface'"),
("b.click()","o.textContent==='2 de 3'"),
("type('nota');b.click()","f.value==='nota'"),
("type('céu')","q('mark').textContent==='céu'"),
("f.click();b.click()","o.textContent.includes('registrada')")
]
root=Path(__file__).resolve().parent/'dist/componentes/controles'
assert len(cases)==len(list(root.glob('*.html')))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page(viewport={'width':320,'height':820})
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    for i,(action,expected) in enumerate(cases,1):
        p.goto((root/f'{i:03}.html').as_uri())
        code="""async()=>{
        const q=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),o=q('output'),b=q('button'),f=q('input,textarea,select')
        function type(v){f.value=v;f.dispatchEvent(new Event('input'));f.dispatchEvent(new Event('change'))}
        function file(){let t=new DataTransfer();t.items.add(new File(['<svg xmlns="http://www.w3.org/2000/svg" width="3" height="3"></svg>'],'test.svg',{type:'image/svg+xml'}));f.files=t.files;f.dispatchEvent(new Event('change'))}
        """+action+";return "+expected+"}"
        try:
            if not p.evaluate(code):errors.append((i,expected))
        except Exception as e:errors.append((i,str(e)[:130]))
    browser.close()
    assert not errors,errors
    print('51 controles OK')
