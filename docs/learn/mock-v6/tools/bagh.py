# Bagh ke tukdon se ek saaf path (print ke liye, koi mask nahi) + naam par panje ke nishaan
import re,json,pathops
from fontTools.svgLib.path import parse_path
import sys
T='''
 // sir: gol kaan, chaude gaal, bhaari jabda
 head:'M50 15 60 12.500 66 15.500C69 7 77 3.500 85.500 5 91 12 91.500 21 88.500 29L98.500 46.500 98.500 62 92 75.500 81 76 76 86 65 90 59 97 50 98.500Z',
 ear:'M71.500 18C74 13 79 10.500 83.500 11 85.500 16 85 21 82.500 25.500 78.500 22 75 19.500 71.500 18Z',
 cuts:['M55.500 19 66.500 21.500 57.500 33 53.500 27.500Z','M69.500 26.500 82 31 69 38.500 61.500 37Z','M103 47 78.500 53.500 103 55Z','M103 63.500 77.500 62 103 70.500 92 77Z','M94 73.500 73 69.500 88 79Z'],
 mid:'M50 18 54.500 32 50 42.500 45.500 32Z',
 nose:'M39.500 62H60.500L57 70.500 50 75 43 70.500Z',
 sock:'M52.500 54 90 35 82.500 54 68 61.500 56.500 61Z',
 eye:'M57.500 54 84 41.500 79.500 51.500 67.500 58 60 58Z',
 mouth:'M50 78 59 80 71 76.500 66.500 88 57.500 94H42.500L33.500 88 29 76.500 41 80Z',
 fang:'M34.500 76 44.500 77 40 90.500ZM65.500 76 55.500 77 60 90.500Z', low:'M43.500 96 46.500 88.500 50 96ZM56.500 96 53.500 88.500 50 96Z','''
# python3 tools/bagh.py <art.html ka folder>: caps.json chahiye (word-path.py), bagh.json banta hai
S=sys.argv[1]
src=T
q=lambda k:re.search(r"\b%s:'([^']+)'"%k,src).group(1)
cuts=re.findall(r"'([^']+)'",re.search(r"cuts:\[(.*?)\]",src,re.S).group(1))
from fontTools.pens.transformPen import TransformPen
def P(d,m=None):
    p=pathops.Path();pen=p.getPen(glyphSet=None)
    parse_path(d,TransformPen(pen,m) if m else pen);return p
MIR=(-1,0,0,1,100,0)
def U(ps):
    r=pathops.Path()
    for p in ps:r=pathops.op(r,p,pathops.PathOp.UNION)
    return r
both=lambda d:[P(d),P(d,MIR)]
body=U(both(q('head')))
# beech ki patli darar na rahe
body=pathops.op(body,P('M49.500 15.500H50.500V98H49.500Z'),pathops.PathOp.UNION)
H=pathops.Path(body)
neg=U([x for d in [q('ear'),q('sock')]+cuts for x in both(d)]+[P(q(k)) for k in('mid','nose','mouth')])
body=pathops.op(body,neg,pathops.PathOp.DIFFERENCE)
body=pathops.op(body,U([P(q('fang')),P(q('low'))]),pathops.PathOp.UNION)
eye=U(both(q('eye')))
def D(p):
    o=[]
    f=lambda v:('%.2f'%v).rstrip('0').rstrip('.')
    for v,a in p.segments:
        if v=='moveTo':o.append('M'+' '.join(f(c) for c in a[0]))
        elif v=='lineTo':o.append('L'+' '.join(f(c) for c in a[0]))
        elif v=='qCurveTo':
            # on-curve ke beech ke khaas bindu kholo
            pts=list(a)
            for i in range(len(pts)-1):
                c=pts[i];e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2)
                o.append('Q'+' '.join(f(z) for z in (*c,*e)))
        elif v=='curveTo':o.append('C'+' '.join(f(c) for p_ in a for c in p_))
        elif v in('closePath','endPath'):o.append('Z')
    return ''.join(o)
def saaf(d):
    o=[]
    for c in [x+'Z' for x in d.split('Z') if x]:
        n=[float(v) for v in re.findall(r'-?\d+\.?\d*',c)];xs,ys=n[::2],n[1::2]
        if (max(xs)-min(xs))*(max(ys)-min(ys))>3:o.append(c)
    return ''.join(o)
B,E=saaf(D(body)),D(eye)
caps=json.load(open(S+'/caps.json'));W=caps[-1]['b'][2]
name=U([P(c['d']) for c in caps])
# aakhri do A = bagh ke kaan; unke pet me do aankhen
def big(p):
    r=pathops.Path()
    for c in p.contours:
        if abs(c.area)>1.2:
            r=pathops.op(r,c,pathops.PathOp.UNION) if False else r
    return r
gold=pathops.Path()
def outer(p):
    # sabse bada ghera, bina khaali pet ke
    cs=sorted(p.contours,key=lambda c:-abs(c.area));q=pathops.Path();cs[0].draw(q.getPen(glyphSet=None)) ;return q
NM=U([P(c['d']) for c in caps[:-2]])
for k,c in enumerate(caps[-2:]):
    a=outer(U([P(c['d'])]));x0,_,x1,_=c['b'];cx=(x0+x1)/2;s=7.2
    m=lambda sx,ex,ey:(sx*s*1.0,0,0,s,cx-sx*s*ex,ey)
    sg=-1 if k==0 else 1
    # aankh ka beech (70.7, 50)
    tr=(sg*s,0,0,s,cx-sg*s*70.2,-300-s*50)
    so=P('M50 52.500 60 47 86 35 80.500 54.500 68.500 63.500 55 63.500Z',tr)
    a=pathops.op(a,so,pathops.PathOp.DIFFERENCE)
    NM=pathops.op(NM,a,pathops.PathOp.UNION);gold=pathops.op(gold,P('M57 54.500 80.500 43.500 76 53 67 59 60 59Z',tr),pathops.PathOp.UNION)
N,NE=D(NM),D(gold);NN=[N]
json.dump(dict(H=saaf(D(H)),B=B,E=E,N=N,NE=NE,W=W,NN=NN),open(S+'/bagh.json','w'))
print(len(B),len(E),len(N),W)
