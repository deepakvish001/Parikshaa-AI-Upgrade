import sys,glob,os
from PIL import Image,ImageFilter
src,out=sys.argv[1:3]
for f in glob.glob(src+'/*.png'):
    im=Image.open(f).convert('RGBA'); im=im.crop(im.getbbox()); im.thumbnail((330,330),Image.LANCZOS)
    c=Image.new('RGBA',(380,380),(0,0,0,0)); x,y=(380-im.width)//2,(372-im.height)//2
    a=Image.new('L',(380,380),0); a.paste(im.getchannel('A'),(x+4,y+14)); a=a.filter(ImageFilter.GaussianBlur(11)).point(lambda v:int(v*.42))
    sh=Image.new('RGBA',(380,380),(0,0,0,255)); sh.putalpha(a); c.alpha_composite(sh); c.alpha_composite(im,(x,y))
    c.save(f"{out}/{os.path.basename(f)[:-4]}.webp",quality=80,method=6)
