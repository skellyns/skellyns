"""Converte os textos do card em vetores SVG usando as fontes oficiais da marca.

O Figma não tem Quicksilver nem Nolan Next, então os textos entram como vetor.
Uso: python3 gerar_textos.py <pasta_das_fontes> <saida.json>
"""
import json, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONTES, SAIDA = sys.argv[1], sys.argv[2]

# id: (fonte, tamanho px, espaçamento entre letras em % do tamanho, entrelinha, linhas)
TEXTOS = {
    "kicker":  ("NolanNext-ExtraBold.otf", 28, 16, 1.0, ["PODCAST  ·  NO YOUTUBE"]),
    "titulo":  ("Quicksilver.otf", 120, 2, 0.96, ["ASSISTA NO", "NOSSO CANAL", "DO YOUTUBE"]),
    "apoio":   ("NolanNext-Medium.otf", 40, 0, 1.25, ["O programa de Matias Marinho,", "com episódios completos."]),
    "rotulo":  ("NolanNext-ExtraBold.otf", 40, 0, 1.0, ["Assista agora"]),
    "rodape":  ("NolanNext-Medium.otf", 28, 0, 1.0, ["Inscreva-se e ative o sininho"]),
}

def vetoriza(arquivo, px, ls, lh, linhas):
    path = f"{FONTES}/{arquivo}"
    tt = TTFont(path); gs = tt.getGlyphSet(); upm = tt["head"].unitsPerEm
    blob = hb.Blob.from_file_path(path); font = hb.Font(hb.Face(blob))
    k = px / upm
    asc = tt["hhea"].ascent * k
    cap = (getattr(tt["OS/2"], "sCapHeight", 0) or tt["hhea"].ascent * 0.7) * k
    order = tt.getGlyphOrder()
    pen = SVGPathPen(gs, lambda v: f"{v:.1f}")
    largura = 0
    for i, linha in enumerate(linhas):
        buf = hb.Buffer(); buf.add_str(linha); buf.guess_segment_properties()
        hb.shape(font, buf, {"kern": True, "liga": True})
        x = 0.0
        base = i * px * lh + cap  # topo da caixa = topo das maiúsculas
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            nome = order[info.codepoint]
            tp = TransformPen(pen, (k, 0, 0, -k, x + pos.x_offset * k, base - pos.y_offset * k))
            gs[nome].draw(tp)
            x += pos.x_advance * k + px * ls / 100
        x -= px * ls / 100
        largura = max(largura, x)
    altura = (len(linhas) - 1) * px * lh + cap
    # margem para descendentes (g, p, ç)
    altura_total = altura + px * 0.28
    w, h = round(largura + 2), round(altura_total)
    d = pen.getCommands()
    return {"w": w, "h": h, "capTop": 0, "linhas": linhas, "px": px,
            "svg": f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><path d="{d}" fill="#FFFFFF"/></svg>'}

saida = {k: vetoriza(*v) for k, v in TEXTOS.items()}
json.dump(saida, open(SAIDA, "w"), ensure_ascii=False)
for k, v in saida.items():
    print(k, v["w"], "x", v["h"], len(v["svg"]), "bytes")
