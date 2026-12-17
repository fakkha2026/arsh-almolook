import cv2,numpy as np,json
from PIL import Image
R='/home/claude/arsh-almolook/'
U={'es':'2e863166','mn':'85fafd2a','vk':'bf8f9e5c','fr':'be01b2a9','ar':'5b63d3ff'}
L=json.load(open('sheets.json'))
rep=[]
for civ,u in U.items():
  sh=cv2.resize(cv2.imread(f'/mnt/user-data/uploads/{u}-image.png'),(2048,2048),interpolation=cv2.INTER_AREA)
  for st in ['1','2','3','4b']:
    n,x,y,s=L[civ+st]
    cell=sh[y:y+s,x:x+s]
    orig=np.array(Image.open(R+f'mkn_{civ}{st}.webp').convert('RGBA'))
    H,W=orig.shape[:2];S=1024;sc=min(S*.86/W,S*.86/H);w2,h2=int(W*sc),int(H*sc);ox,oy=(S-w2)//2,(S-h2)//2
    k=s/1024
    # region in cell
    X0,Y0,X1,Y1=ox*k,oy*k,(ox+w2)*k,(oy+h2)*k
    M=cv2.getAffineTransform(np.float32([[0,0],[W,0],[0,H]]),np.float32([[X0,Y0],[X1,Y0],[X0,Y1]]))
    # warp cell back to original size
    Minv=cv2.invertAffineTransform(M)
    night=cv2.warpAffine(cell,Minv,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    a=orig[...,3].astype(np.float32)/255
    # alignment check: gemini silhouette vs orig
    b,g,r=[night[...,i].astype(np.int32) for i in range(3)]
    pinkmask=((r>180)&(b>180)&(g<110)).astype(np.float32)
    sil=1-pinkmask
    iou=((sil>0.5)&(a>0.5)).sum()/max(1,((sil>0.5)|(a>0.5)).sum())
    # shift via phase corr on silhouettes
    sh_,_=cv2.phaseCorrelate(a.astype(np.float32),sil.astype(np.float32))
    # despill
    ex=np.clip(np.minimum(r,b)-g,0,None)
    r2=r-ex;b2=b-ex
    out=np.dstack([np.clip(r2,0,255),np.clip(g,0,255),np.clip(b2,0,255),orig[...,3]]).astype(np.uint8)
    # where pink inside orig alpha (gemini shape smaller): fill from orig darkened
    hole=(pinkmask>0)&(a>0.3)
    dark=(orig[...,:3].astype(np.float32)*np.array([.45,.5,.7])).astype(np.uint8)
    out[...,:3][hole]=dark[hole]
    Image.fromarray(out).save(f'mknn_{civ}{st}.webp',quality=92,method=4)
    rep.append((civ+st,round(float(iou),3),[round(v,1) for v in sh_],int(hole.sum())))
for r_ in rep:print(r_)
