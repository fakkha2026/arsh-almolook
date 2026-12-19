# توسعة خريطة كلاش: حلقة مربعات حولها (٦×٦ ← ٨×٨). كل خلية ١٠٢٤ بكسل بمقياس خريطة ٦k.
import sys, os, json, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
C=1024; OV=96; N=8; F=2048/(C+2*OV)
ORDER=[(i,0) for i in range(1,7)]+[(7,j) for j in range(1,7)]+[(i,7) for i in range(6,0,-1)]+[(0,j) for j in range(6,0,-1)]+[(7,0),(7,7),(0,7),(0,0)]
def box(n):
    i,j=ORDER[n-1]; return (max(0,i*C-OV),max(0,j*C-OV),min(N*C,(i+1)*C+OV),min(N*C,(j+1)*C+OV))
MAP=None
def mapimg():
    global MAP
    if MAP is None: MAP=Image.open('../sq36/kharita_kamla_6k.jpg').convert('RGB')
    return MAP
def ramp(h,w,ox,oy,bx0,by0,bx1,by1,edge_full):
    # وزن: ١ داخل، ينزل لصفر عند حافة الصندوق خلال OV*2 (إلا الحواف اللي على طرف العالم)
    ys=np.arange(oy,oy+h)[:,None]; xs=np.arange(ox,ox+w)[None,:]
    def side(d,full): return np.ones_like(d,dtype=np.float32) if full else np.clip(d/(2*OV),0,1).astype(np.float32)
    wx=np.minimum(side(xs-bx0,bx0==0 and edge_full),side(bx1-xs,bx1==N*C and edge_full))
    wy=np.minimum(side(ys-by0,by0==0 and edge_full),side(by1-ys,by1==N*C and edge_full))
    return np.minimum(wx,wy)
def compose(r,done):
    x0,y0,x1,y1=r; w,h=x1-x0,y1-y0
    acc=np.zeros((h,w,3),np.float32); ws=np.zeros((h,w),np.float32)
    # الخريطة الأصلية بالنص (١٠٢٤..٧١٦٨)
    mx0,my0,mx1,my1=C,C,7*C,7*C
    ix0,iy0,ix1,iy1=max(x0,mx0),max(y0,my0),min(x1,mx1),min(y1,my1)
    if ix0<ix1 and iy0<iy1:
        a=np.asarray(mapimg().crop((ix0-C,iy0-C,ix1-C,iy1-C)),np.float32)
        ys=np.arange(iy0,iy1)[:,None]; xs=np.arange(ix0,ix1)[None,:]
        d=np.minimum(np.minimum(xs-mx0,mx1-xs),np.minimum(ys-my0,my1-ys))
        wm=np.clip(d/OV,0,1).astype(np.float32)*(10 if done else 10)
        acc[iy0-y0:iy1-y0,ix0-x0:ix1-x0]+=a*wm[...,None]; ws[iy0-y0:iy1-y0,ix0-x0:ix1-x0]+=wm
    for n in done:
        b=box(n); ix0,iy0,ix1,iy1=max(x0,b[0]),max(y0,b[1]),min(x1,b[2]),min(y1,b[3])
        if ix0>=ix1 or iy0>=iy1: continue
        g=Image.open(f'gemini/r{n:02d}.jpg').convert('RGB').resize((b[2]-b[0],b[3]-b[1]),Image.LANCZOS)
        a=np.asarray(g.crop((ix0-b[0],iy0-b[1],ix1-b[0],iy1-b[1])),np.float32)
        wr=ramp(iy1-iy0,ix1-ix0,ix0,iy0,*b,True)
        acc[iy0-y0:iy1-y0,ix0-x0:ix1-x0]+=a*wr[...,None]; ws[iy0-y0:iy1-y0,ix0-x0:ix1-x0]+=wr
    return acc,ws
def done_list(): return [n for n in range(1,29) if os.path.exists(f'gemini/r{n:02d}.jpg')]
def build(n):
    b=box(n); acc,ws=compose(b,done_list())
    out=np.full(acc.shape,255,np.float32); m=ws>0.02
    out[m]=acc[m]/ws[m][:,None]
    im=Image.fromarray(out.clip(0,255).astype(np.uint8))
    W,H=round((b[2]-b[0])*F),round((b[3]-b[1])*F)
    im.resize((W,H),Image.LANCZOS).save(f'input/madkhal_r{n:02d}.jpg',quality=92); print(n,ORDER[n-1],(W,H),round(m.mean(),3))
def full(out,scale=0.25):
    S=N*C
    # نسخة مصغرة بدون ذاكرة كبيرة: نركب بلوكات
    T=1024; res=Image.new('RGB',(int(S*scale),int(S*scale)),'white')
    for by in range(0,S,T):
        for bx in range(0,S,T):
            acc,ws=compose((bx,by,bx+T,by+T),done_list()); o=np.full(acc.shape,255,np.float32); m=ws>0.02; o[m]=acc[m]/ws[m][:,None]
            res.paste(Image.fromarray(o.clip(0,255).astype(np.uint8)).resize((int(T*scale),int(T*scale)),Image.LANCZOS),(int(bx*scale),int(by*scale)))
    res.save(out,quality=90)
if __name__=='__main__':
    if sys.argv[1]=='build': build(int(sys.argv[2]))
    elif sys.argv[1]=='full': full(sys.argv[2],float(sys.argv[3]) if len(sys.argv)>3 else .25)
