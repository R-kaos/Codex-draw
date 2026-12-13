from pathlib import Path
from tree_sitter import Language,Parser
import tree_sitter_kotlin,tree_sitter_swift
for lang,ext in [(tree_sitter_kotlin,'kt'),(tree_sitter_swift,'swift')]:
    source=(Path(__file__).parent/'nativo'/('Atlas.'+ext)).read_bytes()
    ast=Parser(Language(lang.language())).parse(source)
    print(ext,'erro sintático?',ast.root_node.has_error)
    def errors(node):
        if node.is_error or node.is_missing:print(node.start_point,node.end_point)
        for x in node.children:errors(x)
    errors(ast.root_node)
    assert not ast.root_node.has_error
