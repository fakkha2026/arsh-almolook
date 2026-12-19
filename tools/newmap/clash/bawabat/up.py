import sys, torch, numpy as np
from spandrel import ModelLoader
from PIL import Image
torch.set_num_threads(2)
m=ModelLoader().load_from_file('x4.pth').model.eval()
def up(im,T=256,O=16):
    a=np.asarray(im.convert('RGB'),np.float32)/255; H,W,_=a.shape
    out=np.zeros((H*4,W*4,3),np.float32); wt=np.zeros((H*4,W*4,1),np.float32)
    for y in range(0,H,T-2*O):
        for x in range(0,W,T-2*O):
            y0,x0=max(0,min(y,H-T)),max(0,min(x,W-T)); t=a[y0:y0+T,x0:x0+T]
            with torch.no_grad(): r=m(torch.from_numpy(t).permute(2,0,1)[None]).clamp(0,1)[0].permute(1,2,0).numpy()
            h,w=t.shape[:2]; yy=np.minimum(np.arange(h*4),np.arange(h*4)[::-1])[:,None]; xx=np.minimum(np.arange(w*4),np.arange(w*4)[::-1])[None]
            f=np.clip(np.minimum(yy,xx)/(O*4),0.01,1)[...,None]
            out[y0*4:(y0+h)*4,x0*4:(x0+w)*4]+=r*f; wt[y0*4:(y0+h)*4,x0*4:(x0+w)*4]+=f
    return Image.fromarray((out/wt*255).clip(0,255).astype(np.uint8))
if __name__=='__main__':
    im=Image.open(sys.argv[1]); 
    if len(sys.argv)>3: im=im.crop(tuple(map(int,sys.argv[3].split(','))))
    up(im).save(sys.argv[2],quality=92)
