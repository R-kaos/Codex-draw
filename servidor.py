"""MCP local via stdio. Apenas consulta recursos fixos do catálogo."""
from mcp.server.fastmcp import FastMCP
from design.planejar import CATALOGO, ROOT, ESTILOS, planejar

mcp = FastMCP("Codex-draw")
ARQUIVOS = {
    "metodo": "guia.md", "pedidos": "decisoes.md", "componentes": "componentes.md",
    "revisao": "revisao.md", "exemplos": "index.html", "fluxos": "fluxos.html",
}


@mcp.tool()
def recomendar(pedido: str) -> dict:
    """Sugere uma direção para um pedido curto em português."""
    return planejar(pedido[:4000])


@mcp.tool()
def listar() -> dict:
    """Lista perfis, direções visuais e referências disponíveis."""
    return {"perfis": CATALOGO, "estilos": ESTILOS, "referencias": list(ARQUIVOS)}


@mcp.tool()
def consultar(referencia: str) -> str:
    """Lê metodo, pedidos, componentes, revisao, exemplos ou fluxos."""
    if referencia not in ARQUIVOS:
        raise ValueError("Referência desconhecida")
    return (ROOT / ARQUIVOS[referencia]).read_text(encoding="utf8")


if __name__ == "__main__":
    mcp.run(transport="stdio")
