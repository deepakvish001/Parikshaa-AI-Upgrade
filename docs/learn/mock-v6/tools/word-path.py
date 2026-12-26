# "Parikshaa" ki likhai (Plus Jakarta Sans 800, OFL) se SVG path, har akshar alag: pip install fonttools brotli skia-pathops; python3 tools/word-path.py > word.json
import json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f=instantiateVariableFont(TTFont('fonts/jakarta.woff2'),{'wght':800});removeOverlaps(f,ignoreErrors=True);gs=f.getGlyphSet();cm=f.getBestCmap();u=f['head'].unitsPerEm;x=0;o=[]
for c in 'Parikshaa':
    g=gs[cm[ord(c)]];p=SVGPathPen(gs,lambda v:f'{v:.1f}');g.draw(TransformPen(p,(1000/u,0,0,-1000/u,x,0)));b=BoundsPen(gs);g.draw(b);k=1000/u
    o.append(dict(c=c,d=p.getCommands(),b=[round(b.bounds[0]*k+x),round(b.bounds[1]*k),round(b.bounds[2]*k+x),round(b.bounds[3]*k)]));x+=g.width*k-34
print(json.dumps(o))
