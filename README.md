# Codex-draw · RKAOS Design Engine 0.2.0

Um guia de projeto para agentes que recebem pedidos curtos em português. O agente usa o contexto do produto para escolher uma direção, implementar a interação principal e conferir o resultado. A biblioteca funciona localmente. O planejador usa regras de texto e não treina um modelo.

## Experimente em um minuto

Com Python 3.11 ou superior, execute na raiz:

    python design/planejar.py "faz um app de estudos"

A sugestão começa pela atividade que ficou pendente. A tela mostra a fila do dia e permite desfazer uma conclusão. Para testar, interrompa uma etapa e confira se o progresso reaparece. Já “site para o meu app de estudos” abre uma proposta de demonstração do produto.

Para usar em um chat com acesso ao código, peça “Leia o AGENTS.md do R-kaos/Codex-draw e aplique o método ao meu projeto”. A leitura depende de acesso ao repositório. Publicar o guia por si só não muda outros chats.

## Instalar em um projeto

    python instalar.py /caminho/do/projeto

O comando acrescenta o método ao AGENTS.md e copia o material para rkaos-design/. Revise o diff e versione no destino. Se a pasta existir, o comando para. Para atualizar uma cópia antiga, compare as versões e substitua apenas o trecho da biblioteca e a pasta dedicada, preservando mudanças locais. O uso automático depende de o agente carregar as instruções do projeto.

## Biblioteca

- [Método para agentes](AGENTS.md) e [exemplos de decisões](design/decisoes.md)
- [18 perfis de projeto](design/catalogo.tsv) e [11 direções visuais](design/estilos.json)
- [Guia de web e Android](design/guia.md), [18 contratos de interação](design/componentes.md) e [revisão](design/revisao.md)
- Abra [programação musical e boletim](design/index.html) ou [estudo e conversa](design/fluxos.html) localmente em um navegador. São quatro demonstrações web com dados fictícios. O chat simula erro e reenvio sem chamar uma IA. Não há APK neste pacote.

## MCP local opcional

Use um ambiente virtual e instale as dependências apenas para o servidor.

    python -m venv .venv
    .venv/bin/python -m pip install -r requirements-mcp.txt
    .venv/bin/python testar_mcp.py

Em um cliente MCP que aceite stdio, configure o executável Python do ambiente e o caminho absoluto do script. Exemplo em TOML para clientes compatíveis:

    [mcp_servers.codex_draw]
    command = "/caminho/Codex-draw/.venv/bin/python"
    args = ["/caminho/Codex-draw/servidor.py"]

No Windows use o executável em .venv/Scripts/python.exe. As ferramentas são recomendar(pedido), listar() e consultar(referencia). Consulte metodo, pedidos, componentes, revisao, exemplos ou fluxos. O servidor não altera projetos e não oferece um endereço remoto para o aplicativo do celular.

## Testes

    python testar_catalogo.py
    python -m pip install playwright
    python -m playwright install chromium
    python testar.py
    python design/auditar.py http://localhost:3000

O último comando requer uma página local confiável já em execução. Para outro binário Chromium defina CHROMIUM. O auditor salva imagens em qa/ e sinaliza largura, erros JavaScript, ausência de título, idioma e alguns problemas de nomes acessíveis. Confira manualmente o fluxo, o contraste real e as tecnologias assistivas. Evite versionar capturas com dados privados.

## Limites

Os perfis não são templates completos. O planejador pode errar negações, sinônimos, pedidos mistos e textos em outros idiomas. Em caso de conflito, use o pedido e a identidade existente. O teste de cores avalia os pares do catálogo e não substitui a avaliação das telas renderizadas.
