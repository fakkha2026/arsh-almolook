import cv2,numpy as np
LT=np.array([236,234,232],np.float32)  # BGR light
def rgba(im):
  f=im.astype(np.float32);L=f.max(2)
  a=np.clip((L-15)/175,0,1)**0.6;a=cv2.GaussianBlur(a,(0,0),1.2)
  col=np.clip(f/np.maximum(a[...,None],0.2),0,255)*0.8+np.array([247,248,250])*0.2
  g=col.mean(2,keepdims=True);col=g*np.array([1.03,1.0,0.98])*0.6+col*0.4
  k=np.clip(a/0.7,0,1)[...,None];col=col*k+LT*(1-k)
  return np.dstack([np.clip(col,0,255),a*255]).astype(np.uint8)
def feather(im,fx,fy):
  im=im.astype(np.float32);h,w=im.shape[:2]
  rx=np.clip(np.minimum(np.arange(w),w-1-np.arange(w))/(w*fx),0,1) if fx else np.ones(w)
  ry=np.clip(np.minimum(np.arange(h),h-1-np.arange(h))/(h*fy),0,1) if fy else np.ones(h)
  im[...,3]*=np.outer(ry,rx);return im.astype(np.uint8)
s=cv2.imread('strip.png');h,w=s.shape[:2]
s=cv2.warpAffine(s,cv2.getRotationMatrix2D((w/2,h/2),-4.6,1.0),(w,h),borderValue=(0,0,0))[330:1200,40:2530]
R=rgba(s).astype(np.float32);O=420;W=R.shape[1];t=np.linspace(0,1,O)[None,:,None]
R[:, :O]=R[:, :O]*t+R[:, W-O:]*(1-t);R=R[:, :W-O]
R=cv2.resize(R.astype(np.uint8),(1600,int(R.shape[0]*1600/R.shape[1])),interpolation=cv2.INTER_AREA)
cv2.imwrite('cl_strip.webp',feather(R,.12,0),[cv2.IMWRITE_WEBP_QUALITY,88])
c=cv2.resize(rgba(cv2.imread('corner.png')),(1280,720),interpolation=cv2.INTER_AREA);cv2.imwrite('cl_corner.webp',feather(c,.08,.08),[cv2.IMWRITE_WEBP_QUALITY,88])
A=rgba(cv2.imread('puffs.png'));m=cv2.dilate((A[...,3]>20).astype(np.uint8),np.ones((25,25)))
n,l,st,_=cv2.connectedComponentsWithStats(m);k=0
for i in range(1,n):
  x,y,w2,h2,ar=st[i]
  if ar<20000:continue
  pad=10;x0,y0=max(0,x-pad),max(0,y-pad);cut=A[y0:y+h2+pad,x0:x+w2+pad].copy();cut[...,3]=cut[...,3]*(l[y0:y+h2+pad,x0:x+w2+pad]==i)
  sc=min(1,512/max(cut.shape[:2]));cut=cv2.resize(cut,(int(cut.shape[1]*sc),int(cut.shape[0]*sc)),interpolation=cv2.INTER_AREA)
  k+=1;cv2.imwrite(f'cl_p{k}.webp',cut,[cv2.IMWRITE_WEBP_QUALITY,88])
