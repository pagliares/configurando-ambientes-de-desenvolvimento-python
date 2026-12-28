# O que falta conferir no livro

Lista de trabalho para a segunda revisão. Não é publicada no site. Ao conferir um item, apague-o daqui e atualize a linha em itálico no começo de **Na prática**, na seção.

Os testes de 23/12/2026 foram feitos no Linux, com Python 3.13. Nada foi executado no Windows nem no macOS, e nenhum site que exige conta foi aberto.

## Para o professor decidir

- Tom do texto e exemplos: Ana e Bruno abrem quase todas as seções.
- 4.3: a entrega final do curso não é citada, porque o formato ainda não foi definido.

## Por seção

| Seção | Testado | Falta conferir |
|---|---|---|
| 1.1 | Programas e mensagens de erro | Menus do Colab: **Arquivo → Novo notebook no Drive** e **Salvar uma cópia no Drive** |
| 1.2 | Todos os comandos, no Linux | `Set-Content` e os demais comandos no Windows PowerShell; textos dos erros em português; abrir o terminal em cada sistema |
| 2.1 | Execução, `PATH`, `-c` e erro de codificação | Instalações: install manager (`py install`, `py list`, `py -V:`), instalador do macOS, Homebrew, `apt` e `dnf`; caminhos da tabela no Windows e no macOS |
| 2.2 | `idade.py` e os programas dos exercícios | Todos os botões e menus do VS Code; opção gratuita do PyCharm |
| 2.3 | Ciclo completo: criar, ativar, instalar, registrar e recriar | Ativação e `Set-ExecutionPolicy` no Windows; erro do `ensurepip` no Ubuntu; recusa do pip no Homebrew |
| 2.4 | uv e conda: projeto, pacotes, registro e recriação | pyenv inteiro; instalação do uv nos três sistemas; Miniforge Prompt no Windows; termos de uso da Anaconda |
| 3.1 | Ordem das células, resultados salvos e `NameError`; quadro do IPython no terminal e no JupyterLab, no Linux | IPython no Windows e no macOS, e **Tab**, `len?`, `%timeit` e a numeração das células no Colab e no Kaggle; menus do JupyterLab, do Colab e do Kaggle; internet e **Save & Run All** no Kaggle; limites do plano gratuito do Colab |
| 3.2 | Ciclo completo com repositório local, `rejected` e `.gitignore` | Entrada na conta (`gh auth login` e navegador no Windows); telas de criação do repositório |
| 4.1 | `docker run`, pasta emprestada, Dockerfile e `docker build` | Instalações do Docker e do WSL; `${PWD}` no PowerShell; Colima; licença do Docker Desktop |
| 4.2 | Imagem do `devcontainer.json`: existe e traz o Python 3.13 | Tudo o que acontece no site: abrir, reconstruir, parar e apagar; cota e prazos |
| 4.3 | Não há comandos | Só a leitura |

## Informações que vencem

Datas, preços e limites consultados em dezembro de 2026:

- 2.1: último Python 3.13 com instalador (3.13.17).
- 3.1: versão do Python no Colab e duração máxima da sessão.
- 4.1: licença do Docker Desktop e revisão do Python na imagem.
- 4.2: cota gratuita do Codespaces.
