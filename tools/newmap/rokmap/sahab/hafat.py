# حافة الخريطة المتعرجة: يحسب من الخريطة المرسومة كم ينشال من عشب الطرف (١–٧ وحدات) بين الجبال، والصخر المقصوص عند الحد تتنعم حافته بس (أقل من ٣٫٤ وحدة). الناتج sahab_h.webp: ٤ صفوف (فوق، تحت، يسار، يمين)، ٤ بكسل لكل وحدة، عمق ١٢ وحدة
import os,numpy as np,cv2
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..')+'/';M=np.load('/tmp/mosaic.npy',mmap_mode='r');n=M.shape[0];s=n/1000;d=int(14*s);DP=48;rng=np.random.default_rng(5);out=[];tot=[]
for nm,b in [('فوق',M[:d]),('تحت',M[n-d:][::-1]),('يسار',M[:,:d].transpose(1,0,2)),('يمين',M[:,n-d:][:,::-1].transpose(1,0,2))]:
  I=cv2.resize(np.ascontiguousarray(b),(4000,56),interpolation=cv2.INTER_AREA);h=cv2.cvtColor(I,cv2.COLOR_RGB2HSV)
  rk=((h[...,1]<92)&(h[...,2]>45)).astype(np.uint8);rk=cv2.morphologyEx(cv2.morphologyEx(rk,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)),cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));rk=cv2.dilate(rk,np.ones((5,5),np.uint8))
  z=lambda q:(lambda v:v/np.abs(v).max())(cv2.GaussianBlur(rng.standard_normal((1,4000)).astype(np.float32),(0,0),q)[0])
  want=(3.6+z(34)*2.6+z(10)*1.3+z(4)*.5).clip(1.0,7.2)*4                                # العمق المطلوب
  first=np.where(rk.any(0),rk.argmax(0),99);rim=(1.7+z(20)*1.3+z(7)*.8+z(3)*.4).clip(.4,3.4)*4   # الصخر المقصوص عند الحد: تنعيم آخر الحافة بس
  dep=np.maximum(np.minimum(want,np.maximum(first-1.5,0)),rim);dep=cv2.GaussianBlur(dep.astype(np.float32)[None],(0,0),1.5)[0]
  y=np.arange(DP)[:,None]+.5;a=np.clip((dep[None]-y)/6+.5,0,1);a=a*a*(3-2*a);a=cv2.GaussianBlur(a.astype(np.float32),(0,0),.8);out.append(a);tot.append((nm,round(float((dep/4).mean()),2),'صخر على الحد %',round(float((first<2).mean()*100))))
A=(np.vstack(out)*255).astype(np.uint8);im=np.dstack([np.full_like(A,255)]*3+[A]);cv2.imwrite(R+'sahab_h.webp',im,[cv2.IMWRITE_WEBP_QUALITY,90]);print(tot,im.shape)
