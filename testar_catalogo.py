import subprocess
import sys
import tempfile
from pathlib import Path
from design.planejar import planejar, CATALOGO, ESTILOS

casos = {
    'site de barbearia':'agenda','uma loja de tênis':'loja','cardápio':'comida',
    'portfólio fotográfico':'portfolio','página de festival':'evento',
    'app escolar':'escola','me faz um app de estudos':'estudo','chat com IA':'chat',
    'melhora o painel':'dados','controlar gastos':'financas','app de treino':'treino',
    'rotas de ônibus':'mapa','revista digital':'editorial','imobiliária':'imoveis',
    'landing page 3D':'produto','site de eletricista':'servicos','app':'listas',
    'deixa bonito':'neutro','tarefas escolares':'estudo','site de fotografia':'portfolio'
}
casos['site para o meu app de estudos']='produto'
for pedido, perfil in casos.items():
    assert planejar(pedido)['perfil']==perfil, pedido
assert set(casos.values())=={p['id'] for p in CATALOGO}
assert planejar('app escolar e chat')['outras_hipoteses']
assert planejar('site e aplicativo')['plataforma']=='site e aplicativo'


def luz(cor):
    rgb = [int(cor[i:i+2],16)/255 for i in (1,3,5)]
    return sum(k*(x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4)
               for k,x in zip((0.2126,0.7152,0.0722),rgb))


for nome,(bg,fg,action,_) in ESTILOS.items():
    for cor in (fg,action):
        a,b=sorted([luz(bg),luz(cor)])
        assert (b+0.05)/(a+0.05)>=4.5, nome

with tempfile.TemporaryDirectory() as d:
    doc = Path(d)/'AGENTS.md'
    doc.write_text('Regra anterior',encoding='utf8')
    cmd = [sys.executable,str(Path(__file__).with_name('instalar.py')),d]
    subprocess.run(cmd,check=True)
    data = doc.read_text(encoding='utf8')
    assert data.startswith('Regra anterior') and 'rkaos-design/planejar.py' in data
    subprocess.run([sys.executable,'rkaos-design/planejar.py','app'],cwd=d,check=True,capture_output=True)
    assert subprocess.run(cmd,capture_output=True).returncode!=0
    assert data==doc.read_text(encoding='utf8')
print(f'OK • {len(casos)} pedidos, {len(ESTILOS)} paletas, instalação e repetição')

assert 'cine-aurora' in planejar('site de cinema com assentos')['referencias_locais'][0]['arquivo']
assert '035-' in planejar('resistores em paralelo')['referencias_locais'][0]['arquivo']
assert not planejar('faz um site')['referencias_locais']

from design.planejar import tecnologia, normalizar
assert len(tecnologia(normalizar("app Android e iOS offline")))==3
assert not any('Three' in x for x in planejar('site sem 3D')['tecnologias_sugeridas'])
assert planejar('painel sem chat')['perfil']=='dados'

def efeitos(pedido):
    return planejar(pedido)['movimento']['recursos']

assert 'React Bits / BlurText' in efeitos('portfólio de fotografia')
assert 'React Bits / Particles' in efeitos('site de astronomia')
assert not efeitos('app android de fotografia')
assert not efeitos('site com formulário e rolagem')
assert not efeitos('landing page sem animações')
assert not efeitos('galeria sem dependências')
assert not efeitos('dashboard premium com scroll')
assert 'Lenis' not in efeitos('site de produto para celular')
assert 'React Bits / Particles' not in efeitos('site sobre o espaço sem WebGL')
assert not efeitos('portfólio sem react e sem gsap')
assert not any('React' in item for item in efeitos('site de produto sem React Bits'))
assert not any('Lenis' in item for item in efeitos('site de produto sem rolagem suave'))
assert (Path('design') / planejar('sintetizador')['movimento']['referencia']).is_file()
print('OK • escolhas de movimento')

from design.edicao.conectar import routes
for r in routes():
    for isapp in [False, True]:
        query=('app de ' if isapp else 'site de ')+r['terms'][0]
        result=planejar(query)['analogias']
        assert any(x['adaptar']==r['guide'] for x in result),query
        assert all(1<=n<=102 for n in r['sites']) and 1<=r['app']<=52
    if r['scene']:
        assert planejar(query.replace('app','site'))['movimento']['abrir'].endswith('#'+r['scene'])
assert not efeitos('site de marcenaria sem 3D')
assert not efeitos('app Android de arquitetura')
assert not efeitos('site de observatório sem animações')
assert not planejar('quero um site')['analogias']
print('OK • analogias e cenas')
