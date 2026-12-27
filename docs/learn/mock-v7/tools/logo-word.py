import json,sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'..','fonts','instrument.woff2')
f=TTFont(F);print({a.axisTag:(a.minValue,a.maxValue) for a in f['fvar'].axes},file=sys.stderr)
f=instantiateVariableFont(f,{'wght':680,'wdth':90});gs=f.getGlyphSet();cm=f.getBestCmap();hm=f['hmtx'];cap=f['OS/2'].sCapHeight;print('cap',cap,f['OS/2'].sxHeight,file=sys.stderr)
from fontTools.pens.boundsPen import BoundsPen
def word(t,track=-14):
    p=SVGPathPen(gs,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.'));x=0
    for ch in t:
        g=cm[ord(ch)];gs[g].draw(TransformPen(p,(1,0,0,-1,x,0)));x+=hm[g][0]+track
    return p.getCommands(),x-track
json.dump({'cap':cap,'arikshaa':word('arikshaa'),'Parikshaa':word('Parikshaa')},sys.stdout)
