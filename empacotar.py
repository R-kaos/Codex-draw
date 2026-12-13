"""Gera HTML portátil sem dependências externas."""
from pathlib import Path
import re
base=Path(__file__).resolve().parent
src=base/'design/studio'
html=(src/'index.html').read_text(encoding='utf8')
standalone=re.sub(r'<script src="([a-z]+\.js)"></script>',lambda m:'<script>\n'+(src/m[1]).read_text(encoding='utf8')+'\n</script>',html)
(base/'Codex-draw.html').write_text(standalone,encoding='utf8')
