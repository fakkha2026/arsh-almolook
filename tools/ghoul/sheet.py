# شيتات الغول من فيديوهات جيمني: ghoul_i (وقفة ٨٠ صورة، ٨/ث) وghoul_a (هجوم ضربتين، ١٢/ث)
import os,json,numpy as np,cv2,subprocess
from PIL import Image
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
def rd(f):
    b=subprocess.run(['ffmpeg','-v','error','-i',H+'/'+f,'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout;return np.frombuffer(b,np.uint8).reshape(-1,720,1280,3)
def key(f):
    f=f.astype(np.float32);bg=np.median(f[:60].reshape(-1,3),0);mn=np.minimum(f[...,0],f[...,2]);k=(mn-f[...,1])/(min(bg[0],bg[2])-bg[1])
    a=1-np.clip((k-.06)/.72,0,1);tr=np.clip((mn-180)/30,0,1)            # أثر الضربة أبيض/وردي فاتح
    a=a*(1-tr);a=np.where(a<.12,0,a)
    fg=(f-(1-a[...,None])*bg)/np.maximum(a[...,None],.25);G=fg[...,1];fg[...,0]=np.minimum(fg[...,0],G*1.16+6);fg[...,2]=np.minimum(fg[...,2],G*1.0+4)
    mx=np.maximum(fg[...,0],fg[...,2]);gr=np.clip((fg[...,1]-mx-2)/10,0,1);a=a*(1-gr*(a<.97));fg[...,1]=np.minimum(fg[...,1],fg[...,0]) # أخضر حول المخالب
    L,n=nd.label(a>.35);s=nd.sum(a>.35,L,range(1,n+1));m=nd.binary_dilation(L==1+int(np.argmax(s)),iterations=2)
    a=a*m;S=nd.binary_closing(np.pad(a>.5,9),iterations=6)[9:-9,9:-9]      # خطوط بيضا فوق الجسم: نعبيها من حوله
    hole=S&(a<.6)&(tr>.2)&nd.binary_erosion(S,iterations=2);rgb=fg.clip(0,255).astype(np.uint8)
    if hole.any():
        ho=nd.binary_dilation(hole,iterations=2)&S;rgb=cv2.inpaint(rgb,ho.astype(np.uint8),3,cv2.INPAINT_TELEA);a=np.where(ho,1,a)
    return rgb,a
def fixA(K): # بقايا الأثر: خطوط فاتحة عند اليد، وخطوط على الساق اليسار (الساق ثابتة، نأخذها من صورة نظيفة)
    K0=list(K)
    for i in range(16,33):
        g,a=K[i];y=np.arange(720)[:,None];mn=g.min(2).astype(int);mxx=g.max(2).astype(int);w=(mn>128)&(mxx-mn<26)&(y>400)&(a>.05)
        w=nd.binary_opening(w,iterations=0) if 0 else w;b=nd.binary_dilation(w,iterations=2)&(a>.05);ins=nd.binary_erosion(nd.binary_closing(a>.5,iterations=4),iterations=5)
        g=cv2.inpaint(g,b.astype(np.uint8),4,cv2.INPAINT_TELEA);a=np.where(b&~ins,0,a);K[i]=(g,a)
    for i,j in ((29,28),(30,28),(31,33),(32,33)):
        g,a=K[i];G,A=K0[j];t=np.clip((np.arange(720)[:,None]-512)/8,0,1);K[i]=((g*(1-t[...,None])+G*t[...,None]).astype(np.uint8),a*(1-t)+A*t)
    del K[18] # اليد مغبشة بأثر الضربة
def build(F,name,cols,fix=None):
    K=[key(f) for f in F];fix and fix(K);U=np.max([a for _,a in K],0)>.3;ys,xs=np.nonzero(U);x0,x1,y0,y1=xs.min()-6,xs.max()+7,ys.min()-6,ys.max()+7
    s=.46;cw,ch=round((x1-x0)*s),round((y1-y0)*s);rows=-(-len(K)//cols);o=Image.new('RGBA',(cw*cols,ch*rows))
    for i,(g,a) in enumerate(K):
        p=np.dstack([g*a[...,None],a*255])[y0:y1,x0:x1].astype(np.float32);p=cv2.resize(p,(cw,ch),interpolation=cv2.INTER_AREA);A=p[...,3:]/255;p[...,:3]/=np.maximum(A,.004)
        p[...,:3]=255*(p[...,:3].clip(0,255)/255)**.74 # أفتح شوي عشان يبان على أرض الكهف
        o.paste(Image.fromarray(p.clip(0,255).astype(np.uint8)),(i%cols*cw,i//cols*ch))
    o.save(R+name+'.webp',quality=84,method=6);m=dict(n=len(K),c=cols,cw=cw,ch=ch,x=round((x0-640)/520,4),y=round((y0-672)/520,4),w=round((x1-x0)/520,4),h=round((y1-y0)/520,4));print(name,m,o.size,os.path.getsize(R+name+'.webp')//1024,'KB');return m
A=rd('waqfa.mp4');B=rd('hujoom.mp4')
g=lambda f:f[100:700,350:900].astype(int);print('بداية/نهاية',[round(float(np.abs(g(A[0])-g(A[j])).mean()),2) for j in(120,228,232,236,239)],[round(float(np.abs(g(B[0])-g(B[j])).mean()),2) for j in(20,24,110,116,120,124)])
build(A[::3],'ghoul_i',10);build(B[24:118:2],'ghoul_a',8,fixA)
