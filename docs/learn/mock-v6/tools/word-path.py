# "Parikshaa" ki likhai (Plus Jakarta Sans 800, OFL) se SVG path, har akshar alag: pip install fonttools brotli skia-pathops; python3 tools/word-path.py <art.html ka folder> (word.json, caps.json, lines.json)
import json,sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
OUT=sys.argv[1] if len(sys.argv)>1 else '.'
f=instantiateVariableFont(TTFont('fonts/jakarta.woff2'),{'wght':800});removeOverlaps(f,ignoreErrors=True);gs=f.getGlyphSet();cm=f.getBestCmap();u=f['head'].unitsPerEm
def draw(t,x0=0,y0=0,ls=-34,k=None):
    k=k or 1000/u;x=x0;o=[]
    for c in t:
        g=gs[cm[ord(c)]];p=SVGPathPen(gs,lambda v:f'{v:.1f}');g.draw(TransformPen(p,(k,0,0,-k,x,y0)));b=BoundsPen(gs);g.draw(b);bb=b.bounds or (0,0,0,0)
        o.append(dict(c=c,d=p.getCommands(),b=[round(bb[0]*k+x),round(bb[1]*k),round(bb[2]*k+x),round(bb[3]*k)]));x+=g.width*k+ls*k*u/1000
    return o,x
json.dump(draw('Parikshaa')[0],open(OUT+'/word.json','w'));json.dump(draw('PARIKSHAA',ls=-26)[0],open(OUT+'/caps.json','w'))
L={}
for n,t in (('nishana','Nishana lock.'),('aankh','Sirf aankh dikhti hai.'),('fear','Make the exam fear you.'),('dahaad','Dahaad.'),('accepted','Accepted.'),('tests','14 / 14 tests'),('get','Get Accepted.')):
    o,w=draw(t,ls=-40);L[n]=dict(vb=f'-20 -820 {w+40:.0f} 1080',h=round(1600*1080/(w+40)),d=''.join(f'<path d="{q["d"]}"/>' for q in o))
json.dump(L,open(OUT+'/lines.json','w'))
