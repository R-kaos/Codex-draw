# Estúdio offline

Abra index.html com os cinco scripts vizinhos ou use o arquivo portátil Codex-draw.html. O botão de salvar exporta o item visível. Nos sites e apps há também um botão para a versão com navegação. Abra o HTML baixado no navegador. A prévia usa um quadro isolado sem persistência. Em arquivos locais, a persistência depende do navegador. Não use para registros sensíveis.

## Escolha uma base

| Pedido curto | Comece em | Decisão que ainda precisa de contexto |
|---|---|---|
| Quero um portfólio | Mostra | Substituir desenhos pela obra autorizada, conferir recorte e legenda |
| Preciso agendar clientes | Agenda | Disponibilidade e confirmação precisam de backend antes do uso real |
| Quero vender guias | Loja de guias | Integrar catálogo, estoque e pagamento apenas quando autorizado |
| Faz um blog | Revista | Escrever ou importar conteúdo e verificar autoria |
| Quero calcular orçamento | Proposta | Validar preços e unidades com o responsável |
| Quero ensinar uma tarefa | Oficina | Substituir as etapas e definir critério de conclusão |
| Organiza meus estudos | Tarefas, Caderno e Planejador | Definir duração, recuperação de dados e sincronização |
| Quero um objeto girando | 3D | Selecionar geometria, cor, gesto alternativo e vista sem movimento |

## Reutilização por código

Carregue catalog.js, templates.js, parts.js e fx.js nessa ordem em scripts clássicos. gallery.js controla o catálogo e depende do DOM de index.html. Os índices começam em zero. Use somente dados confiáveis nas funções que geram HTML.

- template(7, 5) devolve a oficina de eletrotécnica. project(7, 6) reúne as três telas de estudo desse tema. Dados locais são separados por tema e fluxo. Exemplos da mesma origem com a mesma chave compartilham estado.
- part(8, 1, 'Etapas', 'Revise o circuito no simulador.') gera um diálogo com botão. Insira o fragmento no documento de origem. Se usar innerHTML, scripts internos não serão executados. Controles de apresentação como botões de ícone exigem ligação à ação do produto.
- chart(2, 0, [30,42,51,40,73,50,65,80]) gera uma linha SVG. Use oito amostras de 0 a 100 e edite o título e a legenda para representar dados reais. Os dados de exemplo são sintéticos.
- tokens(3, 1) fornece cores, escala, fonte, espaçamento, raio e duração. Use a cor de fundo para o texto sobre a ação. Não deduza cores de alerta ou sucesso sem verificar contraste. As combinações são conjuntos de tokens, e não sistemas completos com governança.
- motion('Subir', 0) fornece CSS. Aplique a classe indicada na regra de movimento reduzido. Mantenha o estado base visível e acessível. Para uma saída, retire o elemento do foco após a transição.
- render(canvas, shader('Anel','Cobre')) devolve turn(), toggle() e dispose(), ou null sem WebGL. Chame dispose() ao remover o canvas. A exportação GLSL requer uniforms res, angle e time. Para uso móvel, comece com o modo manual. Ofereça uma imagem estática com descrição quando a GPU estiver indisponível.

## Como contar

O catálogo combina dados e implementações. Cada item pode ser exportado separadamente. Para aumentar a diversidade estrutural adicione fluxos ou famílias novas com testes, em vez de renomear uma variação. Em partes e gráficos, dez variantes podem compartilhar implementação e diferir apenas nos dados, textos ou opções. Não converta contagens de variantes em alegações de componentes únicos.
