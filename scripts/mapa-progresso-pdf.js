// Gera o "Mapa de progresso": um PDF de uma folha A4 para o estudante imprimir,
// fixar na parede e marcar as aulas e os exercícios concluídos.
// Uso: node scripts/mapa-progresso-pdf.js [arquivo-de-saída]
//      (padrão: _site/mapa-de-progresso.pdf; com --html, grava também o HTML ao lado)
// Tudo vem dos arquivos do curso, sem edição à mão:
//   _cronograma_tabela.md            semanas, aulas, temas e "Ao final, você consegue"
//   exercicios/exercicio-NN.qmd      exercício da aula NN (título e tempo)
//   index.qmd                        etapas de "O caminho das 10 aulas"
// Uma aula ainda sem exercício aparece só com a caixa da aula.
const { chromium } = require('playwright');
const { readFileSync, writeFileSync, mkdirSync, existsSync } = require('node:fs');
const { dirname, join, resolve } = require('node:path');
const { execFileSync } = require('node:child_process');

const raiz = resolve(__dirname, '..');
const saida = resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) ?? join(raiz, '_site', 'mapa-de-progresso.pdf'));
const gravarHtml = process.argv.includes('--html');

const ler = (arquivo) => readFileSync(join(raiz, arquivo), 'utf8');
const celulas = (linha) => linha.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
const texto = (md) => md
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/\*+([^*]+)\*+/g, '$1')
  .replace(/`([^`]+)`/g, '<code>$1</code>');

// --- Leitura dos arquivos do curso ------------------------------------------------

function lerExercicio(num) {
  const arquivo = `exercicios/exercicio-${String(num).padStart(2, '0')}.qmd`;
  if (!existsSync(join(raiz, arquivo))) return null;
  const md = ler(arquivo);
  const campo = (nome) => new RegExp(`^${nome}:\\s*"?(.*?)"?\\s*$`, 'm').exec(md)?.[1] ?? '';
  return {
    titulo: texto(campo('title').replace(/^Exercício \d+ · /, '')),
    tempo: /cerca de [^·]+$/.exec(campo('subtitle'))?.[0].trim() ?? '',
  };
}

// Etapas do curso, com as cores da capa "Constelação".
const CORES = ['#8ecae6', '#2ec4b6', '#ffb703', '#ff6b6b'];
const etapas = [...ler('index.qmd').matchAll(/^\|([^|]+)\|\s*(\d+)[–-](\d+)\s*\|/gm)]
  .map(([, nome, de, ate], i) => ({ nome: texto(nome.trim()), de: Number(de), ate: Number(ate), cor: CORES[i % CORES.length] }));
const SEM_ETAPA = { nome: '', cor: '#9fb6d6' };

const aulas = ler('_cronograma_tabela.md').split('\n')
  .filter((l) => /^\|\s*\d+\s*\|\s*\d+\s*\|/.test(l))
  .map((l) => {
    const [semana, num, tema, , consegue] = celulas(l);
    const n = Number(num);
    return {
      semana: Number(semana), num: n, tema: texto(tema), consegue: texto(consegue),
      exercicio: lerExercicio(n), etapa: etapas.find((e) => n >= e.de && n <= e.ate) ?? SEM_ETAPA,
    };
  });
if (!aulas.length) throw new Error('Nenhuma aula encontrada em _cronograma_tabela.md');

const semanas = [...new Set(aulas.map((a) => a.semana))]
  .map((num) => ({ num, aulas: aulas.filter((a) => a.semana === num) }));
const totalExercicios = aulas.filter((a) => a.exercicio).length;

// Data do último commit que mudou o conteúdo do mapa. Sem Git, a data de hoje.
const atualizado = (() => {
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', '_cronograma_tabela.md', 'exercicios/exercicio-*.qmd', 'index.qmd'],
      { cwd: raiz, encoding: 'utf8' }).trim();
    if (iso) return new Date(iso);
  } catch { /* sem Git */ }
  return new Date();
})().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });

// --- Desenho (medidas em mm) --------------------------------------------------------

const LARGURA = 277; const VAO = 4; const ALTURA_CEU = 49;
const coluna = (LARGURA - VAO * (semanas.length - 1)) / semanas.length;

const pontosDaEstrela = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5; const raio = i % 2 ? r * 0.52 : r;
  return `${(cx + raio * Math.cos(a)).toFixed(2)},${(cy + raio * Math.sin(a)).toFixed(2)}`;
}).join(' ');

// Uma estrela por aula, acima da coluna da sua semana, subindo até o fim do curso.
// Em volta do caminho, os pontos ligados aos vizinhos seguem a receita da capa.
function constelacao() {
  const estrelas = semanas.flatMap((s, c) => s.aulas.map((a, j) => ({
    ...a, x: c * (coluna + VAO) + (coluna * (j + 0.5)) / s.aulas.length,
  }))).map((e, k, todas) => {
    const t = todas.length > 1 ? k / (todas.length - 1) : 1;
    return { ...e, y: 37 - 22 * t + (k % 2 ? -3.5 : 3.5), r: 8 + 2 * t };
  });

  // Sorteio com semente fixa: o desenho é o mesmo em toda publicação.
  let semente = 2027;
  const rnd = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
  const desvio = () => (rnd() + rnd() + rnd() - 1.5) * 11;
  const poeira = estrelas.slice(1).flatMap((b, i) => {
    const a = estrelas[i];
    return Array.from({ length: 26 }, () => {
      const t = rnd();
      return { x: a.x + (b.x - a.x) * t + desvio(), y: a.y + (b.y - a.y) * t + desvio(),
        r: [0.35, 0.5, 0.7, 0.9][Math.floor(rnd() * 4)], cor: (t < 0.5 ? a : b).etapa.cor };
    });
  }).filter((p) => p.x > 1 && p.x < LARGURA - 1 && p.y > 1 && p.y < ALTURA_CEU - 1);
  const ligacoes = poeira.flatMap((p, i) => poeira
    .map((q, j) => ({ q, j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
    .filter(({ j, d }) => j !== i && d < 8)
    .sort((m, n) => m.d - n.d).slice(0, 3)
    .map(({ q }) => `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}"/>`));

  return `<svg class="ceu" viewBox="0 0 ${LARGURA} ${ALTURA_CEU}" role="img" aria-label="Constelação com uma estrela para cada aula">
    <g stroke="#9fb6d6" stroke-opacity="0.55" stroke-width="0.15">${ligacoes.join('')}</g>
    ${poeira.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r}" fill="${p.cor}" fill-opacity="0.85"/>`).join('')}
    <polyline points="${estrelas.map((e) => `${e.x.toFixed(1)},${e.y.toFixed(1)}`).join(' ')}" fill="none" stroke="#16345f" stroke-width="0.45" stroke-dasharray="1.6 1.4"/>
    ${estrelas.map((e) => `<polygon points="${pontosDaEstrela(e.x, e.y, e.r)}" fill="#fff" stroke="#16345f" stroke-width="0.6" stroke-linejoin="round"/>
    <text x="${e.x.toFixed(1)}" y="${(e.y + 1.7).toFixed(1)}">${e.num}</text>`).join('')}</svg>`;
}

// Faixas das etapas: semanas seguidas da mesma etapa (a da primeira aula) dividem a faixa.
function faixas() {
  const grupos = [];
  for (const s of semanas) {
    const { etapa } = s.aulas[0];
    if (grupos.at(-1)?.etapa === etapa) grupos.at(-1).n++;
    else grupos.push({ etapa, n: 1 });
  }
  return grupos.map(({ etapa, n }) => `<div class="etapa" style="grid-column: span ${n}; border-color: ${etapa.cor}">${etapa.nome}</div>`).join('');
}

const caixa = (rotulo, detalhe = '') => `<div class="item"><span class="caixa"></span><span><b>${rotulo}</b>${detalhe}</span></div>`;

const cartao = (a) => `<section class="aula" style="border-top-color: ${a.etapa.cor}">
  <h3><span>Aula ${a.num}</span> ${a.tema}</h3>
  <p>${a.consegue}</p>
  <div class="itens">${caixa('Fiz a aula')}${a.exercicio
    ? caixa('Fiz o exercício', `${a.exercicio.tempo ? ` <i>(${a.exercicio.tempo})</i>` : ''}<br>${a.exercicio.titulo}`) : ''}</div>
</section>`;

const resumo = `${aulas.length} aulas${totalExercicios ? ` e ${totalExercicios} exercícios` : ''} em ${semanas.length} semanas`;

const html = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Meu mapa de progresso</title>
<style>
@page { size: A4 landscape; margin: 9mm 10mm 8mm; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "Liberation Sans", Arial, Helvetica, sans-serif; color: #1c2b40; font-size: 8.6pt; line-height: 1.25; }
.folha { height: 192mm; display: flex; flex-direction: column; }
.topo { display: flex; align-items: flex-end; justify-content: space-between; border-bottom: 0.8mm solid #0a1830; padding-bottom: 2mm; }
h1 { margin: 0; font-size: 20pt; line-height: 1.1; color: #0a1830; }
.topo p { margin: 1mm 0 0; color: #4a5566; }
.nome { font-size: 10pt; color: #4a5566; white-space: nowrap; }
.nome span { display: inline-block; width: 80mm; border-bottom: 0.3mm solid #4a5566; margin-left: 2mm; }
.como { margin: 2mm 0 0; font-size: 9.4pt; }
.ceu { width: 100%; height: ${ALTURA_CEU}mm; display: block; }
.ceu text { font-size: 4.8px; font-weight: 700; fill: #16345f; text-anchor: middle; }
.grade { display: grid; grid-template-columns: repeat(${semanas.length}, 1fr); column-gap: ${VAO}mm; }
.etapa { border-bottom: 1.2mm solid; padding-bottom: 0.8mm; font-size: 10pt; font-weight: 700; color: #0a1830; }
.semanas { flex: 1; margin-top: 1.5mm; }
.semana { display: flex; flex-direction: column; gap: 2.5mm; }
.semana h2 { margin: 0 0 -1.3mm; font-size: 8.6pt; font-weight: 400; color: #4a5566; }
.aula { flex: 1 1 0; display: flex; flex-direction: column; border: 0.3mm solid #c9d6ea; border-top: 0.9mm solid; border-radius: 1.6mm; padding: 1.8mm 2.2mm; }
.aula h3 { margin: 0; font-size: 9.4pt; line-height: 1.2; color: #0a1830; }
.aula h3 span { display: block; font-size: 8.2pt; font-weight: 400; color: #4a5566; }
.aula p { margin: 1.2mm 0; color: #4a5566; font-size: 8.2pt; }
.itens { margin-top: auto; }
.item { display: flex; gap: 2mm; border-top: 0.2mm solid #e1e8f3; padding: 1.4mm 0; }
.item:last-child { padding-bottom: 0; }
.item:nth-child(2) { min-height: 13mm; } /* título em duas linhas: as caixas ficam alinhadas entre as aulas */
.item i { color: #4a5566; font-style: normal; white-space: nowrap; }
.caixa { flex: none; width: 5mm; height: 5mm; border: 0.45mm solid #16345f; border-radius: 0.8mm; }
code { font-family: "Liberation Mono", monospace; font-size: 0.95em; }
.rodape { display: flex; justify-content: space-between; margin-top: 2mm; font-size: 7.4pt; color: #5d6878; }
</style></head><body><div class="folha">
<div class="topo"><div><h1>Meu mapa de progresso</h1>
<p>Configurando Ambientes de Desenvolvimento - Python · ${resumo}</p></div>
<div class="nome">Nome:<span></span></div></div>
<p class="como">Marque um <b>X</b> no que você já fez. Quando todas as caixas de uma aula estiverem marcadas, pinte a estrela com o número dela.</p>
${constelacao()}
<div class="grade">${faixas()}</div>
<div class="grade semanas">${semanas.map((s) => `<div class="semana"><h2>Semana ${s.num}</h2>${s.aulas.map(cartao).join('')}</div>`).join('')}</div>
<div class="rodape"><span>Prof. Rodrigo Martins Pagliares · ICSA/UNIFAL-MG · atualizado em ${atualizado}</span><span>pagliares.github.io/configurando-ambientes-de-desenvolvimento-python</span></div>
</div></body></html>`;

(async () => {
  mkdirSync(dirname(saida), { recursive: true });
  if (gravarHtml) writeFileSync(saida.replace(/\.pdf$/, '.html'), html);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const pdf = await page.pdf({ path: saida, preferCSSPageSize: true, printBackground: true, tagged: true });
  await browser.close();
  const folhas = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
  console.log(`${saida}: ${resumo}`);
  if (folhas !== 1) console.warn(`Atenção: o mapa ocupou ${folhas} folhas. Encurte os textos ou reduza as fontes.`);
})();
