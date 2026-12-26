# png (3D render) se webp, narm chhaya ke saath: python3 tools/art-webp.py <png folder> <art folder>. scene-* bade, baaki 380 ke chaukhane.
import sys,glob,os
from multiprocessing import Pool
from PIL import Image,ImageFilter
src,out=sys.argv[1:3]
def one(f):
    im=Image.open(f).convert('RGBA'); im=im.crop(im.getbbox()); n=os.path.basename(f)[:-4]
    if n.startswith('scene-'):
        k={'scene-word':2300,'scene-tees':1700}.get(n,1200); im.thumbnail((k,k),Image.LANCZOS); im.save(f"{out}/{n}.webp",quality=84,method=4); return
    im.thumbnail((330,330),Image.LANCZOS)
    c=Image.new('RGBA',(380,380),(0,0,0,0)); x,y=(380-im.width)//2,(372-im.height)//2
    a=Image.new('L',(380,380),0); a.paste(im.getchannel('A'),(x+4,y+14)); a=a.filter(ImageFilter.GaussianBlur(11)).point(lambda v:int(v*.42))
    sh=Image.new('RGBA',(380,380),(0,0,0,255)); sh.putalpha(a); c.alpha_composite(sh); c.alpha_composite(im,(x,y)); c.save(f"{out}/{n}.webp",quality=84,method=4)
if __name__=='__main__':
    with Pool() as p: p.map(one,sorted(glob.glob(src+'/*.png')))
