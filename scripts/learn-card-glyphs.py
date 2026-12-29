"""The letters of the profile's share card (packages/api/src/profile-card-glyphs.ts): Instrument Sans (OFL) as outlines.

The card is drawn on the API's machine, whose image has no fonts and no way to add one to the picture encoder, so the
letters go into the SVG as shapes. Latin alone: a name in another script is not on the card (profile-card.ts).

    pip install fonttools brotli
    python3 scripts/learn-card-glyphs.py
"""
import json
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parent.parent
chars = [*range(0x20, 0x7F), *range(0xC0, 0xD7), *range(0xD8, 0xF7), *range(0xF8, 0x100), 0xB7, 0x2019, 0x2013, 0x2026]
faces = {}
for name, weight in (("text", 450), ("bold", 600)):
    font = instantiateVariableFont(TTFont(root / "packages/brand/fonts/instrument-sans-87-latin.woff2"), {"wght": weight})
    cmap, glyphs, scale = font.getBestCmap(), font.getGlyphSet(), 1000 / font["head"].unitsPerEm
    out = {}
    for c in chars:
        if c not in cmap:
            continue
        pen = SVGPathPen(glyphs, ntos=lambda n: str(round(n)))
        glyphs[cmap[c]].draw(TransformPen(pen, (scale, 0, 0, -scale, 0, 0)))
        out[chr(c)] = [round(glyphs[cmap[c]].width * scale), pen.getCommands()]
    faces[name] = out
    print(name, len(out))
to = root / "packages/api/src/profile-card-glyphs.ts"
to.write_text(
    "/** Made by scripts/learn-card-glyphs.py from Instrument Sans (OFL, brand fonts/instrument-sans-LICENSE.txt): not edited by hand. A character: its width and its outline, 1000 to the em, y down from the baseline. */\n"
    "export type Glyphs = Readonly<Record<string, readonly [width: number, path: string]>>;\n"
    + "".join(f"export const {n.upper()}_GLYPHS: Glyphs = JSON.parse({json.dumps(json.dumps(g, ensure_ascii=False, separators=(',', ':')), ensure_ascii=False)});\n" for n, g in faces.items()),
    encoding="utf-8",
)
print(to.stat().st_size)
