"""Executa os exemplos e os notebooks do curso e confere o resultado.

Uso: python scripts/testar_exemplos.py

Os notebooks são executados do início ao fim, numa pasta temporária. As células
com a etiqueta (tag) "raises-exception" precisam falhar: são os erros mostrados
de propósito em aula. Qualquer outra célula com erro reprova o teste.
"""

import subprocess
import sys
import tempfile
from pathlib import Path

import nbformat
from nbclient import NotebookClient

RAIZ = Path(__file__).resolve().parent.parent


def executar(programa):
    # -X utf8: sem isso, o Windows troca os acentos quando a saída é capturada.
    resultado = subprocess.run(
        [sys.executable, "-X", "utf8", programa],
        capture_output=True, encoding="utf-8", timeout=60, check=True,
    )
    return resultado.stdout


def testar_hello():
    saida = executar(RAIZ / "exemplos" / "hello.py")
    assert saida == "Olá, Mundo!\n", f"saída inesperada: {saida!r}"


def testar_onde_estou():
    saida = executar(RAIZ / "exemplos" / "onde_estou.py")
    assert sys.executable in saida, f"caminho do Python ausente: {saida!r}"
    assert sys.version.split()[0] in saida, f"versão do Python ausente: {saida!r}"


def testar_notebook(caminho):
    notebook = nbformat.read(caminho, as_version=4)
    nbformat.validate(notebook)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as pasta:
        NotebookClient(
            notebook, timeout=120, kernel_name="python3",
            resources={"metadata": {"path": pasta}},
        ).execute()
    for celula in notebook.cells:
        if "raises-exception" in celula.metadata.get("tags", []):
            erros = [s for s in celula.outputs if s.output_type == "error"]
            assert erros, f"a célula deveria dar erro, mas não deu:\n{celula.source}"
    textos = "".join(
        s.text for c in notebook.cells if c.cell_type == "code"
        for s in c.outputs if s.output_type == "stream"
    )
    assert "Olá, Mundo!" in textos, "o notebook não mostrou Olá, Mundo!"


def main():
    testes = [
        ("exemplos/hello.py", testar_hello),
        ("exemplos/onde_estou.py", testar_onde_estou),
    ]
    for caminho in sorted(RAIZ.glob("aulas/*/*.ipynb")):
        nome = caminho.relative_to(RAIZ).as_posix()
        testes.append((nome, lambda c=caminho: testar_notebook(c)))

    falhas = 0
    for nome, teste in testes:
        try:
            teste()
            print(f"ok     {nome}")
        except Exception as erro:
            falhas += 1
            print(f"FALHOU {nome}\n{erro}")
    sys.exit(1 if falhas else 0)


if __name__ == "__main__":
    main()
