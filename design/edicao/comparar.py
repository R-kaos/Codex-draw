"""Monta o caderno visual a partir de capturas reais dos dois testes de Matéria."""
from pathlib import Path
import base64
import json

base=Path(__file__).resolve().parent
qa=base.parents[1]/'qa/edicao'
dest=base/'dist'
dest.mkdir(exist_ok=True)
shots={}
for name in ['movel','amostra','casa','planta','ceu','pintura']:
    for w in [390,1440]:
        key=name+str(w)
        shots[key]='data:image/jpeg;base64,'+base64.b64encode((qa/(key+'.jpg')).read_bytes()).decode()
doc=(base/'comparar.html').read_text('utf8').replace('/*SHOTS*/',json.dumps(shots))
(dest/'Comparativo.html').write_text(doc,'utf8')
