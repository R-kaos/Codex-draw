"""Registro explícito local de correções já verificadas, sem rede."""
import argparse
import json
from pathlib import Path

ARQUIVO=Path(__file__).with_name('aprendizado.local.json')

def ler():
    if not ARQUIVO.exists():
        return []
    return json.loads(ARQUIVO.read_text(encoding='utf8'))

def alterar(args):
    dados=ler()
    if args.remover is not None:
        if not 1<=args.remover<=len(dados):
            raise SystemExit('Índice inválido')
        dados.pop(args.remover-1)
    elif args.registrar:
        termo,regra,evidencia=args.registrar
        if not all(x.strip() and len(x)<500 for x in args.registrar):
            raise SystemExit('Use três campos preenchidos com menos de 500 caracteres.')
        item=dict(termo=termo,regra=regra,evidencia=evidencia)
        if item not in dados:
            dados.append(item)
    else:
        for j,x in enumerate(dados,1):
            print(j,x)
        return
    tmp=ARQUIVO.with_suffix('.tmp')
    tmp.write_text(json.dumps(dados,ensure_ascii=False,indent=2),encoding='utf8')
    tmp.replace(ARQUIVO)

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    options=parser.add_mutually_exclusive_group()
    options.add_argument('--registrar',nargs=3,metavar=('TERMO','REGRA','EVIDÊNCIA'))
    options.add_argument('--remover',type=int)
    alterar(parser.parse_args())
