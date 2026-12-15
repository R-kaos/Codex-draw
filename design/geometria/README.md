# RKAOS Geometria óptica 1.0

Módulo independente, opt-in, sem dependências ou alteração automática de projetos. A geometria não define cores, tipografia, marca, sombra, movimento ou composição. Preserve a identidade e os contratos existentes.

## Fonte e interpretação

Vídeo de referência fornecido pelo idealizador em 14/12/2026 (1000057420.mp4; não redistribuído). O vídeo compara padding vertical de 8 e horizontal de 16, mostra o ícone concentrado na ponta arredondada, o corte de área do quadrante, compensação aproximada de 4,3 px, o erro de usar raio 999 em cálculo e a regra raio = altura / 2. Mostra também a adaptação por primeira/última peça e comparação de tela antes/depois. As regras abaixo formalizam esses exemplos; a escala de espaçamento, limites, acessibilidade e API são decisões de engenharia desta biblioteca, não afirmações do vídeo.

## Regras e matemática

- Raio de cápsula: r = min(largura, altura) / 2. Em cápsula horizontal comum, r = altura / 2. CSS pode normalizar 999px visualmente, mas não use 999 em fórmulas de área.
- Ícone na ponta: quando o centro de sua caixa coincide com o da semicircunferência, padding = r − i/2. Ex.: altura 40, ícone 24 → r=20, padding=8. O outro eixo permanece centrado; verifique o desenho do SVG (viewBox, traço e massa) separadamente.
- Corte de um quadrante: A = r² − πr²/4. Dividindo pela altura r do quadrante, a faixa retangular de área equivalente tem largura Δ = r(1−π/4). Para r=20, Δ=4,292 px; padding textual inicial de 16 torna-se 20,292. Não confundir área (px²) com distância (px). A média de área é uma hipótese visual, não uma garantia perceptual. Teste com a fonte e texto reais; permita correção manual por componente.
- Primeiro/último elemento: ícone usa regra de concentricidade se a forma e dimensões permitirem; texto usa base + Δ; somente texto tem lados iguais; ícone único fica centralizado em alvo simétrico. Use propriedades lógicas start/end, inclusive RTL.
- Raios aninhados: r_interno = max(0, r_externo − distância entre contornos). Se houver borda, inclua sua largura na distância efetiva. Regra para curvas circulares e afastamento uniforme; não supõe identidade exata em superelipses ou geometrias assimétricas.
- Texto longo, zoom, áreas seguras e tamanhos variáveis: prefira layout fluido, quebras e forma arredondada comum; não force concentricidade se a altura real diferir. Não reduza a área de toque, nem corte o rótulo. Use modo wrap. O CSS usa altura mínima nominal para a cápsula; se a altura real crescer, revise ou escolha wrap. O motor JS recebe dimensões reais para diagnóstico, não se conecta automaticamente ao DOM.
- Base proposta: 4/8/12/16/24/32/48/64; mantenha tokens já aprovados quando existirem. Alvos web mínimos de 44 CSS px como padrão da biblioteca; use 48 dp no Android. Não misture unidades nem imponha esses números a uma marca por padrão. Cada projeto pode sobrescrever tokens.
- Não use compensações para mascarar contraste, foco, alinhamento de baseline, problemas de legibilidade ou ícones mal desenhados. Não automatize mudanças em todo o CSS. Preserve conteúdo, fluxos e feedback.

## Uso

Abra laboratório.html localmente no navegador com geometria.js e geometria.css ao lado. O laboratório compara ícone à esquerda/direita, texto, ícone único, conteúdo longo, alturas, tema e RTL. Não é uma tela de nenhum projeto existente.

Importe somente geometria.css em uma interface que deseje adotar o método; adicione og-scope a um contêiner escolhido, og-control ao controle e indique as extremidades. Mantenha o estilo próprio do produto, o nome acessível, tipo de botão e eventos.

```html
<div class="og-scope">
  <button type="button" class="og-control minha-marca" data-og-shape="pill"
      data-og-start="icon" data-og-end="text">
    <svg class="og-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l4 4L19 6"/></svg>
    <span class="og-label">Aprovar</span>
  </button>
</div>
```

Para texto longo, data-og-fit="wrap". Para ícone sem texto, og-icon-only, extremidades none e aria-label. Para reversão, retire classes/data-attributes e a folha importada. Para ajustar a quantidade de compensação, sobrescreva --og-cut-factor localmente. Para controles com borda real, declare --og-border com a espessura da borda de cada lado (uniforme); o CSS subtrai esse valor do padding do ícone de ponta. O motor numérico usa distância à borda externa, portanto subtraia a borda ao converter para padding CSS. O módulo não sobrescreve a tipografia do controle. Se houver conflito com o CSS da aplicação, faça adaptação explícita; nenhuma alteração é automática. Use og-nest e og-inner em um par de caixas com --og-outer e --og-inset; se houver borda externa real, declare --og-nest-border com sua espessura uniforme; o CSS subtrai a borda e o padding do raio interno. Em geometrias assimétricas, meça a distância real e trate manualmente.

API numérica (CommonJS ou window.RkaosGeometry): radius({width,height,shape,radius}), cornerCut(r), textCorrection(r), nestedRadius(outer,inset), geometry(options), audit({outer,inner,inset,tolerance}). geometry retorna raio, área, compensação, paddings, indicador de concentricidade e espaço útil. Não altera DOM. Dimensões finitas, positivas para largura/altura; erros de entrada lançam RangeError. fitsIcon é uma verificação mínima de espaço para um ícone, não certifica a largura total do texto.

## Tradução nativa (especificação, não código compilado)

Em Compose, tokens em dp e texto em sp, Modifier.sizeIn(minWidth=48.dp,minHeight=48.dp), RoundedCornerShape e PaddingValues(start=...,end=...). Em SwiftUI, valores em pt, alvo de 44 pt, Capsule/RoundedRectangle e padding nas bordas semânticas. Calcule os valores com a mesma fórmula em números da unidade da plataforma. Use o layout medido e Dynamic Type/fontScale para decidir se a variante de quebra é necessária. Não instale ou altere qualquer APK apenas por usar esta referência.

## Critérios de adoção

1. Capture antes e depois na mesma resolução e estado; confira 320, 390, 768, 1440 CSS px e zoom/fonte a 200%.
2. Teste texto curto/longo, ícones com massas distintas, RTL, tema, foco, contraste e alvos. Concentricidade só é exigida em variantes que declaram essa relação e mantêm a altura efetiva.
3. Para contornos uniformes, use audit com tolerância inicial de 0,5 unidade; compare medidas reais de borda. Não some desvios de geometria em um escore de estética.
4. Registre por componente o valor medido, ajuste, evidência e exceções. Não altere outros projetos sem autorização.

## Testes

Na raiz: node design/geometria/testar.cjs (sem dependências). Com Playwright e Chromium já instalados: python design/geometria/testar_visual.py. Variável CHROMIUM opcional. O laboratório é estático, offline e não envia dados. Nenhuma nova dependência, build nativa ou implantação.
