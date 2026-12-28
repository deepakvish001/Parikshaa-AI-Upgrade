"""Learn's typeface (docs/learn/DESIGN-SYSTEM.md §0): Instrument Sans (OFL) held at one width, 87%, as the approved mock sets it,
and the narrow one its largest headings stand in (77%, one weight, the letters of a headline: home page, footer, signing in).

With the width fixed in the file, no rule has to repeat `font-stretch` (a `font:` shorthand resets it), and the file is half the size.

    npm pack @fontsource-variable/instrument-sans && tar xzf fontsource-variable-instrument-sans-*.tgz
    pip install fonttools brotli
    python3 scripts/learn-font.py package/files
"""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

out = Path(__file__).resolve().parent.parent / "packages/brand/fonts"
for part in ("latin", "latin-ext"):
    font = instantiateVariableFont(TTFont(Path(sys.argv[1]) / f"instrument-sans-{part}-wdth-normal.woff2"), {"wdth": 87})
    font.flavor = "woff2"
    to = out / f"instrument-sans-87-{part}.woff2"
    font.save(to)
    print(to.name, to.stat().st_size, [(a.axisTag, a.minValue, a.maxValue) for a in font["fvar"].axes], font["OS/2"].sCapHeight, font["head"].unitsPerEm, font["hhea"].ascent, font["hhea"].descent)

narrow = instantiateVariableFont(TTFont(Path(sys.argv[1]) / "instrument-sans-latin-wdth-normal.woff2"), {"wdth": 77, "wght": 600})
pick = subset.Subsetter(subset.Options(layout_features=["kern", "liga", "mark", "ccmp"]))
pick.populate(unicodes=[*range(0x20, 0x7F), 0xA0, 0xA9, 0x2013, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026, 0x20B9])
pick.subset(narrow)
narrow.flavor = "woff2"
to = out / "instrument-sans-77-headline.woff2"
narrow.save(to)
print(to.name, to.stat().st_size)
