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


def referencias(pedido):
    """Busca por palavras inteiras. Não sugere um tema sem correspondência."""
    path = ROOT / "projetos" / "catalogo.json"
    if not path.exists():
        return []
    ignore = set("a ao as o os e em da de do dos das na no um uma para com por que ou me pra eu quero faz crie fazer site app criar aplicativo pagina sobre".split())
    termos = set(normalizar(pedido).split()) - ignore
    opcoes = []
    for item in json.loads(path.read_text(encoding="utf8")):
        titulo = set(normalizar(item["title"]).split())
        tags = set(normalizar(item["tags"] + " " + item["name"]).split())
        score = len(termos & titulo) * 2 + len(termos & tags)
        if score:
            opcoes.append((score, item))
    opcoes.sort(key=lambda pair: -pair[0])
    return [{"exemplo": x["title"], "arquivo": "projetos/" + x["file"]}
            for _, x in opcoes[:3]]


def tecnologia(texto):
    def tem(*palavras):
        return any(" "+p+" " in texto for p in palavras)
    pilha=[]
    if tem("android","compose","kotlin"):
        pilha.append("Kotlin e Jetpack Compose")
    if tem("ios","swiftui","iphone"):
        pilha.append("SwiftUI")
    if not pilha or tem("web","site","pagina"):
        pilha.append("React" if tem("react","reactjs") else "HTML semântico, CSS e JavaScript")
    if tem("3d","webgl","gltf","glb") and not tem("sem 3d","sem webgl","nao quero 3d"):
        pilha.append("Three.js e GLTFLoader para web ou renderizador da plataforma, sempre com alternativa estática")
    if tem("offline","sem internet","sem rede"):
        pilha.append("Recursos locais e armazenamento testado sem rede")
    return pilha


def aprendizados(texto):
    path = ROOT / "aprendizado.local.json"
    if not path.exists():
        return []
    dados = json.loads(path.read_text(encoding="utf8"))
    return [item for item in dados if normalizar(item["termo"]) in texto][-5:]



def movimento(original, texto, perfil, nativo):
    """Recomendações de arte. Restrições explícitas vêm antes do estilo."""
    def tem(*termos):
        return any(f" {termo} " in texto for termo in termos)

    def bloqueia(exp):
        return bool(re.search(r" (?:sem|evite|evitar|exceto|nao(?: quero| use| inclua| usar)?) "
                              r"(?:(?:a|o|os|as|qualquer|nenhum|nenhuma|usar|usar o) )?(?:" + exp + r") ", original))

    def simples(motivo):
        return dict(modo="essencial", motivo=motivo, recursos=[], referencia=None,
                    aceite="Concluir a tarefa por toque e teclado sem depender do movimento.")

    if bloqueia(r"animacoes|animacao|movimentos?|efeitos?|javascript|js") or tem("movimento reduzido", "estatico", "estatica"):
        return simples("Exibir o estado final com texto, foco e controles visíveis.")
    if nativo or tem("react native", "flutter"):
        return simples("Usar os controles e a preferência de movimento da plataforma.")
    if perfil in {"dados", "chat", "financas", "agenda", "escola", "listas"} or tem("checkout", "login", "formulario"):
        return simples("Manter leitura e entrada de dados estáveis. Reservar transições para feedback.")

    for code, words, benefit in [
        ("movel", ("marcenaria","moveis","movel","poltrona","carpintaria","mobiliario"), "Girar o produto e ver o efeito de cada acabamento."),
        ("casa", ("arquitetura","arquiteto","arquiteta","maquete","interiores"), "Ligar a volumetria à planta sem trocar de página."),
        ("ceu", ("observatorio","telescopio","eclipse"), "Revelar duas condições de luz na mesma paisagem."),
    ]:
        if not tem(*words):
            continue
        sky = code == "ceu"
        if not sky and (bloqueia("webgl|3d|bibliotecas?|dependencias?|three js|frameworks?") or tem("leve","html puro","css puro")):
            return simples("Usar vistas estáticas com legendas e controles nativos.")
        return dict(modo="adaptativo", motivo=benefit, recursos=["Canvas 2D" if sky else "Three.js"],
                    abrir="atlas/cena/materia/dist/Materia.html#" + code,
                    referencia="atlas/cena/materia/main.js",
                    aceite="Verificar arrasto, alternativa por botão, exportação e acesso sem WebGL.")

    if tem("espaco", "astronomia", "planetas", "planeta", "particulas", "estrelas", "cosmos"):
        model, benefit, bits = "Orbita", "Comparar mundos com o contexto do céu preservado.", ["Particles", "BlurText"]
    elif perfil == "portfolio" or tem("galeria", "gravura", "galeria 3d", "acervo", "obras"):
        model, benefit, bits = "Lume", "Passar de uma obra à próxima sem perder a posição no acervo.", ["BlurText", "Magnet"]
    elif perfil == "produto" or tem("musica", "instrumento", "sintetizador", "audio"):
        model, benefit, bits = "Pulso", "Demonstrar o produto com controles reais na primeira tela.", ["Magnet"]
    elif perfil in {"evento", "editorial"} or tem("scroll", "rolagem", "animacoes", "react bits", "gsap", "lenis"):
        model, benefit, bits = "Lume", "Introduzir a seção e manter a leitura livre.", ["BlurText"]
    else:
        return simples("Nenhum ganho claro de navegação ou compreensão com efeitos adicionais.")

    lite = bloqueia("bibliotecas?|dependencias?|frameworks?") or tem("html puro", "css puro", "leve", "economia de dados")
    effects = []
    if not lite:
        if not bloqueia("gsap|scrolltrigger|rolagem|scroll"):
            effects.append("GSAP + ScrollTrigger")
            if not bloqueia("lenis|rolagem suave|smooth scroll") and not tem("celular", "touch", "mobile"):
                effects.append("Lenis")
        if not bloqueia("react|react bits|reactbits") and not tem("vue", "angular", "svelte"):
            for name in bits:
                if name == "Particles" and bloqueia("webgl|particulas|3d"):
                    continue
                if name == "Magnet" and tem("celular", "touch", "mobile"):
                    continue
                if not bloqueia(name.lower()):
                    effects.append("React Bits / " + name)
    return dict(modo="adaptativo" if effects else "leve", motivo=benefit, recursos=effects,
                abrir="atlas/cena/movimento/dist/Movimento.html#" + model.lower(),
                referencia="atlas/cena/movimento/" + model + ".jsx",
                integracao="Aplicar somente efeitos compatíveis. React Bits requer React. Priorizar a pilha existente.",
                aceite="Manter rolagem nativa no toque. Testar pausa, movimento reduzido, teclado e falta de GPU.")


def sugestoes(texto, app):
    """Indica analogias e decisões de projeto sem confundir ferramentas com produtos finais."""
    if __package__:
        from .edicao.conectar import routes
    else:
        from edicao.conectar import routes
    result=[]
    for route in routes():
        if not any(normalizar(t) in texto for t in route["terms"]):
            continue
        folder = "apps" if app else "sites"
        numbers = [route["app"]] if app else route["sites"]
        result.append(dict(adaptar=route["guide"],
            exemplos=[f"atlas/dist/{folder}/{n:03}.html" for n in numbers],
            prompts=[f"atlas/dist/prompts/{'apps/' if app else ''}{n:03}.md" for n in numbers]))
    return result[:3]


def planejar(pedido):
    original = texto = normalizar(pedido)
    def contem(termo):
        return bool(termo) and (" " + termo + " ") in texto

    texto = re.sub(r" (?:sem|exceto|nao quero|nao inclua) (?:um |uma |o |a )?([a-z0-9]+) ", " ", texto)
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
    if any(map(contem, ["dark", "escuro", "escura"])) and " sem modo escuro " not in original:
        estilo = "Noite"
    fundo, tinta, acao, direcao = ESTILOS[estilo]
    return {
        "perfil": foco["id"],
        "analogias": sugestoes(texto, app and not web),
        "movimento": movimento(original, texto, foco["id"], app and not web),
        "referencias_locais": referencias(texto),
        "tecnologias_sugeridas": tecnologia(texto + (" offline " if " sem internet " in original or " sem rede " in original else "")),
        "regras_confirmadas": aprendizados(texto),
        "revisar_restricoes": any(k in original for k in (" sem ", " nao ", " exceto ")),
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
