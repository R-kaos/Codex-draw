"""Obtenha os componentes diretamente da revisão auditada, sem revendê-los."""
import hashlib
from pathlib import Path
from urllib.request import urlopen
from concurrent.futures import ThreadPoolExecutor

REV = "c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3"
BASE = "https://raw.githubusercontent.com/DavidHDev/react-bits/" + REV + "/"
DEST = Path(__file__).resolve().parent / "bits"
FILES = {
    "LICENSE.md": "4bdd1fa59a6b7d5954bc3b213dbc34e455c635a94bbcecf9293553797d0fad02",
    "src/content/TextAnimations/BlurText/BlurText.jsx": "f851c51dd709564b7cf5d4d06a991adab8932e04199dde1b083f8b8363ccb6a3",
    "src/content/Animations/Magnet/Magnet.jsx": "f1651ba9a8470ba8f7ba9a90edd0fe3ad44d15016279203558a1e6e2672e5425",
    "src/content/Backgrounds/Particles/Particles.jsx": "bfce05f17509e660430009d78df5e90112250f10a8dcc7245f6915c57f3e50c9",
    "src/content/Backgrounds/Particles/Particles.css": "13108261d7541ade64a60fb850f901a80cc81329b98d1b6c07b5861dc8fa2401",
}

def get(path):
    dst = DEST / Path(path).name
    digest = lambda b: hashlib.sha256(b).hexdigest()
    if dst.exists() and digest(dst.read_bytes()) == FILES[path]:
        return
    with urlopen(BASE + path, timeout=45) as response:
        data = response.read(100_000)
    if digest(data) != FILES[path]:
        raise ValueError("Resumo SHA-256 divergente em " + path)
    dst.write_bytes(data)

if __name__ == "__main__":
    DEST.mkdir(exist_ok=True)
    with ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(get, FILES))
    print("React Bits verificado em", REV)
