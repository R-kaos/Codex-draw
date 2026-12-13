"""Inventário da distribuição, integridade, fontes distintas e contraste das capas."""
from pathlib import Path
from xml.etree.ElementTree import fromstring
from zipfile import ZipFile

base = Path(__file__).resolve().parent
targets = [
    ('sites','html',102), ('apps','html',52), ('animacoes','css',102),
    ('componentes/ferramentas','js',102), ('componentes/controles','html',51),
    ('componentes/interacoes','js',12), ('componentes/interacoes','html',12),
    ('componentes/icones','svg',102), ('componentes/3d','frag',52),
    ('componentes/3d','html',52), ('sistemas','css',52), ('sistemas','json',52),
    ('sistemas','html',52), ('prompts','md',102), ('prompts/apps','md',52),
    ('prompts/materia','md',3), ('gravuras','svg',102)
]

def light(color):
    rgb = [int(color[i:i+2],16)/255 for i in (0,2,4)]
    return sum(w * (v/12.92 if v<=0.04045 else ((v+0.055)/1.055)**2.4)
               for w,v in zip((0.2126,0.7152,0.0722),rgb))

with ZipFile(base.parent/'atlas/Atlas.zip') as z:
    assert z.testzip() is None
    names=set(z.namelist())
    assert len(names)==len(z.namelist())
    assert {'Atlas.html','Materia.html','Mare.html','Movimento.html','Edicao.md'}<=names
    for directory,ext,n in targets:
        found={f for f in names if f.rpartition('/')[0]==directory and f.endswith('.'+ext)}
        assert found=={f'{directory}/{j:03}.{ext}' for j in range(1,n+1)},directory
        contents={z.read(f) for f in found}
        assert len(contents)==n,(directory,ext,len(contents))
        if ext=='svg':
            for doc in contents:fromstring(doc)
        print(directory,ext,n,'·',len(contents),'fontes distintas')
    print(len(names),'arquivos com CRC válido')
for row in (base/'direcao.txt').read_text('utf8').splitlines():
    bg,ink,tone=map(light,row.split('|')[1].split())
    for fg in (ink,tone):
        assert (max(bg,fg)+0.05)/(min(bg,fg)+0.05)>=4.5,row
print('Contraste das paletas OK')
