import cv2,numpy as np,json,torch,sys
R=json.load(open('r.json'));L=torch.jit.load('m/lama.pt',map_location='cpu').eval()
def red(im):
    b,g,r=[im[...,i].astype(int) for i in range(3)]
    core=(r>140)&(r<215)&(g<48)&(b<40)&(r-g>115)
    n,l,st,_=cv2.connectedComponentsWithStats(core.astype(np.uint8),connectivity=8)
    k=np.zeros(core.shape,np.uint8)
    for i in range(1,n):
        if st[i,4]>60: k[l==i]=1
    return k
P=40;out={}
for f in sorted({v[0] for v in R.values()}):
    im=cv2.imread(f);m=red(im);m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)));cv2.imwrite('mask_'+f[-18:-10]+'.png',m*255)
    out[f]=(im,m)
for n,(f,x0,y0,x1,y1) in R.items():
    im,m=out[f];H,W=m.shape
    a,b,c,d=max(0,x0-P),max(0,y0-P),min(W,x1+P),min(H,y1+P)
    c-=(c-a)%8;d-=(d-b)%8
    i=im[b:d,a:c];k=m[b:d,a:c].copy()
    t=torch.from_numpy(i[...,::-1].copy()).permute(2,0,1)[None].float()/255
    with torch.no_grad(): o=L(t,torch.from_numpy(k)[None,None].float())[0].permute(1,2,0).numpy()
    o=(o*255).clip(0,255).astype(np.uint8)[...,::-1]
    r=np.where(k[...,None]>0,o,i)[y0-b:y1-b,x0-a:x1-a];cv2.imwrite(f'c_{n}.png',r);print(n,r.shape,int(k.sum()))
S=np.zeros((1600,1600,3),np.uint8)
for i,n in enumerate(R):
    c=cv2.imread(f'c_{n}.png');s=395/max(c.shape[:2]);c=cv2.resize(c,None,fx=s,fy=s);S[i//4*400:i//4*400+c.shape[0],i%4*400:i%4*400+c.shape[1]]=c
cv2.imwrite('s.png',S)
