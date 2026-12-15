# Critérios de entrega

Classifique cada item como demonstrado, pendente ou não aplicável e anexe evidência curta. Uma média não compensa um bloqueio.

1. **Tarefa** — Reproduza a ação principal, o retorno e uma tentativa após erro. Se houver ação sem efeito, dado perdido ou resultado falso, corrija antes de liberar.
2. **Leitura** — Veja a miniatura por cinco segundos. Identifique assunto, informação prioritária e próximo passo. Em tamanho real, confira acentos, alinhamento de ícones, quebras e contraste em todos os estados.
3. **Identidade** — Remova mentalmente o logo. Qual escolha ainda pertence a esse produto? Se nada restar, revise a composição a partir de um conteúdo específico.
4. **Acesso** — Percorra sem mouse. Teste nome, função e estado com leitor de tela, foco após transições, zoom, movimento reduzido e tema. Registre o que não conseguiu verificar.
5. **Adaptação** — Confira larguras intermediárias, orientação horizontal, fonte grande e teclado. Em Android, teste Voltar e recriação. Em iOS, confira área segura, Dynamic Type e VoiceOver.
6. **Desempenho** — Compare carregamento frio, tamanho transferido e resposta ao toque com o estado anterior. Investigue mídia que bloqueia a primeira ação. Evite impor bibliotecas para efeitos simples.
7. **Revisão final** — Repita as verificações afetadas. Registre fluxo, dispositivo ou simulador, problema, correção e evidência. Se faltou acesso ao aparelho, limite a conclusão ao simulador.

Exemplo de evidência válida: “A 320 px o preço cobria o botão. Permiti quebra da linha e repeti a seleção com o nome mais longo. O botão permaneceu visível.” Use apenas resultados observados.

## Auditoria geométrica (quando aplicável)

Compare raios efetivos, centro do ícone com o centro da curva e padding nas duas extremidades. A compensação de área não é prova de equilíbrio visual. Registre as dimensões e exceções de texto longo/RTL, confira fonte ampliada e foco, e compare as mesmas capturas. Consulte [o módulo](geometria/README.md) para testes e tolerância inicial de contornos uniformes.
