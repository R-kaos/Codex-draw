# Da tarefa à tela

## Escolha a composição

| Tarefa | Primeiro plano | Em tela estreita | Teste decisivo |
|---|---|---|---|
| Conhecer um produto | Demonstração com uma ação | Benefício e controle antes da ficha | A pessoa entende o que muda ao tocar? |
| Comparar dados | Tabela com unidades e valores alinhados | Linha resumida com detalhe expansível | O filtro mantém a identificação da linha? |
| Conversar | Última resposta e compositor | Compositor acima do teclado | A pergunta sobrevive a uma falha de rede? |
| Registrar dados | Campos na ordem de consulta | Coluna única e ação ao alcance do polegar | O erro preserva os campos válidos? |
| Explorar um portfólio | Uma obra em escala e índice | Legenda junto da obra | Voltar recupera a posição? |

## Direção de arte

Escreva uma frase que relacione forma e uso. Exemplo para um museu de som: “As linhas têm a cadência das ondas e a programação se lê como uma partitura”. Teste uma alternativa com foto dominante e outra com tipografia dominante. Escolha pela legibilidade do horário e pela força do conteúdo disponível.

Extraia cores de uma referência autorizada. Dê nomes por função (fundo, tinta, ação, alerta). Comece com intervalos de 4, 8, 16, 24, 40 e 64. Agrupe itens relacionados com o intervalo menor. Reserve contorno para interação ou separação necessária. Use números tabulares em colunas. Leia a tela em miniatura e em cinza. Se três elementos disputarem atenção, reduza dois deles.

## Site

Use HTML semântico, título descritivo e links com destino verdadeiro. Faça a grade quebrar onde o conteúdo colide. Limite a medida dos parágrafos a cerca de 65 caracteres. Reserve dimensões das imagens e carregue mídia secundária sob demanda. Meça carregamento com rede lenta e compare antes e depois.

Para mostrar montagem ou rotação, entregue primeiro uma vista estática com descrição. Inicie 3D sob demanda, pause fora da tela e libere recursos ao sair. Permita mudar de vista sem arrastar. Teste movimento reduzido e falha do contexto gráfico. Evite bloquear a rolagem.

## Aplicativo Android

Mapeie cada rota e seu destino ao voltar. No Compose, eleve o estado da tela, use chaves estáveis nas listas e preserve rascunhos na recriação. Aplique insets do teclado e barras uma vez. Use sp no texto e áreas de toque de 48 dp. Em telas largas, mostre lista e detalhe preservando a seleção. Teste rotação, fonte ampliada, TalkBack, modo avião, permissão recusada e retorno do segundo plano.

Exemplo de chat: ao enviar, mantenha a mensagem visível com estado pendente. Em falha, ofereça editar ou reenviar com o mesmo identificador. Só role automaticamente se o leitor estava no fim. Anuncie a resposta concluída uma vez. Preserve o desenho aprovado do mascote.

## Revisão antes da entrega

1. Capture 320, 390, 768 e 1440 px na web. Confira recortes, alinhamento, texto longo e zoom a 200%. Em Android registre emulador ou aparelho, densidade e escala da fonte.
2. Percorra por teclado e toque. Verifique ordem, foco visível, retorno do foco, nomes acessíveis e saída de diálogos. Busque contraste de 4,5:1 no texto comum e 3:1 em texto grande e controles essenciais.
3. Simule vazio, demora, erro, sucesso e repetição da ação. Explique como recuperar. Nunca use apenas cor para indicar estado.
4. Corrija primeiro ações inacessíveis, perda de dados e conteúdo cortado. Depois ajuste ritmo, contraste e transições. Repita as capturas afetadas.
5. Registre cada problema com tela, condição, evidência, alteração e resultado. Acrescente um teste para falhas recorrentes.

## Pedidos reutilizáveis

- Site — Crie a página de [produto] para [público]. Demonstre [benefício] com uma interação verificável. Compare duas hierarquias e implemente a mais clara. Teste a ação principal em rede lenta.
- App — Implemente [fluxo] em [plataforma]. Preserve [regras]. Modele os estados e prove que voltar, girar e tentar novamente mantêm [dados].
- Auditoria — Reproduza [tarefa]. Liste obstáculos por impacto, corrija os reproduzíveis e compare as mesmas vistas antes e depois.

## Geometria óptica e espaçamento

Consulte [Geometria óptica](geometria/README.md) para calcular raios efetivos, concentricidade de ícone, compensação inicial de texto e contornos encaixados. A escala proposta complementa, não substitui, os tokens aprovados. Use propriedades lógicas, preserve alvos e conteúdo ampliado; escolha a variante de quebra em componentes que crescem. Valide no conteúdo e na fonte reais.
