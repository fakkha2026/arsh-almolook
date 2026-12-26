# دمج المربعات الـ36: توحيد العشب + قص على أقل خط اختلاف + دمج متعدد الطبقات
import cv2, numpy as np, os
exec(open('damj.py').read().split('def seam')[1].join(['def seam','']) if False else '')
src=open('damj.py').read()
exec(src[src.index('def seam'):src.index('def row')])
def path(n):
    if n==7: return 'jadid/p07d.jpg'
    p=f'jadid/p{n:02d}_t.jpg'
    return p if os.path.exists(p) else f'jadid/p{n:02d}.jpg'
def light(x):
    h=cv2.cvtColor(x,cv2.COLOR_BGR2HSV)
    return ((h[...,0]>27)&(h[...,0]<90)&(h[...,1]>40)&(h[...,2]>135)).astype(np.float32)
def read(p): return cv2.resize(cv2.imread(p),(2048,2048),interpolation=cv2.INTER_LANCZOS4)
ref=read('jadid/p12_t.jpg'); tgt=np.median(cv2.cvtColor(ref,cv2.COLOR_BGR2LAB)[light(ref)>0],axis=0).astype(np.float32)
def load(n):
    x=read(path(n)); m=light(x); lab=cv2.cvtColor(x,cv2.COLOR_BGR2LAB).astype(np.float32)
    sm=cv2.resize(lab*m[...,None],(256,256),interpolation=cv2.INTER_AREA); wm=cv2.resize(m,(256,256),interpolation=cv2.INTER_AREA)
    low=cv2.resize(cv2.GaussianBlur(sm,(0,0),15)/(cv2.GaussianBlur(wm,(0,0),15)[...,None]+1e-6),(2048,2048),interpolation=cv2.INTER_LINEAR)
    h=cv2.cvtColor(x,cv2.COLOR_BGR2HSV)
    g=((h[...,0]>27)&(h[...,0]<90)&(h[...,2]>55)).astype(np.float32)
    lab+=(tgt-low)*cv2.GaussianBlur(g,(0,0),2)[...,None]*0.85
    return cv2.cvtColor(np.clip(lab,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR).astype(np.float32)
def join(out,b):
    ov=out[:,-512:]; p=seam(ov,b[:,:512])
    m=(np.arange(512)[None,:]>p[:,None]).astype(np.float32)
    return np.concatenate([out[:,:-512],blend(ov,b[:,:512],m),b[:,512:]],1)
def join_v(a,b):
    return join(a.transpose(1,0,2).copy(),b.transpose(1,0,2).copy()).transpose(1,0,2).copy()
full=None
for r in range(6):
    row=load(r*6+1)
    for c in range(1,6): row=join(row,load(r*6+c+1).astype(np.float32))
    full=row if full is None else join_v(full,row)
    print('row',r+1,flush=True)
full=np.clip(full,0,255).astype(np.uint8)
exec(open('islah36.py').read())
exec(open('islah_nahr.py').read())
cv2.imwrite('/tmp/map36_full.png',full,[cv2.IMWRITE_PNG_COMPRESSION,1])
cv2.imwrite('/mnt/user-data/outputs/الخريطة الكاملة مبدئيا.jpg',cv2.resize(full,(3600,3600),interpolation=cv2.INTER_AREA),[1,90])
