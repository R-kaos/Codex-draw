# Codex-draw · RKAOS Design Engine · 0.1.0

Biblioteca original de orientação para agentes de desenvolvimento. Funciona por arquivos locais, sem assinatura ou servidor MCP. A aplicação das regras depende de o agente ler os arquivos no projeto.

## Experimentar

Abra design/index.html no navegador. Alterne entre uma programação musical e um boletim fictício. Avance o show, filtre as matérias e abra uma nota. O segundo estudo simula uma tela de aplicativo na web. Para Android nativo, consulte design/guia.md.

## Adotar em outro repositório

Com Python 3, execute na raiz desta biblioteca:

    python instalar.py /caminho/do/projeto

Revise o diff antes de versionar. O instalador acrescenta as instruções ao AGENTS.md e copia os estudos para rkaos-design/. Se a pasta já existir, ele para. Para remover, exclua a cópia e somente o trecho acrescentado. Também é possível fornecer o guia diretamente no chat.

Pedido inicial sugerido:

> Leia AGENTS.md e o guia RKAOS. Revise a tela de busca do meu aplicativo. Preserve os filtros atuais, implemente o estado sem resultados e mostre como testou a recuperação.

## Verificar os exemplos

    python -m pip install playwright
    python -m playwright install chromium
    python testar.py

As capturas em qa/ servem para revisão humana. O teste verifica largura, navegação, filtros e expansão por teclado. Confira contraste e experiência em aparelho separadamente.

## Ampliar

Para incluir um padrão, documente tarefa, contexto, implementação, falha provável e teste de aceitação. Use exemplos autorais e dados fictícios. Registre em commit o que a revisão revelou.
