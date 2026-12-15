import cv2,numpy as np,sys,json
T=832;U=T/62.5
cache={}
def tile(a,b):
    k=(a,b)
    if k not in cache: cache[k]=cv2.imread(f'repo/gmu_{a}_{b}.webp')
    return cache[k]
def crop(x0,y0,x1,y1,order):
    px0,py0,px1,py1=[int(round(v*U)) for v in (x0,y0,x1,y1)]
    out=np.zeros((py1-py0,px1-px0,3),np.uint8)
    for ty in range(py0//T,(py1-1)//T+1):
        for tx in range(px0//T,(px1-1)//T+1):
            im=tile(tx,ty) if order=='xy' else tile(ty,tx)
            sx0=max(px0,tx*T);sx1=min(px1,(tx+1)*T);sy0=max(py0,ty*T);sy1=min(py1,(ty+1)*T)
            out[sy0-py0:sy1-py0,sx0-px0:sx1-px0]=im[sy0-ty*T:sy1-ty*T,sx0-tx*T:sx1-tx*T]
    return out
