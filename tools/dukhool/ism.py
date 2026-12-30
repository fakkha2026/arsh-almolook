# اسم «عرش الملوك» ذهب مجسّم (خط جمهورية، رخصة حرة OFL) -> dkh_ism.webp
import os,base64,io,numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as EDT,gaussian_filter as G,binary_dilation
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));f=base64.b64encode(open(D+'/jomhuria.woff2','rb').read()).decode()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':2000,'height':900})
    g.set_content(f"<style>@font-face{{font-family:J;src:url(data:font/woff2;base64,{f})}}body{{margin:0;background:#000;color:#fff;font:620px/900px J;text-align:center;direction:rtl;white-space:nowrap}}</style>عرش الملوك");g.wait_for_timeout(800)
    m=np.asarray(Image.open(io.BytesIO(g.screenshot())).convert('L'))/255.
ys,xs=np.where(m>.5);P=70;m=np.pad(m,P)[ys.min():ys.max()+2*P,xs.min():xs.max()+2*P];H,W=m.shape;M=m>.5
d=EDT(M);B=26.;h=np.sqrt(np.clip(1-(1-np.clip(d/B,0,1))**2,0,1))*B;h=G(h,2.2)
gy,gx=np.gradient(h);n=np.dstack([-gx,-gy,np.full_like(h,.9)]);n/=np.linalg.norm(n,axis=2,keepdims=True)
yy=np.linspace(0,1,H)[:,None]
def L(x,y,z):
    v=np.array([x,y,z]);v=v/np.linalg.norm(v);return np.clip(n@v,0,1)
lit=.45+.72*L(-.35,-.8,.55);sp=L(-.25,-.6,.75)**26;rim=L(.4,.85,.3)**3*.35
# ذهب: من فاتح فوق لبرتقالي تحت، مع لمعة أفق بالنص
c0,c1,c2=np.array([255,240,170.]),np.array([255,196,62.]),np.array([214,118,20.])
t=np.clip((yy*H-P)/(H-2*P),0,1)[...,None];base=np.where(t<.5,c0+(c1-c0)*t*2,c1+(c2-c1)*(t-.5)*2)
face=base*lit[...,None]+255*sp[...,None]*np.array([1,.97,.85])*.9+np.array([255,150,60])*rim[...,None]
out=np.zeros((H,W,4));
def over(rgb,a):
    a=a[...,None];A=out[...,3:]*(1-a)+a;out[...,:3]=np.where(A>0,(np.asarray(rgb)*a+out[...,:3]*out[...,3:]*(1-a))/np.maximum(A,1e-6),0);out[...,3:]=A
sh=lambda a,k:np.vstack([np.zeros((k,W)),a[:-k]]) if k else a
E=18;ln=np.clip(13-EDT(~M),0,1)# إطار بنفسجي غامق
allm=np.max([sh(ln,k) for k in range(0,E+1,2)],0)
over((20,6,40),G(sh(allm,14),12)*.7);over((48,18,84),allm);over((96,50,150),np.clip(ln-0,0,1)*(G(ln,3)))
over((60,24,100),ln)
for k in range(E,0,-1):
    q=1-k/E;over(np.array([110,56,10])+np.array([80,50,14])*q,sh(m,k))
over(np.clip(face,0,255),m)
im=Image.fromarray(np.clip(np.dstack([out[...,:3],out[...,3]*255]),0,255).astype('uint8'));im=im.crop(im.getbbox());im=im.resize((900,round(im.height*900/im.width)),3);im.save(D+'/../../dkh_ism.webp',quality=90,method=6);print(im.size)
