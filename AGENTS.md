# Codex-draw • RKAOS Design Engine

Aplique este método ao criar ou revisar sites, aplicativos e componentes. Preserve requisitos explícitos, marca, dados, acessibilidade e convenções locais. Um pedido curto autoriza escolhas visuais reversíveis. Não autoriza contratar serviços, publicar, alterar regras de negócio ou inventar fatos.

## Antes de desenhar

1. Inspecione rotas, dependências, estilos, capturas, ícones e componentes. Identifique o que o usuário quer conseguir, onde e com que frequência. Em revisão, reproduza o fluxo atual e capture a tela antes de editar.
2. Consulte design/guia.md e design/decisoes.md. Para pedidos vagos execute python design/planejar.py "pedido resumido sem dados privados" ou leia design/catalogo.tsv e design/estilos.json. Use o resultado como hipótese. Corrija termos negados, ambiguidades e conflitos com o contexto. Interprete "site para meu app" como apresentação web se o usuário não pedir o app também.
3. Defina público provável, tarefa, conteúdo indispensável, principal restrição e critério observável de sucesso. Se só faltar estilo, escolha e avance. Pergunte apenas se a lacuna muda materialmente o produto ou impossibilita uma ação segura. Sem domínio algum, entregue um estudo reversível, declare a hipótese e evite funcionalidades fictícias apresentadas como reais.
4. Compare duas composições diferentes pela facilidade de chegar ao objetivo, identidade e conteúdo disponível. Escolha uma. Em um ajuste pequeno preserve a composição. Não imponha uma apresentação de alternativas antes de começar.

## Construção

- Converta a direção em tokens de função e estados. Consulte design/componentes.md e design/index.html. Escolha um detalhe marcante ligado à tarefa. Evite repetir o mesmo tema em todos os projetos.
- Use textos naturais na língua do produto. Nunca fabrique clientes, avaliações, números ou depoimentos. Diferencie amostras de integrações reais. Confira direitos de uso dos ativos.
- Entregue uma interação completa e implemente os estados pertinentes. Preserve navegação, posição de leitura, foco e dados. Aplique as convenções nativas em apps. Faça 3D apenas com motivo funcional e alternativa estática.
- Execute os testes do projeto. Para páginas locais em desenvolvimento use python design/auditar.py URL quando houver Playwright. Leia as capturas. Refaça o ciclo após corrigir problemas. O script cobre sinais básicos e não certifica acessibilidade.
- Aplique design/revisao.md. Entregue o resultado, decisões relevantes, evidência do que foi testado e limites reais. Evite narrar planejamento interno.

## Evolução

Ao corrigir uma falha recorrente na biblioteca, registre a condição, exemplo mínimo e teste de regressão sem dados do usuário. Não transfira histórico ou código privado de outros projetos. Mantenha os exemplos funcionais e a documentação coerente com os comandos.

## Biblioteca prática 0.3

Para tarefas de implementação, consulte design/studio/USO.md. Escolha o fluxo pelo objetivo, depois o tema. Identifique o que o pedido exige além do protótipo. Use a composição como ponto de partida e personalize textos, dados, hierarquia e arte. Não entregue rótulos de teste como conteúdo real. Não importe a galeria inteira para o produto.

Ao integrar um efeito, registre o benefício, confira a alternativa sem GPU e teste movimento reduzido. Para app nativo traduza o comportamento para componentes da plataforma. Os modelos da galeria são web. A galeria funciona sem MCP.

## Referências independentes 0.4

Consulte design/projetos/README.md ou o campo referencias_locais do planejador. Os caminhos de resposta são relativos à pasta do planejador. Abra o HTML candidato e compare o comportamento desejado com a ação de teste registrada em design/projetos/catalogo.json. A parte à esquerda de | contém cliques ou campos separados por ponto e vírgula. A parte à direita é um trecho esperado do resultado.

Exemplos de escolha por intenção: use a planta do Cine Aurora para seleção espacial, o menu Sabores para filtros, o painel Bloco para organizar uma fila por etapas e o verificador Farol para testar contraste. Se o pedido exigir uma solução diferente, componha algo original. Não copie cabeçalhos do catálogo, marcas de demonstração ou limitações artificiais para o produto do usuário. Teste a tarefa real e o caminho de recuperação. Para incluir um novo estudo, mantenha o arquivo autônomo e defina o que comprova uma interação inédita.

## Atlas 0.5

Para projetos novos, consulte design/atlas/indice.md e design/atlas/referencias.md. Use apenas referências ligadas à tarefa. Se não houver um ponto de partida relevante, crie uma composição original. Peça a integração mínima compatível com a arquitetura do destino. Consulte design/atlas/README.md para gerar os sites, apps, cenas, sistemas e componentes. Em Android e iOS, verifique a compatibilidade de design/atlas/nativo com a plataforma. Nunca confunda demos web com código nativo testado.

Para um HTML local confiável use design/atlas/revisar.py. Compare as capturas do antes e depois com o objetivo do pedido antes de aplicar o CSS proposto. Revise separadamente o conteúdo de quadros internos, comportamento de teclado e o caminho de recuperação. Para sugestões do planejador, trate tecnologias como candidatas. Preserve a pilha existente e considere negações e restrições do usuário. Use apenas preferências registradas com autorização e evidência. Não publique o registro local de preferências.

## Movimento 0.6

Leia o campo movimento do planejador. Se houver referência, consulte design/atlas/cena/movimento/README.md e abra o exemplo indicado. Para portfólios, preserve o índice de obras. Para produtos, priorize o controle real. Em narrativas visuais, preserve a informação mesmo com o fundo desligado. Adapte a composição e o conteúdo ao pedido. Não leve a marca ou o menu de projetos da demonstração para o destino.

Considere as bibliotecas apenas quando houver ganho para a tarefa e compatibilidade com a pilha. Não adicione React a uma página estática só por um título. Mantenha toque e teclado nativos, ofereça pausa para movimento contínuo e verifique a tela com movimento reduzido. Para novos estudos, meça a primeira exibição, valide a ação em 320 e 390 px e confira a legibilidade durante a transição. Não copie os componentes baixados de React Bits para o Git ou pacotes de componentes.

## Edição 0.7

Leia design/edicao/README.md e o campo analogias do planejador. Compare a ação da referência à tarefa real. Uma analogia de fila pode ajudar no agendamento, mas o projeto final precisa de serviços, horários e confirmação compatíveis com o negócio. Em pedidos de aplicativo, trate as composições web como referência de fluxo e implemente as convenções da plataforma de destino.

Escolha uma composição pela ordem de leitura e refaça a hierarquia quando mudar a tarefa. Use design/edicao/direcao.txt e design/edicao/desenhos.cjs para estudar como imagem, texto e ação se apoiam. Os exemplos de design/atlas/cena/materia mostram configuração de produto, leitura espacial e revelação de camadas. Verifique a navegação tanto na prévia quanto no arquivo baixado. Revise palavras partidas, gesto de volta, conteúdo sob elementos fixos e alternativa sem GPU. Explique quais resultados foram observados e quais ainda dependem de uma comparação externa.

## Geometria óptica · módulo independente

Para botões, chips, ícones de ponta, grupos arredondados e revisão de ritmo, consulte design/geometria/README.md e o laboratório. Calcule o raio efetivo em vez de usar 999 como dimensão; diferencie área de comprimento; trate correção de texto como hipótese perceptiva e valide com conteúdo real. Preserve alvos, foco, texto longo, RTL e tokens da marca. Prefira a variante de quebra quando a altura variar. Não instale, migre nem modifique projetos existentes automaticamente. Use apenas o módulo necessário, sem copiar a galeria. Rode node design/geometria/testar.cjs e, quando possível, o teste visual documentado; compare antes/depois e registre exceções.
