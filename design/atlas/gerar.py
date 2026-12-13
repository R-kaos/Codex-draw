from pathlib import Path
import json
import sys
import subprocess
import zipfile

base=Path(__file__).resolve().parent
sys.path.insert(0,str(base.parent/'edicao'))
import conectar
out=base/'dist'
out.mkdir(exist_ok=True)
def read(p):
    return (base/p).read_text(encoding='utf8')
def rows(p):
    return read(p).strip().splitlines()

projects=json.loads(read('../projetos/catalogo.json'))
for p,step in zip(projects,rows('roteiro.txt'),strict=True):
    p['step']=step
    p['html']=read('../projetos/'+p['file'])
pairs=[]
for line in rows('duplas.txt'):
    ids,brand,title,layout,rule,goal=line.split('|')
    pairs.append(dict(ids=[int(j)-1 for j in ids.split()],brand=brand,title=title,layout=layout,rule=rule,goal=goal))
data=dict(projects=projects,pairs=pairs,icons=[s.split(' ',1) for s in rows('icones.txt')],movesets=[s.split('|') for s in rows('gestos.txt')],controls=[s.split('|',2) for s in rows('controles.txt')])
assert [len(x) for x in data.values()]==[102,52,102,102,51]
data.update(conectar.load(projects))
motion=base/'cena/movimento/dist/Movimento.html'
material=base/'cena/materia/dist/Materia.html'
if material.is_file():
    data['materialApp']=material.read_bytes().decode('utf8')
if motion.is_file():
    data['motionApp']=motion.read_bytes().decode('utf8')
lib='const library='+json.dumps(data,ensure_ascii=False).replace('<',r'\u003c')+';'
js='\n'.join(read(x) for x in ['../studio/fx.js','formas.js','fabricar.js','../edicao/pagina.js','../edicao/pecas.js','ambiente.js'])
(out/'Atlas.html').write_text(read('atlas.html').replace('/*LIB*/',lib).replace('/*JS*/',js).replace('/*ADVISOR*/',read('../edicao/pedido.js')),encoding='utf8')
script=lib+'\n'+js+'\n'+r"""
const fs=require('fs')
function write(folder,i,src,ext='html'){
 fs.mkdirSync(folder,{recursive:true})
 fs.writeFileSync(folder+'/'+serial(i)+'.'+ext,src)
}
projects.forEach((p,i)=>{
 write('sites',i,product(i,false))
 write('prompts',i,direction(i),'md')
 write('gravuras',i,p.art,'svg')
 write('componentes/ferramentas',i,mini(i),'js')
 write('componentes/icones',i,icon(i),'svg')
 write('animacoes',i,gesture(i),'css')
})
pairs.forEach((o,i)=>{
 write('apps',i,product(i,true))
 write('prompts/apps',i,appDirection(i),'md')
 write('sistemas',i,handbook(i))
 write('sistemas',i,system(i).css,'css')
 write('sistemas',i,JSON.stringify(system(i),null,2),'json')
})
Object.keys(campos).forEach((name,i)=>{
 write('componentes/3d',i,effect(i))
 write('componentes/3d',i,shader(name,Object.keys(finishes)[i%5]),'frag')
})
controls.forEach((_,i)=>write('componentes/controles',i,control(i)))
materialBriefs.forEach((_,i)=>write('prompts/materia',i,sceneDirection(i),'md'))
pieces.forEach((_,i)=>{
 const part=exportPiece(i)
 write('componentes/interacoes',i,part.code,'js')
 write('componentes/interacoes',i,part.html)
})
"""
subprocess.run(['node'],input=script.encode(),cwd=out,check=True)
with zipfile.ZipFile(base/'Atlas.zip','w',zipfile.ZIP_DEFLATED) as z:
    for p in sorted(out.rglob('*')):
        if p.is_file():z.write(p,p.relative_to(out))
    for f in sorted((base/'nativo').glob('*')):
        z.write(f,'nativo/'+f.name)
    z.write(base.parent/'edicao/README.md','Edicao.md')
    for p in [base.parent/'edicao/dist/Comparativo.html',material,motion,base/'cena/Mare.html',base/'README.md',base/'cena/LICENCAS.txt',base/'indice.md',base/'referencias.md']:
        if p.is_file():z.write(p,p.name)
