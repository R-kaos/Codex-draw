"""Monta o índice portátil e o ZIP com HTMLs independentes."""
import json
import zipfile
from pathlib import Path

base = Path(__file__).resolve().parent
pasta = base / 'design/projetos'
dados = json.loads((pasta / 'catalogo.json').read_text(encoding='utf8'))
for item in dados:
    item['html'] = (pasta / item['file']).read_text(encoding='utf8')
assert len(set(x['file'] for x in dados)) == 102
assert len(set(x['html'].split('<script>')[-1] for x in dados)) == 102
texto = json.dumps(dados,ensure_ascii=False).replace('<',r'\u003c')
galeria = (base / 'galeria.html').read_text(encoding='utf8').replace('/*CATALOGO*/[]',texto)
destino = base / 'Codex-draw-102.html'
destino.write_text(galeria,encoding='utf8')
with zipfile.ZipFile(base / 'Codex-draw-102.zip','w',zipfile.ZIP_DEFLATED) as z:
    z.write(destino,destino.name)
    for p in sorted(pasta.glob('*.*')):
        z.write(p,'projetos/'+p.name)
