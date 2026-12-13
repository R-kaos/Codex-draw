"""Planejamento local determinístico. Não envia o pedido para serviços externos."""
import csv
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).parent
with (ROOT / "catalogo.tsv").open(encoding="utf8") as f:
    CATALOGO = list(csv.DictReader(f, delimiter="\t"))
ESTILOS = json.loads((ROOT / "estilos.json").read_text(encoding="utf8"))


def normalizar(texto):
    ascii_text = unicodedata.normalize("NFKD", texto.lower()).encode("ascii", "ignore").decode()
    return " " + " ".join(re.findall("[a-z0-9]+", ascii_text)) + " "


def planejar(pedido):
    texto = normalizar(pedido)
    def contem(termo):
        return bool(termo) and (" " + termo + " ") in texto

    def pontos(item):
        return sum(len(t.split()) ** 2 for t in item["termos"].split("|") if contem(t))

    opcoes = sorted(CATALOGO, key=pontos, reverse=True)
    acertos = [x for x in opcoes if pontos(x)]
    foco = acertos[0] if acertos else CATALOGO[-1]
    app = any(map(contem, ["app", "aplicativo", "android", "ios", "mobile"]))
    web = any(map(contem, ["site", "web", "landing page", "pagina"]))
    if re.search(r" (site|pagina|landing page) (para |do |pro |de )(o |meu |um |meu novo )*(app|aplicativo) ", texto) and not contem("site e app"):
        app = False
        foco = next(x for x in CATALOGO if x["id"] == "produto")
    if app and not acertos:
        foco = next(x for x in CATALOGO if x["id"] == "listas")
    estilo = foco["estilo"]
    if any(map(contem, ["dark", "escuro", "escura"])) and not contem("sem modo escuro"):
        estilo = "Noite"
    fundo, tinta, acao, direcao = ESTILOS[estilo]
    return {
        "perfil": foco["id"],
        "outras_hipoteses": [x["id"] for x in acertos[:4] if x != foco],
        "confianca": "revisar intenção" if len(acertos) != 1 else "sugestão por palavra-chave",
        "plataforma": "site e aplicativo" if web and app else "aplicativo" if app else "web responsiva",
        "acao": foco["objetivo"], "estrutura": foco["composicao"],
        "direcao": direcao, "cores": dict(fundo=fundo, texto=tinta, acao=acao),
        "compacto": "Uma tarefa por vista, ação acessível com teclado aberto e retorno previsível." if app else "Ordem de leitura linear, ação perto do conteúdo e navegação curta.",
        "amplo": "Lista e detalhe sincronizados." if app else "Distribua os elementos pelo peso do conteúdo, com limite de largura.",
        "estados": ["inicial", "carregando", "vazio", "erro recuperável", "sucesso"],
        "aceite": foco["teste"],
        "revisao": "Compare duas composições. Priorize o pedido e a identidade existente. Valide o fluxo em tela estreita e larga."
    }


if __name__ == "__main__":
    print(json.dumps(planejar(" ".join(sys.argv[1:])), ensure_ascii=False, indent=2))
