# Logo ke saaf vector path: P jo terminal ka prompt hai (upar >, neeche cursor _), aur naam jiska P wahi hai.
# Saath me </> + tick bhi: hero ki screen aur 3D set isi se bante hain.
# pip install fonttools brotli skia-pathops; pehle word-path.py; phir: python3 tools/logo.py <art.html ka folder>  -> code.json
import json,sys,pathops
from fontTools.svgLib.path import parse_path
from fontTools.pens.transformPen import TransformPen
S=sys.argv[1]
def P(d,m=None):
    p=pathops.Path();pen=p.getPen(glyphSet=None);parse_path(d,TransformPen(pen,m) if m else pen);return p
def stroke(d,w):
    p=P(d);p.stroke(w,pathops.LineCap.BUTT_CAP,pathops.LineJoin.MITER_JOIN,8);p.simplify();return p
f=lambda v:('%.2f'%v).rstrip('0').rstrip('.')
def D(p):
    o=[]
    for v,a in p.segments:
        if v=='moveTo':o.append('M'+' '.join(f(c) for c in a[0]))
        elif v=='lineTo':o.append('L'+' '.join(f(c) for c in a[0]))
        elif v=='qCurveTo':
            pts=list(a)
            for i in range(len(pts)-1):
                c=pts[i];e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);o.append('Q'+' '.join(f(z) for z in (*c,*e)))
        elif v=='curveTo':o.append('C'+' '.join(f(c) for q in a for c in q))
        elif v in('closePath','endPath'):o.append('Z')
    return ''.join(o)
W=16.5
L=stroke('M36 17 11 50 36 83',W);R=stroke('M92 17 117 50 92 83',W)
# tick: lamba haath brackets se uncha, upar seedha kata
T=stroke('M41 52 54.500 73 76 6',W)
T=pathops.op(T,P('M0 9H130V100H0Z'),pathops.PathOp.INTERSECTION)
caps=json.load(open(S+'/word.json'));nw=caps[-1]['b'][2]
name=pathops.Path()
for c in caps:name=pathops.op(name,P(c['d']),pathops.PathOp.UNION)
# naam ke dono taraf wahi nishaan: < Parikshaa tick >
k=9.4;y=-372-50*k
nl=P(D(L),(k,0,0,k,-36*k-190,y));nt=P(D(T),(k,0,0,k,nw+90-32*k,y));nr=P(D(R),(k,0,0,k,nw+610-86*k,y))
# --- P prompt: 100 ke khaane me. A = P, B = cursor. Naam me wahi P, baaki akshar 130 aage.
A='M10 2H61L95 38 61 74H38L71 38 55 21H31V98H10Z';B='M39 82H73V98H39Z';k2=745/96
rest=pathops.Path()
for c in caps[1:]:rest=pathops.op(rest,P(c['d'],(1,0,0,1,130,0)),pathops.PathOp.UNION)
m2=(k2,0,0,k2,66-10*k2,-98*k2);PA,PB=P(A,m2),P(B,m2)
json.dump(dict(PM=A,PC=B,PNA=D(PA),PNB=D(PB),PN=D(rest),L=D(L),R=D(R),T=D(T),N=D(name),NL=D(nl),NT=D(nt),NR=D(nr),nw=nw,x0=-36*k-190+0*k,x1=nw+610+42*k),open(S+'/code.json','w'))
print(D(L),D(R),D(T),sep='\n')
