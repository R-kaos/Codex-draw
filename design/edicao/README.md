# Edição 07 · da intenção à tela

No celular abra Atlas.html no navegador e toque em **Começar com um pedido**. Escreva “site de marcenaria” ou “quero um app escolar”. A busca local identifica termos em 24 grupos de atividades. Escolha uma referência, toque em **Adaptar prompt**, informe a marca e escolha o trecho que interessa. O texto pode ser copiado ou baixado. O campo de pesquisa da seção filtra o catálogo pelo título, número ou termos do exemplo.

O pedido não sai do dispositivo durante a busca. Não inclua segredos ao compartilhar o texto. O sistema faz correspondência de palavras e sugere analogias. Uma barbearia pode aproveitar o fluxo de fila de atendimento, por exemplo. A marca, o serviço, o conteúdo e a integração da agenda ainda precisam ser implementados. Confira negações e termos ambíguos antes de escolher.

## O que reaproveitar

- **102 sites** usam gravuras vetoriais e textos próprios em dez composições de abertura. A ação principal leva à ferramenta correspondente. A edição preserva a chave dos registros locais da versão anterior. O navegador pode isolar arquivos baixados em origens diferentes. Exporte os registros para preservá-los.
- **52 apps web** usam quatro composições, cada uma com duas ferramentas e histórico local. Revista dá espaço à imagem. Bancada separa controles e notas. Agenda aproxima a ação do estado atual. Índice coloca as seções numa coluna em telas largas. Os apps compartilham a base de ferramentas com os sites.
- **157 prompts** cobrem 102 sites, 52 apps e três cenas. Cada um inclui direção de arte, uso, revisão e limites. Em Matéria, escolha o estudo no seletor da galeria para atualizar o prompt. A navegação interna só muda a prévia.
- **12 interações** têm um arquivo JS independente e um exemplo HTML cada. Use a peça de confirmação para oferecer cancelamento, o divisor para comparar imagens e a régua para medidas. Os exemplos demonstram comportamento. Troque as gravuras e os dados para o destino. O evento cd-change comunica o valor em detail. As variáveis CSS --cd-paper e --cd-ink controlam a superfície e o texto.

Exemplo após extrair o pacote, em página servida por HTTP

```html
<script type="module" src="./componentes/interacoes/002.js"></script>
<cd-action-002></cd-action-002>
<output id="nivel"></output>
<script>
  const dial = document.querySelector('cd-action-002')
  dial.addEventListener('cd-change', event => {
    document.querySelector('#nivel').textContent = event.detail
  })
</script>
```

## Comparação com três páginas do Profitize Build

O recorte usa as descrições e prévias públicas consultadas em 13 de dezembro de 2026. As implementações são autorais. Não foram usados códigos ou pacotes privados do serviço. Comparativo.html, quando gerado, reúne capturas do Codex-draw em 390 e 1440 px e links para as três páginas externas.

| Página pública | Implementação própria | Evidência e diferença |
|---|---|---|
| [Dowel](https://profitize.com.br/build/landing-pages/dowel) | Ninho, no menu Móvel | A poltrona gira por arrasto ou botões. O teste percorre 36 escolhas de madeira, tecido e largura e verifica o texto da ficha. A rolagem gira e redimensiona a peça na mesma vista. O percurso de animação é próprio. |
| [Nook](https://profitize.com.br/build/landing-pages/nook) | Pátio 08, no menu Casa | Uma maquete ortográfica passa da fachada à planta por rolagem ou controle. O botão Croqui usa as arestas da malha. A escolha manual prevalece. A luz é ilustrativa e o desenho surge por comando. |
| [Luneta](https://profitize.com.br/build/landing-pages/luneta) | Umbra, no menu Céu | A pintura por toque ou mouse permanece depois de soltar. O controle de luz desloca a sombra do eclipse e limpa a máscara. A paisagem abre à noite e a mudança fica dentro do campo circular. |

Sem WebGL, Ninho e Pátio exibem diagramas SVG e mantêm a ficha. Giro tridimensional e croqui geométrico exigem WebGL 2. Umbra usa Canvas 2D. Os arquivos gerados funcionam sem internet. Os links externos exigem rede.

**Alcance da comparação.** A demonstração cobre as três tarefas documentadas acima. O teste de gestos realiza uma mudança visual e verifica resultados de interface. Não mede preferência estética. A comparação integral exigiria os mesmos pedidos executados nos dois sistemas e amostras correspondentes, examinadas em ordem aleatória por avaliadores independentes. Seria preciso comparar legibilidade, composição, adequação ao negócio, facilidade de uso e desempenho nos mesmos aparelhos. Não há resultado pareado desse tipo nesta edição.

## Reprodução a partir do código-fonte

Depois da montagem completa descrita no README da raiz, com Python 3.11+, Node 20+ e Chromium, execute na raiz do repositório

    python -m pip install playwright pillow
    python -m playwright install chromium
    python testar_catalogo.py
    python design/edicao/tipografia.py
    python design/edicao/verificar.py
    python design/edicao/testar_atlas.py
    python design/atlas/verificar.py
    python design/atlas/verificar_controles.py
    python design/atlas/verificar_modulos.py
    python design/atlas/cena/movimento/testar_atlas.py
    python design/atlas/cena/materia/testar.py
    python design/atlas/cena/materia/gestos.py
    python design/edicao/comparar.py
    python design/atlas/gerar.py
    python design/edicao/pacote.py

A variável CHROMIUM pode apontar para um executável já instalado. O teste de tipografia observa títulos, marcas e botões de área nas 616 combinações de página e largura. O teste de capas verifica as 408 combinações dos sites e grava mosaicos para revisão visual. A simulação em Chromium com SwiftShader não caracteriza a velocidade do aparelho físico. Os testes não certificam acessibilidade.

Para alterar o catálogo, mantenha os números em direcao.txt, desenhos.cjs, roteiro.txt e catalogo.json alinhados. Em ramos.txt, cada linha reúne termos, dois sites, app, cena opcional e orientação de adaptação. O gerador inclui Comparativo.html quando o arquivo existe. Refaça as capturas após alterar uma cena.
