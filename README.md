# Codex-draw · RKAOS Design Engine 0.7.0

Um guia de projeto para agentes que recebem pedidos curtos em português. O agente usa o contexto do produto para escolher uma direção, implementar a interação principal e conferir o resultado. A biblioteca funciona localmente. O planejador usa regras de texto e não treina um modelo.

## Geometria óptica 1.0 · módulo independente

[Guia e fórmulas](design/geometria/README.md) · [Laboratório](design/geometria/laboratorio.html) · [CSS](design/geometria/geometria.css) · [Motor JS](design/geometria/geometria.js)

Use quando a composição exigir compensação óptica de texto/ícone, raios concêntricos ou revisão de espaçamentos. A adoção é opt-in e não modifica projetos existentes. Testes numéricos: `node design/geometria/testar.cjs`.

## Edição 07 · Atlas e Matéria

[Guia e comparação visual](design/edicao/README.md) · [Pedido curto](design/edicao/ramos.txt) · [Direção de arte](design/edicao/direcao.txt) · [Componentes interativos](design/edicao/pecas.js) · [Cenas](design/atlas/cena/materia/main.js)

Na galeria Atlas, toque em **Começar com um pedido**. Experimente “site de arquitetura”. Escolha o estudo Pátio 08 ou adapte uma das duas referências para a sua marca. O catálogo inclui 102 sites, 52 apps web, 52 kits de interface e 319 componentes contando ícones, ferramentas, controles, interações e cenas WebGL. São 157 prompts editáveis por marca e trecho. As coleções de versões sucessivas reaproveitam projetos. Não some os totais entre versões.

Para gerar os arquivos completos, com Python 3.11+ e Node 20+, execute na raiz

    cd design/atlas/cena
    npm ci
    npm run build
    node notices.cjs
    npm run movimento
    node materia/build.cjs
    python ../gerar.py

Abra design/atlas/dist/Atlas.html. O pacote design/atlas/Atlas.zip traz também os arquivos individuais. Para incluir o caderno visual, siga a seção de reprodução do guia. Sem as dependências de cena, o comando python design/atlas/gerar.py continua gerando a coleção principal com fontes locais do sistema. Os arquivos prontos funcionam offline e sem MCP.

## Movimento 06 · três estudos interativos

[Instruções, usos e testes](design/atlas/cena/movimento/README.md) · [Política de movimento](design/atlas/cena/src/motion.js) · [Planejador](design/planejar.py)

Na Lume, navegue pelas gravuras e baixe uma imagem. No Pulso, grave uma sequência de notas. Na Órbita, compare três mundos. O menu Projetos permite alternar entre as experiências. O planejador sugere recursos conforme o objetivo do pedido e mantém o movimento opcional em interfaces de uso frequente.

    cd design/atlas/cena
    npm ci
    npm run movimento
    python ../gerar.py

Abra movimento/dist/Movimento.html ou use Estudos na galeria Atlas gerada. O primeiro build obtém as dependências da web. A aplicação pronta abre offline e não exige MCP.

## Atlas 05 · galeria portátil

[Inventário e limites](design/atlas/README.md) · [Índice](design/atlas/indice.md) · [Referências](design/atlas/referencias.md) · [Cena 3D](design/atlas/cena/src/main.jsx)

A nova coleção estende os 102 estudos com roteiros, registros locais, 52 combinações de aplicativos web e kits de interface. Também inclui animações e componentes em formatos reutilizáveis. Os arquivos gerados ficam fora do Git. Para montar a galeria local sem dependências 3D adicionais, use Python 3.11+ e Node 20+ na raiz:

    python design/atlas/gerar.py

Abra design/atlas/dist/Atlas.html. A cena adicional Maré de luz tem etapas de build próprias no inventário. O código dos 102 projetos originais permanece disponível abaixo.

## Coleção 04 · 102 projetos independentes

[Ver a lista com links para os arquivos](design/projetos/README.md) · [Instruções para agentes](AGENTS.md)

Cada exemplo é um HTML autônomo com uma tarefa específica. Os 102 estudos usam uma base visual comum e lógica própria. São exemplos de front-end com dados de demonstração e estado temporário. Não incluem serviços remotos, instalações nativas ou garantias de desempenho em um aparelho específico.

O planejador reconhece termos de cada projeto. Experimente `python design/planejar.py "site de cinema com assentos"`. Abra o arquivo indicado em design/ antes de adaptar a implementação.

Execute `python montar_colecao.py` para gerar Codex-draw-102.html e Codex-draw-102.zip. O arquivo galeria.html é a fonte do empacotador. Para usar pelo celular abra o HTML gerado, escolha um projeto e toque em Baixar HTML. Sem necessidade de MCP.

Com Playwright e Chromium instalados, execute `python testar_colecao.py` para verificar a ação principal de cada estudo a 320 e 1280 px e `python testar_galeria.py` para conferir busca, navegação e exportação. A variável CHROMIUM aceita o caminho de outro binário. A pasta qa/ recebe as capturas.

## Galeria anterior para celular · 0.3

[Baixar o HTML portátil](https://raw.githubusercontent.com/R-kaos/Codex-draw/main/Codex-draw.html) • [Manual de reutilização](design/studio/USO.md)

Abra o arquivo no navegador. Selecione uma seção, procure pelo tema e experimente o resultado. Copie o código ou salve um arquivo independente. A galeria funciona offline sem MCP. Os exemplos são protótipos front-end locais, sem cobrança, login ou serviços externos.

| Seção | Quantidade exportável | Composição |
|---|---:|---|
| Sites | 102 | 6 fluxos × 17 temas |
| Apps web | 51 | 3 fluxos × 17 temas |
| Componentes | 320 | 16 famílias de controles e 16 de gráficos × 10 variantes |
| Shaders | 50 | 10 campos de distância × 5 materiais GLSL |
| Animações | 105 | 21 transformações × 5 sequências |
| Tokens | 51 | 17 paletas × 3 escalas |

Também é possível baixar as páginas agrupadas por tema em 17 sites de seis telas e 17 apps web de três telas. Esses agrupamentos reutilizam os mesmos fluxos. As quantidades indicam variações e não projetos independentes.

Para regenerar o pacote e verificar o resultado usando Python, Playwright e Chromium com WebGL:

    python empacotar.py
    python testar_studio.py
    python testar_projetos.py

Os testes usam renderização por software para os shaders. O desempenho em dispositivos reais precisa de medição própria.

## Experimente em um minuto

Com Python 3.11 ou superior, execute na raiz:

    python design/planejar.py "faz um app de estudos"

A sugestão começa pela atividade que ficou pendente. A tela mostra a fila do dia e permite desfazer uma conclusão. Para testar, interrompa uma etapa e confira se o progresso reaparece. Já “site para o meu app de estudos” abre uma proposta de demonstração do produto.

Para usar em um chat com acesso ao código, peça “Leia o AGENTS.md do R-kaos/Codex-draw e aplique o método ao meu projeto”. A leitura depende de acesso ao repositório. Publicar o guia por si só não muda outros chats.

## Instalar em um projeto

    python instalar.py /caminho/do/projeto

O comando acrescenta o método ao AGENTS.md e copia o material para rkaos-design/. Revise o diff e versione no destino. Se a pasta existir, o comando para. Para atualizar uma cópia antiga, compare as versões e substitua apenas o trecho da biblioteca e a pasta dedicada, preservando mudanças locais. O uso automático depende de o agente carregar as instruções do projeto.

## Biblioteca

- [Método para agentes](AGENTS.md) e [exemplos de decisões](design/decisoes.md)
- [18 perfis de projeto](design/catalogo.tsv) e [11 direções visuais](design/estilos.json)
- [Guia de web e Android](design/guia.md), [18 contratos de interação](design/componentes.md) e [revisão](design/revisao.md)
- Abra [programação musical e boletim](design/index.html) ou [estudo e conversa](design/fluxos.html) localmente em um navegador. São quatro demonstrações web com dados fictícios. O chat simula erro e reenvio sem chamar uma IA. Não há APK neste pacote.

## Testes

    python testar_catalogo.py
    python -m pip install playwright
    python -m playwright install chromium
    python testar.py
    python design/auditar.py http://localhost:3000

O último comando requer uma página local confiável já em execução. Para outro binário Chromium defina CHROMIUM. O auditor salva imagens em qa/ e sinaliza largura, erros JavaScript, ausência de título, idioma e alguns problemas de nomes acessíveis. Confira manualmente o fluxo, o contraste real e as tecnologias assistivas. Evite versionar capturas com dados privados.

## Limites

Os perfis não são templates completos. O planejador pode errar negações, sinônimos, pedidos mistos e textos em outros idiomas. Em caso de conflito, use o pedido e a identidade existente. O teste de cores avalia os pares do catálogo e não substitui a avaliação das telas renderizadas.
