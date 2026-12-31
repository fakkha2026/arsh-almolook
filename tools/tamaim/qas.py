# التمايم: يشيل الوردي ويقص -> ch_<نوع><شكل>.webp (256)
import sys,os,re
import numpy as np
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__));src=open(R+'/../hazz/qas.py').read().split("W=key(")[0].replace("os.path.dirname(os.path.abspath(__file__))","_R")
ns={'_R':R};exec(src,ns)
for f in sys.argv[1:]:
    im=ns['crop'](ns['key'](f+'.jpg'));s=max(im.size);c=Image.new('RGBA',(s,s));c.paste(im,((s-im.width)//2,(s-im.height)//2));c.resize((256,256),Image.LANCZOS).save(R+f'/ch_{f}.webp',quality=92);print(f,im.size)
