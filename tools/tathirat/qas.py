# تأثيرات الضربات من فيديوهاته (خلفية سودا) → شيتات شفافة fxn_*.webp
import subprocess,numpy as np,os
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));R=D+'/../../'
def vid(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f'{D}/{f}.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,720,1280,3)
def cut(a,box,wh,k,th=14,round_=True):
    x0,y0,x1,y1=box;c=a[y0:y1,x0:x1].astype(np.float32);m=c.max(2)
    al=np.clip((m-th)*k/(255-th),0,1);h,w=m.shape;yy,xx=np.mgrid[0:h,0:w]
    if round_:r=np.hypot((xx-w/2)/(w/2),(yy-h/2)/(h/2));f=np.clip((1-r)/.16,0,1)
    else:f=np.clip(np.minimum(np.minimum(xx,w-1-xx)/(w*.05),np.minimum(yy,h-1-yy)/(h*.1)),0,1)
    al=al*f;rgb=np.clip(c/np.maximum(al/np.maximum(f,1e-3),.02)[...,None],0,255)
    p=np.dstack([rgb*al[...,None],al*255]);o=np.dstack([np.asarray(Image.fromarray(p[...,i]).resize(wh,Image.LANCZOS)) for i in range(4)])
    A=np.clip(o[...,3:],0,255);return np.dstack([np.clip(o[...,:3]/np.maximum(A/255,.004),0,255),A]).astype(np.uint8)
def sheet(n,fr,box,wh,k,cols,**q):
    V=vid(n[0]);W=np.zeros((-(-len(fr)//cols)*wh[1],cols*wh[0],4),np.uint8)
    for i,f in enumerate(fr):y,x=divmod(i,cols);W[y*wh[1]:(y+1)*wh[1],x*wh[0]:(x+1)*wh[0]]=cut(V[f],box,wh,k,**q)
    Image.fromarray(W).save(R+n[1]+'.webp',quality=82,method=6,alpha_quality=85);print(n,len(fr),W.shape,os.path.getsize(R+n[1]+'.webp')//1024,'KB')
C=(280,0,1000,720)
sheet(('infijar','fxn_boom'),[23,25,28,31,34,38,42,46,50,54,58,62,70,80,92,102,110,117],C,(220,220),1.5,6)
sheet(('wamda','fxn_flash'),[25,28,31,35,39,43,48,54,60,68,76,82,88,94,100,106],C,(220,220),1.25,4)
sheet(('zarqa','fxn_blue'),[61,63,65,67,70,73,76,80,84,88,94,100,106,113],C,(200,200),1.3,7)
sheet(('talqa','fxn_bolt'),[60,64,68,72,76,80,84,88],(200,190,1160,550),(288,108),1.25,4,round_=False)
