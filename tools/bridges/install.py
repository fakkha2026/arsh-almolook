import numpy as np, cv2, json
from PIL import Image
U=6656/1000
WV=json.load(open('tools/water/wv_boxes.json'))
J=[('tools/bridges/ahjar_1.png',20,588),('tools/bridges/ahjar_2.png',1600,2338)]
def lw(f): return cv2.cvtColor(np.asarray(Image.open(f).convert('RGB')),cv2.COLOR_RGB2BGR)
def sw(f,a): Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGR2RGB)).save(f,'WEBP',quality=92,method=4)
def region(prefix,n,tile,scale,x,y,size,N,M,touched):
    X0,Y0,S=int(round(x*scale)),int(round(y*scale)),int(round(size*scale))
    Nr=cv2.resize(N,(S,S),interpolation=cv2.INTER_AREA).astype(np.float32)
    Mr=cv2.resize(M,(S,S))[...,None]
    for i in range(X0//tile,(X0+S-1)//tile+1):
      for j in range(Y0//tile,(Y0+S-1)//tile+1):
        f=f'{prefix}{i}_{j}.webp'; t=lw(f).astype(np.float32)
        ax0,ay0=max(X0,i*tile),max(Y0,j*tile); ax1,ay1=min(X0+S,(i+1)*tile),min(Y0+S,(j+1)*tile)
        sub=Mr[ay0-Y0:ay1-Y0,ax0-X0:ax1-X0]
        if sub.max()<0.01: continue
        T=t[ay0-j*tile:ay1-j*tile,ax0-i*tile:ax1-i*tile]
        t[ay0-j*tile:ay1-j*tile,ax0-i*tile:ax1-i*tile]=T*(1-sub)+Nr[ay0-Y0:ay1-Y0,ax0-X0:ax1-X0]*sub
        sw(f,np.clip(t,0,255).astype(np.uint8)); touched.add(f)
touched=set()
for f,x,y in J:
    N=lw(f)
    # old crop from gmt tiles
    O=np.zeros((1024,1024,3),np.uint8)
    for yy in range(1024):
        pass
    big=np.zeros((6656,6656,3),np.uint8) if False else None
    Oc=np.zeros((1024,1024,3),np.uint8)
    for i in range(x//832,(x+1023)//832+1):
      for j in range(y//832,(y+1023)//832+1):
        t=lw(f'gmt_{i}_{j}.webp')
        ax0,ay0=max(x,i*832),max(y,j*832); ax1,ay1=min(x+1024,(i+1)*832),min(y+1024,(j+1)*832)
        Oc[ay0-y:ay1-y,ax0-x:ax1-x]=t[ay0-j*832:ay1-j*832,ax0-i*832:ax1-i*832]
    N1=cv2.resize(N,(1024,1024),interpolation=cv2.INTER_AREA)
    d=cv2.GaussianBlur(np.abs(Oc.astype(np.float32)-N1).mean(2),(0,0),6)
    hard=(d>15).astype(np.uint8)
    n,l,st,_=cv2.connectedComponentsWithStats(hard); keep=np.zeros_like(hard)
    for k in range(1,n):
        if st[k,4]>2000: keep[l==k]=1
    hard=cv2.dilate(keep,np.ones((41,41),np.uint8))
    M=cv2.GaussianBlur(hard.astype(np.float32),(0,0),8)
    print(f,'mask px',int(hard.sum()))
    region('gmu_',16,832,2,x,y,1024,N,M,touched)
    region('gmt_',8,832,1,x,y,1024,N,M,touched)
    # gm_2
    g=lw('gm_2.webp').astype(np.float32); sc=2048/6656
    X0,Y0,S=int(round(x*sc)),int(round(y*sc)),int(round(1024*sc))
    Nr=cv2.resize(N,(S,S),interpolation=cv2.INTER_AREA); Mr=cv2.resize(M,(S,S))[...,None]
    g[Y0:Y0+S,X0:X0+S]=g[Y0:Y0+S,X0:X0+S]*(1-Mr)+Nr*Mr; sw('gm_2.webp',np.clip(g,0,255).astype(np.uint8)); touched.add('gm_2.webp')
    # video masks: remove stones area
    H=cv2.dilate(hard,np.ones((15,15),np.uint8)).astype(np.float32)
    bx0,by0=x/U,y/U; bs=1024/U
    for k,(a0,b0,a1,b1) in WV.items():
        if a1<bx0 or a0>bx0+bs or b1<by0 or b0>by0+bs: continue
        im=np.asarray(Image.open(f'wv_{k}m.png').convert('RGBA')).copy(); h,w=im.shape[:2]
        # for each mask pixel, map to crop coords
        xs=(a0+(np.arange(w)+.5)/w*(a1-a0)-bx0)/bs*1024; ys=(b0+(np.arange(h)+.5)/h*(b1-b0)-by0)/bs*1024
        mx,my=np.meshgrid(xs,ys); v=cv2.remap(H,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_LINEAR,borderValue=0)
        before=int((im[...,3]>0).sum())
        im[...,3]=(im[...,3]*(1-np.clip(v,0,1))).astype(np.uint8)
        print(k,'alpha px',before,'->',int((im[...,3]>0).sum()))
        Image.fromarray(im).save(f'wv_{k}m.png'); touched.add(f'wv_{k}m.png')
print(sorted(touched))
