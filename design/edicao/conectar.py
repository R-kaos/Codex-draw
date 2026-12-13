"""Fontes opcionais e dados de arte do Atlas."""
import base64
import json
from pathlib import Path
from subprocess import check_output

root = Path(__file__).resolve().parent

def routes():
    result=[]
    for row in (root/'ramos.txt').read_text('utf8').splitlines():
        terms, sites, app, scene, guide = row.split('|')
        result.append(dict(terms=terms.split(','),sites=list(map(int,sites.split())),
                           app=int(app),scene=scene,guide=guide))
    return result

def load(projects):
    rows = (root/'direcao.txt').read_text('utf8').splitlines()
    script = """const art=require('./desenhos.cjs')
    const colors=JSON.parse(require('fs').readFileSync(0,'utf8'))
    console.log(JSON.stringify(colors.map((v,k)=>art(k+1,v))))"""
    palettes = [['#'+c for c in row.split('|')[1].split()] for row in rows]
    images = json.loads(check_output(['node','-e',script],input=json.dumps(palettes).encode(),cwd=root))
    for row, colors, proj, art in zip(rows,palettes,projects,images,strict=True):
        style, _, lead, body, cta, rule = row.split('|')
        proj.update(style=style,colors=colors,lead=lead,body=body,cta=cta,rule=rule,art=art)
    fonts=''
    for name,family in [('dm-sans','DM'),('fraunces','Fraunces')]:
        folder=root.parent/'atlas/cena/node_modules/@fontsource-variable'/name
        if not folder.is_dir():
            continue
        data=base64.b64encode((folder/'files'/f'{name}-latin-wght-normal.woff2').read_bytes()).decode()
        notice=(folder/'LICENSE').read_text('utf8').replace('*/','* /')
        fonts+=f'/*{notice}*/@font-face{{font-family:{family};font-weight:100 900;src:url(data:font/woff2;base64,{data})}}'
    return {'routes':routes(),'appcss':(root/'apps.css').read_text('utf8'), 'edcss':(root/'pagina.css').read_text('utf8'), 'fonts':fonts}
