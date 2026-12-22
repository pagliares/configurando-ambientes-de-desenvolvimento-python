# Configurando Ambientes de Desenvolvimento - Python

Repositório do curso Configurando Ambientes de Desenvolvimento - Python: 10 aulas de 1h40 para quem nunca programou, do Olá, Mundo! no navegador ao Docker.

**Professor:** Rodrigo Martins Pagliares (ICSA/UNIFAL-MG)

**Site do curso:** <https://pagliares.github.io/configurando-ambientes-de-desenvolvimento-python/>

Todo o material fica neste repositório e é publicado como site pelo GitHub Pages a cada push na branch `main`.

## Estrutura

```
_quarto.yml               configuração do site (Quarto)
index.qmd                 página inicial
cronograma.qmd            cronograma das 10 aulas
_cronograma_tabela.md     tabela do cronograma (incluída em cronograma.qmd)
referencias.qmd           documentação oficial das ferramentas
professor.qmd             apresentação do professor (cópia adaptada da página de Introdução à Ciência de Dados)
aulas/
  aula-NN/
    index.qmd             página da aula: objetivos, materiais, roteiro com tempos, prática
    slides.qmd            slides em Quarto (reveal.js)
    notebook.ipynb        notebook da aula, quando houver
exemplos/                 hello.py e onde_estou.py, executados em todas as estratégias
exercicios/               enunciados dos exercícios
imagens/                  imagens das páginas
recursos/                 estilos do site e dos slides, capa e fundos
scripts/                  slides e mapa de progresso em PDF, testes dos exemplos
DECISOES.md               registro das decisões de planejamento do curso
.github/workflows/        publicação do site e testes em Windows, macOS e Linux
```

## Para alunos

Use o site. Cada notebook tem um botão **Abrir no Colab**, que roda o código no navegador sem instalar nada.

## Para o professor

### Pré-visualizar o site

Instale o [Quarto](https://quarto.org/docs/get-started/) e rode `quarto preview`. Para ver só os slides de uma aula: `quarto preview aulas/aula-01/slides.qmd`.

### Criar uma aula

1. Copie a pasta `aulas/aula-01` para `aulas/aula-NN` e adapte `index.qmd`, `slides.qmd` e, se houver, `notebook.ipynb`. Troque o número da aula também nos links do Colab e no nome do PDF.
2. Em `_cronograma_tabela.md`, transforme o tema da aula em link.
3. Os tempos do **Roteiro da aula** devem somar 1h40.
4. Crie o enunciado em `exercicios/exercicio-NN.qmd`. A página **Exercícios** o lista sozinha.

### Slide final "Dúvidas?"

Entra sozinho no fim de todos os decks, pelo filtro `recursos/slide-duvidas.lua`. Não o escreva em `slides.qmd`.

### Slides em PDF

Na publicação, o GitHub Actions gera um `slides.pdf` ao lado de cada `slides.html`. Para gerar localmente, depois de `quarto render`: `npm install --no-save playwright && npx playwright install chromium && node scripts/slides-pdf.js`.

### Mapa de progresso

Na publicação, o GitHub Actions também gera `mapa-de-progresso.pdf` na raiz do site, com o script `scripts/mapa-progresso-pdf.js`: uma folha A4 com uma estrela por aula e caixas para a aula e o exercício. Não há nada para editar à mão. Os temas e o texto de cada aula vêm de `_cronograma_tabela.md`; os títulos e tempos dos exercícios, de `exercicios/exercicio-NN.qmd`; as etapas, da tabela "O caminho das 10 aulas" de `index.qmd`. Para gerar localmente: `node scripts/mapa-progresso-pdf.js mapa.pdf` (com `--html`, grava também o HTML).

### Testar os exemplos

A cada pull request e toda segunda-feira, o GitHub Actions executa os exemplos e os notebooks no Windows, no macOS e no Linux. Para rodar localmente:

```bash
python -m pip install -r requirements-testes.txt
python scripts/testar_exemplos.py
```

Uma célula que mostra um erro de propósito precisa da etiqueta (*tag*) `raises-exception`. Sem ela, o teste falha.

### Publicação (configuração única)

Em **Settings → Pages**, escolha **Source: GitHub Actions**. Depois disso, cada push na `main` publica o site.

## Licença

O código está sob a licença MIT (ver [LICENSE](LICENSE)).
