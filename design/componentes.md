# Contratos de interação

Use a biblioteca do produto quando possível. Cada linha descreve uma condição que um teste deve reproduzir.

| Componente | Comportamento | Limite a verificar |
|---|---|---|
| Navegação | Link atual identificado, Voltar preserva filtros | Link profundo sem histórico anterior |
| Busca | Rótulo persistente, limpar e número de resultados | Resposta antiga não substitui consulta nova |
| Filtros | Mostrar aplicados e limpar tudo | Zero resultados mantém ação de reset |
| Botão de envio | Indicar espera, bloquear envio duplo e restaurar em falha | Dois toques rápidos produzem uma operação |
| Campo | Manter valor e ligar mensagem de erro ao controle | Colar nome longo e corrigir apenas um erro |
| Modal | Título, foco interno, saída e retorno ao acionador | Escape ou Voltar com teclado aberto |
| Painel inferior | Fechar também por botão, respeitar área segura | Texto ampliado e gesto indisponível |
| Tabela | Cabeçalhos e ordenação anunciada, unidades visíveis | Ausência de valor, zero e negativo distinguíveis |
| Gráfico | Resumo textual, legenda e alternativa tabular | Leitura sem cor e sem passar o mouse |
| Notificação | Anunciar uma vez, não roubar foco | Erro importante continua disponível |
| Lista longa | Chaves estáveis, restaurar posição | Voltar após exclusão do item de origem |
| Imagem | Tamanho reservado e descrição conforme o papel | Arquivo ausente não remove a ação |
| Anexo | Prévia, progresso, cancelar e tentar de novo | Permissão negada preserva a mensagem |
| Seletor de datas | Mostrar mês, ano e indisponibilidade | Mudança de mês, fuso e último dia |
| Paginação | Foco previsível e posição recuperável | Falha na próxima página mantém itens anteriores |
| Reprodução | Iniciar sob demanda, pausar, oferecer legenda | Movimento reduzido e áudio indisponível |
| Carrossel | Próximo e anterior explícitos, posição atual | Conteúdo não avança enquanto alguém lê |
| Compositor | Permitir quebra de linha, envio e edição | Teclado virtual, texto longo e rotação |

## Geometria de controles

Use [o módulo opt-in](geometria/README.md) para variantes texto/ícone, cápsulas, campos arredondados e contornos aninhados. O módulo não substitui os contratos de interação da tabela acima; preserve nome acessível, estado, área de toque, foco e a possibilidade de quebra de texto.
