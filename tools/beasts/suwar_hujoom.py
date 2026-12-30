# صور بداية فيديو الهجوم: نفس تصميم الوحش على وردي صافي ١٩٢٠×١٠٨٠ أصغر شوي عشان يبقى مكان للضربة
import numpy as np
from PIL import Image
for f,out,k in (('polar_bear.png','هجوم 1 الدب القطبي.png',.66),('mammoth.png','هجوم 2 الماموث.png',.66)):
    a=np.asarray(Image.open(f).convert('RGB')).astype(np.float32);bg=a[:40].reshape(-1,3).mean(0);print(f,a.shape,bg.round())
    m=np.minimum(a[...,0],a[...,2])-a[...,1];M=min(bg[0],bg[2])-bg[1];al=np.clip(1-(m-18)/(M*.86-18),0,1)
    c=(a-bg*(1-al[...,None]))/np.maximum(al,.05)[...,None];c=c.clip(0,255);sp=np.maximum(0,np.minimum(c[...,0],c[...,2])-c[...,1]-14)*(al<.995);c[...,0]-=sp;c[...,2]-=sp
    im=Image.fromarray(np.dstack([c,al*255]).round().astype(np.uint8));b=Image.fromarray(((al>.2)*255).astype(np.uint8)).getbbox();im=im.crop(b)
    s=min(1080*k/im.height,1920*.62/im.width);im=im.convert('RGBa').resize((round(im.width*s),round(im.height*s)),Image.LANCZOS).convert('RGBA')
    o=Image.new('RGBA',(1920,1080),(255,0,255,255));o.alpha_composite(im,((1920-im.width)//2,1080-110-im.height));o.convert('RGB').save(out);print(out,b,im.size)
