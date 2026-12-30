# فيديو الحريق (خلفية سودا) ← fx_hareeq.webp شفاف ٦×٦ (٣٦ صورة، لوب ناعم)
import cv2,numpy as np
from PIL import Image
from scipy import ndimage as nd
c=cv2.VideoCapture('hareeq.mp4');F=[]
while 1:
    k,f=c.read()
    if not k:break
    F.append(cv2.cvtColor(f,cv2.COLOR_BGR2RGB)[0:616,376:904].astype(np.float32))
sm=[cv2.resize(f,(66,77)) for f in F];X=8
s,D=min(((s,D) for D in range(40,66) for s in range(4,130-D-X)),key=lambda q:np.mean([abs(sm[q[0]+i]-sm[q[0]+q[1]+i]).mean() for i in range(0,X,2)]));print('لوب',s,D)
CW,CH=212,247;S=Image.new('RGBA',(CW*6,CH*6));H,W=F[0].shape[:2];yy=np.arange(H)
for i in range(36):
    t=i*D/36;g=lambda t:F[int(t)]*(1-t%1)+F[int(t)+1]*(t%1);f=g(s+t)
    if t<X:a=(t+.5)/(X+.5);f=f*a+g(s+D+t)*(1-a)
    mx=f.max(-1);a=np.clip((mx-26)/120,0,1);lb,n=nd.label(a>.08);sz=nd.sum(a>.08,lb,range(n+1));pk=nd.maximum(mx,lb,range(n+1));bad=(sz<60)&(np.asarray(pk)<150);bad[0]=False;a[bad[lb]]=0
    a*=np.clip(yy/110,0,1)[:,None]            # الدخان يختفي بنعومة فوق بدل القص
    col=np.clip(f/np.maximum(np.clip(mx/235,.35,1),.35)[...,None],0,255) if False else f/np.maximum(np.clip(mx/150,.45,1),.45)[...,None]
    im=Image.fromarray(np.dstack([col.clip(0,255),a*255]).round().astype(np.uint8)).convert('RGBa').resize((CW,CH),Image.LANCZOS).convert('RGBA');S.paste(im,(i%6*CW,i//6*CH))
S.save('../../fx_hareeq.webp',quality=88,method=6);b=np.asarray(S)[:CH,:CW,3]>120;y,x=np.where(b);print(x.min(),x.max(),y.min(),y.max())
