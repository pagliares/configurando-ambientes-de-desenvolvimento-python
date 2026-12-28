# Registro de decisões do curso

Decisões de planejamento, em ordem cronológica. Para mudar uma decisão, acrescente uma nova entrada que a substitua em vez de apagar a antiga.

---

## 2026-12-22 · Público e carga horária

**Decidido.** O curso é para quem começa do zero: sem programação, terminal nem Git. São 10 aulas de 1h40, duas por semana, em 5 semanas (16h40).

## 2026-12-22 · Repositório e site

**Decidido.** O formato é o do site de [Introdução à Ciência de Dados](https://github.com/pagliares/introducao-a-ciencia-de-dados): Quarto, uma pasta por aula, slides em reveal.js com PDF, notebooks com botão do Colab e publicação pelo GitHub Pages quando o pull request é aceito.

- Os arquivos de `recursos/` e `scripts/slides-pdf.js` são cópias de lá, com dois ajustes: tabelas e código maiores nos slides e a capa mais opaca atrás do texto. Uma melhoria visual feita num site pode ser copiada para o outro.
- Ficam de fora o mapa de progresso e o projeto final em grupo.
- Os textos para os alunos usam a primeira pessoa, e os slides não têm slide de leituras, como naquele site.

## 2026-12-22 · Sequência das aulas

**Decidido.** A sequência está em [cronograma.qmd](cronograma.qmd). O Docker fica no fim porque depende do terminal e dos pacotes, e o GitHub Codespaces é a alternativa para quem não conseguir instalá-lo.

**Em avaliação.** O roteiro de Python local do professor, escrito para macOS, é o material-base das aulas de instalação: Homebrew na aula 3, pyenv na aula 6, Dockerfile na aula 9 e tabela comparativa na aula 10. As aulas terão roteiros equivalentes para Windows e Linux.

## 2026-12-22 · Um programa comum

**Em avaliação.** Todas as estratégias executam o mesmo `exemplos/hello.py` e registram `sys.version` e `sys.executable`, como no roteiro do professor. O aluno anota os resultados num diário de ambientes, usado na comparação da aula 10. O texto exibido é "Olá, Mundo!". A versão de referência é o Python 3.13.

## 2026-12-22 · Testes automáticos

**Decidido.** Os exemplos e os notebooks são executados no Windows, no macOS e no Linux a cada pull request e uma vez por semana, porque instruções de instalação envelhecem rápido.

## 2026-12-22 · Slide final "Dúvidas?"

**Decidido.** Todo deck termina com o slide "Dúvidas?", em que a constelação da capa forma um ponto de interrogação.

- O filtro `recursos/slide-duvidas.lua` acrescenta o slide a todos os decks, inclusive nos das próximas aulas. Não é preciso escrevê-lo em `slides.qmd`.
- O fundo é gerado por `scripts/gerar_fundo_duvidas.py`, com as cores da capa.

## 2026-12-22 · Mapa de progresso para imprimir

**Em avaliação.** O curso passa a ter um mapa de progresso em PDF, como o de Introdução à Ciência de Dados. Substitui, nesse ponto, a decisão "Repositório e site", que o deixava de fora.

- É uma folha A4 com uma estrela por aula e duas caixas em cada uma: a aula e o exercício. O aluno pinta a estrela quando marca todas as caixas da aula.
- O PDF é gerado na publicação por `scripts/mapa-progresso-pdf.js`, a partir do cronograma e dos exercícios. Os links estão nas páginas Exercícios e Cronograma.
- Datas, pesos e entrega final não aparecem, porque ainda não foram definidos.

## 2026-12-23 · Livro do curso

**Decidido.** O curso passa a ter um livro do professor, publicado no site e escrito aos poucos, à medida que as aulas avançam. O formato é o do livro de [Algoritmos e Estruturas de Dados I](https://github.com/pagliares/algoritmos-e-estrutura-de-dados-1): item no menu depois de Início, menu lateral, situação de cada seção, registro de mudanças e PDF gerado na publicação.

**Em avaliação.** Título, sumário e organização das seções.

- O título é *Ambientes de Desenvolvimento em Python*.
- São quatro capítulos, um por etapa do curso, e 11 seções: uma por aula, e duas na aula 10, para que a comparação final tenha seção própria.
- Cada seção separa **As ideias**, que mudam pouco, de **Na prática**, com os comandos por sistema e a data em que foram testados.
- As seções começam como "Em breve", só com os temas previstos. A página da aula ganha o link para a seção quando houver texto para ler.

## 2026-12-23 · Rascunho da seção 1.1

**Em avaliação.** O texto parte do material da aula 1 e fica como "Em construção" até a revisão do professor.

- Ana e Bruno, colegas que trocam programas, aparecem no problema de abertura e podem voltar nas próximas seções.
- O livro não repete a aula: aprofunda a separação entre código e interpretador e a leitura de erros, e deixa o arquivo `hello.py` para a seção 1.2.
- As figuras das aulas são reaproveitadas, sem cópia, inclusive no PDF.

## 2026-12-23 · Primeira versão completa do livro

**Decidido.** O livro é revisado em duas passadas: uma leitura rápida, para fechar a primeira versão, e outra mais rigorosa, com atualizações aos poucos. Até a segunda, as seções ficam como "Em construção".

**Em avaliação.** As seções 1.2 a 4.3 seguem o formato da 1.1 e partem do material das aulas.

- O que não pôde ser testado em cada seção está em `livro/_a-conferir.md`.
- O livro explica o uv com mais detalhe do que o pyenv e o conda, por servir aos três sistemas.
- O editor e o Git não ganham linha no diário de ambientes, porque não trazem um Python.

## 2026-12-24 · Página do professor

**Decidido.** O curso deixa de ter página própria do professor. O item "Professor" do menu e o nome no rodapé levam a <https://pagliares.github.io/>, para manter a apresentação em um só lugar.

## 2026-12-28 · IPython na aula 7

**Decidido.** O IPython entra na aula 7, em dois slides, e em um quadro da seção 3.1 do livro, sem aula própria.

- Ele já vem com o JupyterLab e executa as células, então liga o modo interativo da aula 3 aos notebooks.
- Fica fora da aula 3, porque ali o aluno ainda não conhece o pip nem os ambientes virtuais.

## Pendente

- Data de início, dias da semana, horário, local e semestre.
- Critérios de avaliação, peso dos exercícios e forma de entrega.
- Formato da entrega final (aula 10).
