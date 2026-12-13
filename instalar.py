"""Instala uma cópia local sem substituir arquivos do projeto."""
from pathlib import Path
import shutil, sys
base = Path(__file__).resolve().parent
dest = Path(sys.argv[1]).resolve(strict=True)
guide = dest / 'rkaos-design'
agent = dest / 'AGENTS.md'
if agent.is_symlink() or guide.is_symlink():
    sys.exit('Destino simbólico. Revise o caminho.')
if guide.exists():
    sys.exit('Pasta existente preservada. Confira a versão instalada.')
notes = (base/'AGENTS.md').read_text(encoding='utf8').replace('design/', 'rkaos-design/')
shutil.copytree(base/'design', guide, ignore=shutil.ignore_patterns('__pycache__','node_modules','bits','dist','Mare.html','LICENCAS.txt','Atlas.zip','aprendizado.local.*'))
with agent.open('a', encoding='utf8') as file:
    file.write('\n\n'+notes)
print('Guia instalado em',dest)
