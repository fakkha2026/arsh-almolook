# ٢٦ ديسمبر: القلعة الأساسية بحلقة عشب — تنظيف الوردي + مطابقة عشب الخريطة + تذويب الطرف. الناتج qs_asas{1,2,3}g.webp
import cv2,numpy as np,os,sys
from PIL import Image
from scipy import ndimage as nd
D=os.path.dirname(os.path.abspath(__file__))+'/';R=D+'../../'
TG=np.array([float(v) for v in sys.argv[1].split(',')]) if len(sys.argv)>1 else np.array([90,150,110.])
K=2048/1932
X0,X1,Y1=[round(v*K) for v in (80,1850,1850)]          # نفس القص للثلاث عشان الحجم والمكان واحد
POLY=(np.array([[305,1180],[312,1425],[390,1440],[655,1525],[830,1580],[900,1612],[1170,1705],[1232,1680],[1632,1395],[1640,1180],[1640,0],[305,0]])*K).astype(np.int32)
def sm(x):x=np.clip(x,0,1);return x*x*(3-2*x)
for i,n in ((1,1),(10,2),(20,3)):
  a=np.array(Image.open(f'{D}j{i}.jpg').convert('RGB')).astype(np.float32);H,W=a.shape[:2]
  bg=np.median(np.concatenate([a[:60].reshape(-1,3),a[-60:].reshape(-1,3)]),0)
  d=np.sqrt(((a-bg)**2).sum(2))
  if i==1:                                              # دخان المدخنة ممزوج بالوردي
    y0,y1,x0,x1=[round(v*K) for v in (560,738,1225,1400)];d[y0:y1,x0:x1]=0
  solid=d>100;l,k=nd.label(solid);sz=nd.sum(solid,l,range(1,k+1));solid=l==1+int(np.argmax(sz))
  core=nd.binary_erosion(solid,iterations=5)
  # الخلفية: المتصل بالحد + الفتحات اللي داخل القلعة
  near=nd.distance_transform_edt(~core,return_indices=True)
  idx=near[1];cc=a[idx[0],idx[1]];dc=np.sqrt(((cc-bg)**2).sum(2))
  al=np.where(core,1,np.clip((d-22)/np.maximum(dc*.8-22,30),0,1));al[near[0]>14]=0
  pink=(d<70)&nd.binary_erosion(np.ones_like(solid),iterations=1);al[pink]=np.minimum(al[pink],np.clip((d[pink]-22)/60,0,1))
  e=nd.binary_dilation(al<.98,iterations=4)
  rgb=np.where((e&~core)[...,None],cc,a)
  # أرض العشب
  cas=np.zeros((H,W),np.uint8);cv2.fillPoly(cas,[POLY],1);cas=cas>0
  gr=(~cas)&(al>0)&(np.arange(H)[:,None]>1180*K)
  out=nd.distance_transform_edt(al>.5);inn=nd.distance_transform_edt(~cas)
  t=out/(out+inn+1e-3)
  nz=cv2.GaussianBlur(np.random.RandomState(n).rand(H,W).astype(np.float32),(0,0),14);nz=(nz-nz.mean())/nz.std()
  fade=sm((t+nz*.06-.06)/.72)
  w=gr.astype(np.float32);g=lambda x:cv2.GaussianBlur(x,(0,0),45)
  gs=gr&(out>8);gw=g(gs.astype(np.float32))+1e-4
  lf=np.dstack([g(rgb[...,c]*gs)/gw for c in range(3)])
  u=.92+.08*sm(1-t);h0=cv2.cvtColor(np.clip(rgb,0,255).astype(np.uint8),cv2.COLOR_RGB2HSV);st=cv2.GaussianBlur((h0[...,1]<62).astype(np.float32),(0,0),2);u=(u*(1-st))[...,None]
  rgb=np.where(gr[...,None],rgb+(TG-lf)*u,rgb)
  # العشب داخل السور وحشائش أسفل السور
  hv=cv2.cvtColor(np.clip(rgb,0,255).astype(np.uint8),cv2.COLOR_RGB2HSV);gi=((hv[...,0]>34)&(hv[...,0]<92)&(hv[...,1]>70)&~gr&(np.arange(H)[:,None]>1180*K)).astype(np.float32)
  if gi.sum()>500:
    m=rgb[gi>0].mean(0);rgb=rgb+(TG-m)*(cv2.GaussianBlur(gi,(0,0),1.5))[...,None]
  al=np.where(gr,al*fade,al)
  o=np.dstack([np.clip(rgb,0,255),al*255]).astype(np.uint8)
  ys=np.nonzero(al.max(1)>.1)[0][0];im=Image.fromarray(o,'RGBA').crop((X0,max(0,ys-2),X1,Y1))
  im=im.resize((840,round(840*im.height/im.width)),Image.LANCZOS);im.save(f'{R}qs_asas{n}g.webp',quality=90,method=6);im.save(f'/tmp/q/g{n}.png')
  print(n,bg,im.size)
