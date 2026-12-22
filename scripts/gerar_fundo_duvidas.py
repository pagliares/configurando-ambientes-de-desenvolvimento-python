"""Gera o fundo do slide final "Dúvidas?", com a constelação em forma de interrogação.

Uso: python scripts/gerar_fundo_duvidas.py
Saída: recursos/fundo/slide-duvidas.svg

Segue a receita da capa "Constelação" (recursos/capa/capa-a-constelacao.svg):
mesmas cores, mesmos pontos ligados aos vizinhos e mesmos eixos à esquerda.
"""

import math
import random
from pathlib import Path

W, H = 1920, 1080
SAIDA = Path(__file__).resolve().parent.parent / "recursos" / "fundo" / "slide-duvidas.svg"
AZUL, TURQUESA, AMARELO, CORAL = "#8ecae6", "#2ec4b6", "#ffb703", "#ff6b6b"
CX, CY, RAIO = 1390, 360, 190  # centro e raio do arco da interrogação


def tracado():
    """Pontos do traço: o arco de cima, a curva de volta ao centro e a haste."""
    pontos = []
    for i in range(101):
        a = math.radians(190 + 215 * i / 100)
        pontos.append((CX + RAIO * math.cos(a), CY + RAIO * math.sin(a)))
    (x0, y0), (x3, y3) = pontos[-1], (CX, 740)
    x1, y1, x2, y2 = x0 - 70, y0 + 70, CX, 580
    for i in range(1, 61):
        t = i / 60
        u = 1 - t
        pontos.append((u**3 * x0 + 3*u*u*t * x1 + 3*u*t*t * x2 + t**3 * x3,
                       u**3 * y0 + 3*u*u*t * y1 + 3*u*t*t * y2 + t**3 * y3))
    return pontos


def linhas_entre_vizinhos(pontos, limite):
    linhas = []
    for i, (x, y, *_) in enumerate(pontos):
        vizinhos = sorted((math.hypot(x - p[0], y - p[1]), j) for j, p in enumerate(pontos) if j != i)
        for d, j in vizinhos[:3]:
            if d < limite:
                a, b = pontos[j][:2]
                linhas.append(f'<line x1="{x:.0f}" y1="{y:.0f}" x2="{a:.0f}" y2="{b:.0f}"/>')
    return "".join(linhas)


def main():
    rnd = random.Random(7)
    traco = tracado()
    estrelas = []
    for i in range(230):
        t = (i + rnd.random()) / 230
        x, y = traco[min(int(t * len(traco)), len(traco) - 1)]
        cor = AZUL if t < 0.25 else TURQUESA if t < 0.55 else AMARELO if t < 0.82 else CORAL
        estrelas.append((x + rnd.gauss(0, 17), y + rnd.gauss(0, 17), cor))
    for _ in range(34):
        estrelas.append((rnd.gauss(CX, 21), rnd.gauss(868, 21), CORAL))
    soltas = [(rnd.uniform(700, W), rnd.uniform(0, H)) for _ in range(150)]

    circulos = "".join(
        f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.choice([3.5, 5, 7, 9])}" fill="{c}" fill-opacity="0.9"/>'
        for x, y, c in estrelas)
    poeira = "".join(
        f'<circle cx="{x:.0f}" cy="{y:.0f}" r="1.8" fill="#cfe3ff" fill-opacity="0.5"/>' for x, y in soltas)

    x0, y0, x1, y1, passo = 120, 110, 1240, 960, 85
    xs, ys = range(x0, x1 + 1, passo), range(y1, y0 - 1, -passo)
    grade = "".join(f'<line x1="{x}" y1="{y0}" x2="{x}" y2="{y1}"/>' for x in xs)
    grade += "".join(f'<line x1="{x0}" y1="{y}" x2="{x1}" y2="{y}"/>' for y in ys)
    marcas = "".join(f'<line x1="{x}" y1="{y1}" x2="{x}" y2="{y1 + 12}"/>' for x in xs)
    marcas += "".join(f'<line x1="{x0 - 12}" y1="{y}" x2="{x0}" y2="{y}"/>' for y in ys)

    SAIDA.write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="bg" cx="0.75" cy="0.45" r="0.9"><stop offset="0" stop-color="#16345f"/><stop offset="1" stop-color="#0a1830"/></radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a1830"/><stop offset="0.36" stop-color="#0a1830" stop-opacity="0.92"/><stop offset="0.6" stop-color="#0a1830" stop-opacity="0"/></linearGradient>
<linearGradient id="some" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="0.45" stop-color="#fff" stop-opacity="0.6"/><stop offset="0.6" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="plano"><rect width="{W}" height="{H}" fill="url(#some)"/></mask>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<g stroke="#9fc5ff" stroke-opacity="0.13" stroke-width="1.2">{linhas_entre_vizinhos(soltas, 160)}</g>
{poeira}
<rect width="{W}" height="{H}" fill="url(#fade)"/>
<g mask="url(#plano)" stroke="#9fc5ff" fill="none"><g stroke-opacity="0.08">{grade}</g><g stroke-opacity="0.28" stroke-width="2">{marcas}<polyline points="{x0},{y0} {x0},{y1} {x1},{y1}"/></g></g>
<g stroke="#9fc5ff" stroke-opacity="0.45" stroke-width="1.4">{linhas_entre_vizinhos(estrelas, 80)}</g>
{circulos}
</svg>
''', encoding="utf-8")


if __name__ == "__main__":
    main()
