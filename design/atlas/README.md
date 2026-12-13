# Atlas · Codex-draw 0.7

Coleção local para trabalhar com interfaces em português. O arquivo Atlas.html reúne os exemplos. Abra no navegador, escolha uma área, pesquise e use Baixar. O ZIP contém também os arquivos separados, o índice e, quando construída, a cena Maré de luz. O navegador pode impedir gravação persistente em arquivo local. A prévia é isolada e temporária. Exporte os registros antes de sair.

## Inventário sem dupla contagem

| Família | Quantidade | O que contém |
|---|---:|---|
| Sites locais | 102 | Uma ferramenta da coleção 04 por site, orientação própria, histórico local, edição de notas, pesquisa, remoção reversível e JSON. |
| Apps web | 52 | Duas ferramentas relacionadas por aplicativo, alternância de áreas, histórico compartilhado no app e roteiro. Exemplos reaparecem em contextos diferentes. |
| Módulos de ferramenta | 102 | Web Components, com as mesmas ferramentas isoladas em iframe. Importe o .js como módulo servido por HTTP e use a tag cd-tool-001 até cd-tool-102. |
| Controles | 51 | Fragmentos funcionais em HTML com JavaScript local, um por comportamento. |
| Interações | 12 | Elementos personalizados cd-action-001 a cd-action-012, com demonstrações e evento cd-change. |
| Ícones | 102 | Símbolos SVG originais com desenho e movimento. A cor herda currentColor quando inseridos inline. |
| Componentes 3D | 52 | Cenas WebGL individuais e respectivos fragment shaders GLSL, distância assinada por forma e cinco materiais compartilhados. |
| Animações | 102 | Trajetórias CSS também aplicadas aos ícones. Use a classe cd001 até cd102. A preferência por movimento reduzido preserva o estado final. |
| Sistemas de interface | 52 | Kits derivados dos temas dos projetos, com tokens JSON, CSS, componentes, estados, regras de uso e exemplo interativo. Partilham uma fundação. |

Os 319 itens de componentes incluem 102 ferramentas, 51 controles, 12 interações, 102 ícones e 52 cenas. Cada par HTML/GLSL conta uma única vez. Não some todas as linhas como projetos inéditos. Os sites são utilitários de página única com uma mesma infraestrutura, e os apps são composições front-end. Não há serviços de produção, contas, dados oficiais, pagamentos ou APKs. O histórico grava campos e resultados textuais, não o estado interno de um jogo ou desenho.

A edição 07 reúne 102 gravuras em dez composições de abertura e quatro composições para apps. O arquivo Edicao.md do pacote descreve a adaptação de prompts, a comparação pública e o uso dos componentes. As três cenas de Matéria integram um só arquivo. Foram mantidas fora da conta de 52 shaders.

## Usar no projeto

- Abra o índice e identifique o comportamento, depois adapte o código à tarefa real. Evite inserir uma página inteira só para usar um botão.
- Para SVG, use texto alternativo quando houver significado e oculte ícones decorativos dos leitores de tela.
- Para WebGL, o fragment shader espera res, angle e time. Veja o HTML correspondente para a posição do vértice e o ciclo de desenho. Em aparelho de baixo consumo, prefira rotação manual.
- Nos kits de interface, use o CSS como ponto de partida. O guia mostra foco, inválido, desativado, seleção, retorno visual e pontos de quebra. Confira a marca e o contraste final com a tipografia do seu projeto.
- Para Android, copie nativo/Atlas.kt em módulo com Jetpack Compose e Material 3, adaptando o pacote. Para iOS 16 ou posterior, inclua nativo/Atlas.swift no alvo SwiftUI. Cada arquivo traz painel vazio, opção alternável, compositor e composição adaptável. O envio é delegado ao aplicativo para preservar o rascunho em falha. Esses fontes precisam de compilação nas plataformas correspondentes.

## Construir a partir do repositório

A partir de design/atlas use Python 3.11+ e Node 20+. Os scripts leem os projetos e o renderizador da coleção anterior, sem alterá-los.

    cd cena
    npm ci
    npm run build
    node notices.cjs
    npm run movimento
    node materia/build.cjs
    cd ..
    python gerar.py

Sem as dependências de cena, gerar.py monta a biblioteca principal sem Maré de luz. O arquivo gerado abre offline. Na cena adicional, use um modelo próprio GLB ou glTF de até 12 MB com recursos incorporados. Evite arquivos externos não confiáveis. A cena usa Three.js, React Three Fiber, Motion, Lenis, GSAP, ScrollTrigger e GLTFLoader. Há uma malha paramétrica, iluminação, partículas em queda, rotação, câmera orbital e transição ligada à rolagem. Consulte LICENCAS.txt e a [licença do GSAP](https://gsap.com/standard-license/) antes de redistribuir. O efeito de partículas é cinemático, sem simulação de colisão.

## Verificação e revisão

    python -m pip install playwright
    python -m playwright install chromium
    python verificar.py
    python verificar_modulos.py
    python verificar_controles.py
    python revisar.py dist/sites/001.html --pasta ../../qa/revisao-001

Aponte CHROMIUM para outro executável se necessário. Para a análise sintática opcional instale tree-sitter, tree-sitter-kotlin e tree-sitter-swift, depois execute verificar_nativo.py. A análise não compila os componentes.

O teste de fluxo reproduz uma interação principal em cada área a 320 px. Salva uma nota, recarrega a página, localiza, remove e recupera o registro. Verifica a largura do histórico a 1280 px. Para WebGL o teste renderiza todas as geometrias com o mesmo material e procura imagens iguais ou vazias. verificar_controles.py cobre uma ação por controle no Chromium. Não representa todos os caminhos de teclado, leitor de tela e falha.

revisar.py aceita HTML local confiável e grava capturas em quatro larguras, métricas locais de carregamento, alertas de hierarquia, recortes e alvos pequenos. Propõe CSS, renderiza de novo e retém mudanças que reduzem a pontuação de falhas sem regressão medida nas demais larguras. Inspecione as capturas antes de integrar proposta.css. O algoritmo examina o documento principal, não o conteúdo de iframes. Para auditar a ferramenta interna abra o HTML original em design/projetos. As métricas locais não representam velocidade em rede móvel.

## Aprender com as correções

O planejador sugere tecnologias e referências por termos. O registro de preferências é opcional e local. Na pasta design, execute:

    python preferencias.py --registrar cinema "Manter o total perto dos assentos" "Confirmado a 390 px"
    python planejar.py "site de cinema"
    python preferencias.py
    python preferencias.py --remover 1

Registre apenas decisões verificadas e autorizadas. Evite dados pessoais. As regras ficam em aprendizado.local.json, ignorado pelo Git e pelo instalador. O procedimento não altera pesos de modelo. O catálogo não depende de MCP.
