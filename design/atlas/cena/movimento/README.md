# Movimento · direção de arte e interação

O arquivo Movimento.html abre direto na Lume. Use **Projetos** para alternar entre três estudos completos de interação em uma aplicação. Os fragmentos `#lume`, `#pulso` e `#orbita` permitem abrir cada estudo no navegador. O arquivo funciona sem internet depois da montagem. A ação de salvar PNG depende da permissão de download do navegador.

| Estudo | Decisão visual | Fluxo a validar | Código |
| --- | --- | --- | --- |
| Lume | Uma gravura em tela cheia situa o olhar antes do índice em perspectiva. Fraunces contrasta com DM Sans nos controles. | Mude a obra por gesto ou setas, abra a ficha, baixe a versão retrato e retorne ao índice. | [Lume.jsx](Lume.jsx) |
| Pulso | O visor mostra o timbre e a nota do instrumento. A grade de teclas tem relevo, rótulos e atalhos. | Toque as teclas, grave até oito notas e ouça o trecho. Mude o timbre ou o andamento. | [Pulso.jsx](Pulso.jsx) |
| Órbita | O disco iluminado ocupa o campo visual e a cor de cada superfície volta no comparador. | Compare dias, raios e luas. Escolha uma linha para rever o mundo. | [Orbita.jsx](Orbita.jsx) |

Pulso sintetiza áudio local com Web Audio após uma ação. Gravar registra a sequência de notas durante a sessão da página, sem usar microfone. Sair do estudo encerra o áudio e descarta a sequência. Órbita usa mundos fictícios e uma textura calculada em Canvas 2D. As estrelas decorativas dependem de WebGL 2. A perspectiva do acervo usa transformações CSS 3D. Para malhas e câmera orbital consulte [Maré de luz](../src/main.jsx).

## Montagem

Na pasta design/atlas/cena, com Node 20+, npm e Python 3.11+, execute

    npm ci
    npm run movimento

A primeira execução precisa de rede. Abra movimento/dist/Movimento.html. Para incluir a aplicação na aba Estudos e no pacote do Atlas, execute na mesma pasta

    python ../gerar.py

O Atlas básico também funciona sem a etapa de montagem do Movimento. Os 102 utilitários e 52 combinações originais continuam com suas próprias dependências. Os três estudos aqui ficam separados da contagem.

## Uso em outra interface

1. Consulte o planejador com um pedido curto, por exemplo `python design/planejar.py "portfólio de gravuras"` na raiz. As indicações são heurísticas. Os caminhos retornados partem da pasta design. A montagem local é necessária para abrir o HTML.
2. Em React no navegador, isole o conteúdo em uma raiz com ref e use [useMotion e useScroll](../src/motion.js). Passe uma função de cena estável, declarada fora da renderização. Consulte [shared.jsx](shared.jsx) para o título, ação e setas. Mantenha uma instância de rolagem por documento. Remova o menu do laboratório ao adaptar.
3. O campo active acompanha a preferência de movimento, a pausa, a economia de dados e memória informada de até 2 GB. O campo enhanced exige também ponteiro fino com hover. Somente nessa situação o site usa Lenis, atração do ponteiro e distorção da gravura. A rolagem de toque permanece nativa. GSAP sincroniza a cena com ScrollTrigger. A desmontagem reverte animações e retira o callback do relógio.
4. Preserve a informação principal quando a GPU estiver indisponível. Mantenha ações visíveis sem hover, nomes acessíveis e controles alternativos a arrastar. Em tarefas de alta frequência, como digitação ou filtros, teste primeiro o estado estático.
5. Para desenho procedural, mantenha as superfícies de leitura de pixels e reflexão no mesmo modo de Canvas. A passagem repetida entre superfícies aceleradas e de leitura prejudicou a primeira exibição no teste da paisagem. A implementação está em [arte.js](arte.js).

## Verificação

Com Playwright para Python e Chromium instalados, após gerar o Atlas, execute na pasta design/atlas/cena

    npm run test:movimento
    python movimento/testar_atlas.py

A variável CHROMIUM aceita outro executável. O primeiro teste usa larguras 320, 390, 768 e 1440, toque ou teclado, PNG, edição da sequência, comparador, pausa e preferência de movimento. As capturas ficam em qa/movimento. O segundo verifica a falta de WebGL, links, magnetismo, rolagem, baixa memória simulada, prévia e download no Atlas. Confira separadamente a resposta em aparelho real e com leitor de tela.

## Dependências e autoria

Os desenhos são gerados localmente. [React Bits](https://github.com/DavidHDev/react-bits/tree/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3) fornece BlurText, Magnet e Particles. O instalador baixa os arquivos originais com revisão fixada e verifica SHA-256. A pasta bits fica fora do Git e do instalador geral. Use os efeitos dentro da experiência conforme a [licença da revisão](https://github.com/DavidHDev/react-bits/blob/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/LICENSE.md). Não redistribua os componentes isolados ou em bibliotecas.

A aplicação inclui os avisos de licença no menu Projetos. Confira as condições de [GSAP](https://gsap.com/standard-license/) e [Lenis](https://github.com/darkroomengineering/lenis) antes de redistribuir. DM Sans e Fraunces usam os arquivos latinos fornecidos pelo Fontsource.
