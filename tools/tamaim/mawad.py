# مواد التميمة من ورقته الأولى: دليل (كتاب) g، تصميم (لفافة) d، سر (قارورة) j
import os
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__));src=open(R+'/../hazz/qas.py').read().split("W=key(")[0].replace("os.path.dirname(os.path.abspath(__file__))","_R")
ns={'_R':R};exec(src,ns);A=ns['key']('waraqa.jpg');h,w=A.shape[:2];print(w,h)
for n,x0,x1 in (('g',.03,.345),('d',.35,.65),('j',.70,.93)):
    im=ns['crop'](A[int(h*.38):int(h*.63),int(w*x0):int(w*x1)]);s=max(im.size);c=Image.new('RGBA',(s,s));c.paste(im,((s-im.width)//2,(s-im.height)//2));c.resize((200,200),Image.LANCZOS).save(R+f'/chm_{n}.webp',quality=92);print(n,im.size)
# القارورة: نشيل لمعة البنفسجي من الزجاج
import numpy as np
a=np.asarray(Image.open(R+'/chm_j.webp').convert('RGBA')).astype(float);ex=np.maximum(np.minimum(a[...,0],a[...,2])-a[...,1]-2,0);a[...,0]-=ex;a[...,2]-=ex*.6
Image.fromarray(a.clip(0,255).astype('uint8')).save(R+'/chm_j.webp',quality=92)
