import cv2,numpy as np
from scipy import ndimage as nd
R={n:cv2.imread(f'raw_{n}.png') for n in 'ABCD'}
def obj(n,x0,y0,x1,y1,pad=6,t0=18,t1=45,name=None,hole=True):
    im=R[n];c=im[y0-pad:y1+pad,x0-pad:x1+pad].astype(np.float32)
    ring=np.concatenate([c[:pad].reshape(-1,3),c[-pad:].reshape(-1,3),c[:,:pad].reshape(-1,3),c[:,-pad:].reshape(-1,3)])
    bg=np.median(ring,0);d=np.sqrt(((c-bg)**2).sum(2))
    a=np.clip((d-t0)/(t1-t0),0,1)
    m=a>0.5;lab,k=nd.label(m)
    if k:
        sz=nd.sum(m,lab,range(1,k+1));keep=lab==(1+np.argmax(sz))
        if hole:keep=nd.binary_fill_holes(keep)
        keep=nd.binary_dilation(keep,iterations=2)
        a=np.where(keep,np.maximum(a,nd.binary_erosion(keep,iterations=3)*1.0),0)
    a=cv2.GaussianBlur(a,(3,3),0)
    out=np.dstack([c.astype(np.uint8),(a*255).astype(np.uint8)])
    ys,xs=np.nonzero(a>0.05);out=out[ys.min():ys.max()+1,xs.min():xs.max()+1]
    if name:cv2.imwrite('out/'+name+'.png',out)
    return out
