import numpy as np, cv2
from PIL import Image
im=np.asarray(Image.open('src.jpg').convert('RGB')).astype(np.float32)
H,W=im.shape[:2];cw,ch=W//4,H//3
bg=np.array([253,3,251],np.float32)
R,G,B=im[...,0],im[...,1],im[...,2]
m=np.minimum(R,B)-G
a=np.clip(1-(m-40)/(200-40),0,1);d=np.linalg.norm(im-bg,axis=2);a[d<40]=0
cand=((m>60)).astype(np.uint8)
n,lab=cv2.connectedComponents(cand,connectivity=8)
border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))
for i in range(1,4):border|=set(np.unique(lab[:,i*W//4-2:i*W//4+2]))
for j in range(1,3):border|=set(np.unique(lab[j*H//3-2:j*H//3+2]))
border.discard(0)
bgm=np.isin(lab,list(border)).astype(np.uint8)
band=cv2.dilate(bgm,np.ones((5,5),np.uint8))
a=np.where(bgm==1,np.minimum(a,0.0+a*(d>=40)),np.where(band==1,a,1.0)).astype(np.float32)
a[bgm==1]=np.where(d[bgm==1]<60,0,a[bgm==1])
a3=a[...,None];col=np.clip((im-(1-a3)*bg)/np.maximum(a3,1e-3),0,255)
spill=np.clip(np.minimum(col[...,0],col[...,2])-col[...,1]-60,0,None)*(1-a);col[...,0]-=spill;col[...,2]-=spill
rgba=np.dstack([np.clip(col,0,255),a*255]).astype(np.uint8)
def tint(rgb,kind):
  hsv=cv2.cvtColor(rgb,cv2.COLOR_RGB2HSV_FULL).astype(np.float32)  # H 0-255
  h,s,v=hsv[...,0]*360/255,hsv[...,1]/255,hsv[...,2]/255
  gold=((h>=30)&(h<=62)&(s>0.42)).astype(np.float32)
  gold=cv2.GaussianBlur(gold,(0,0),1.0)
  out=rgb.astype(np.float32)/255
  lum=(0.3*out[...,0]+0.59*out[...,1]+0.11*out[...,2])
  if kind=='s':
    t=np.stack([lum*1.08+0.04,lum*1.12+0.06,lum*1.2+0.09],-1)
  else:
    t=np.stack([lum*1.25+0.08,lum*0.82+0.02,lum*0.5],-1)
  t=np.clip(t,0,1)
  g=gold[...,None]
  return (np.clip(out*(1-g)+t*g,0,1)*255).astype(np.uint8)
for i in range(12):
  x,y=(i%4)*cw,(i//4)*ch
  c=rgba[y:y+ch,x:x+cw]
  ys,xs=np.where(c[...,3]>8);x0,x1,y0,y1=xs.min()-4,xs.max()+5,ys.min()-4,ys.max()+5
  c=c[max(0,y0):y1,max(0,x0):x1]
  for kind in ['g','s','b']:
    rgb=c[...,:3] if kind=='g' else tint(c[...,:3].copy(),kind)
    im2=Image.fromarray(np.dstack([rgb,c[...,3]]),'RGBA')
    im2.thumbnail((200,200),Image.LANCZOS)
    im2.save(f'tr{i+1}_{kind}.png')
print('done')
