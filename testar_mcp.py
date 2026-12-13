import asyncio
import sys
from pathlib import Path
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client


async def teste():
    params = StdioServerParameters(command=sys.executable, args=[str(Path(__file__).with_name('servidor.py'))])
    async with stdio_client(params) as (reader, writer):
        async with ClientSession(reader, writer) as session:
            await session.initialize()
            assert {x.name for x in (await session.list_tools()).tools} == {'recomendar','listar','consultar'}
            for name,args,expected in [
                ('recomendar',{'pedido':'faz um app de estudos'},'Retomar'),
                ('listar',{},'agenda'),
                ('consultar',{'referencia':'fluxos'},'Eletricidade')]:
                result = await session.call_tool(name,args)
                assert not result.isError and expected in result.content[0].text
            assert (await session.call_tool('consultar',{'referencia':'../README.md'})).isError
            print('MCP OK')


asyncio.run(teste())
