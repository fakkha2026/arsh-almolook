import sys,numpy as np,cv2
src,dst=sys.argv[1],sys.argv[2];seed=int(sys.argv[3]) if len(sys.argv)>3 else 1
im=cv2.imread(src).astype(np.float32);b=max(3,im.shape[0]//256);im=im[b:-b,b:-b]
im=cv2.resize(im,(2048,2048),interpolation=cv2.INTER_LANCZOS4)
if cv2.imread(src).shape[0]<2048:
  bl=cv2.GaussianBlur(im,(0,0),1.2);im=np.clip(im+(im-bl)*.6,0,255)
N=2048
low=cv2.GaussianBlur(im,(0,0),120,borderType=cv2.BORDER_REFLECT);im=np.clip(im-low+im.reshape(-1,3).mean(0),0,255)
rs=np.random.RandomState(seed)
def pass1(a,axis):
  r=np.roll(a,N//2,axis=axis)
  t=np.abs(np.arange(N)-N/2)/(N/2)
  nz=cv2.GaussianBlur(rs.rand(N,N).astype(np.float32),(0,0),25);nz=(nz-nz.min())/(nz.max()-nz.min())
  T=t[None,:] if axis==1 else t[:,None]
  w=np.clip((0.85-(T+(nz-.5)*.25))/0.15,0,1)[...,None]
  return a*w+r*(1-w)
out=pass1(pass1(im,1),0)
cv2.imwrite(dst,out.astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,92])
d1=np.abs(np.diff(out,axis=1)).mean((0,2));d0=np.abs(np.diff(out,axis=0)).mean((1,2))
wrapx=np.abs(out[:,0]-out[:,-1]).mean();wrapy=np.abs(out[0]-out[-1]).mean()
print(dst,'max col',d1.argmax(),round(d1.max(),1),'med',round(np.median(d1),1),'max row',d0.argmax(),round(d0.max(),1),'wrap',round(wrapx,1),round(wrapy,1))
