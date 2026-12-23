# إطار الخريطة: الهامش المرسوم برا الحد (٢٠ وحدة) من صور جيمني الأصلية rNN.jpg، عشان جبال الأطراف تكتمل. الناتج itar.webp: ١٦ شريط (٤ لكل ضلع: فوق، تحت، يسار، يمين)
import os,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__))+'/';R=os.path.abspath(D+'../../../..')+'/'
SZ=2048;a=int(SZ*.12/1.24);b=int(SZ*1.12/1.24);step=b-a;BW=int(step*.09);IN=12;PX=7;DP=(a+IN)/step*1000/6   # العمق بوحدة الخريطة
X=cv2.cvtColor(np.load('/tmp/mosaic_ext.npy'),cv2.COLOR_RGB2BGR)   # من wasl.py، نفس وصلات الخريطة
# كل ضلع نحوّله لاتجاه واحد: الصفوف = العمق من برا (٠) لجوا، الأعمدة = على طول الضلع
view=[lambda I:I,lambda I:I[::-1],lambda I:I.transpose(1,0,2),lambda I:I[:,::-1].transpose(1,0,2)]
rows=[]
for v in view:
  L=v(X)[:a+IN,:2*a+6*step].astype(np.float32)
  W4=int(round((1000+2*a/step*1000/6)*PX/4))*4;L=cv2.resize(L,(W4,int(round(DP*PX))),interpolation=cv2.INTER_AREA);rows.append(L)
H=rows[0].shape[0];w=rows[0].shape[1]//4;y=(np.arange(H)+.5)/PX;al=np.clip((y-.8)/4.5,0,1);al=al*al*(3-2*al)      # الطرف البعيد يذوب في الأرض اللي وراه
OV=4;A=np.zeros((16*(H+2),w+OV,4),np.uint8)   # كل شريط يتداخل مع اللي بعده ٤ بكسل
for s,L in enumerate(rows):
  # شريط يتلاشى عند الزوايا برضو
  x=(np.arange(w*4)+.5)/PX;e=np.minimum(x,w*4/PX-x);ea=np.clip((e-.8)/4.5,0,1);ea=ea*ea*(3-2*ea);m=np.minimum(al[:,None],ea[None])
  for k in range(4):o=(s*4+k)*(H+2);n=min(w+OV,w*4-k*w);A[o:o+H,:n,:3]=L[:,k*w:k*w+n].clip(0,255);A[o:o+H,:n,3]=m[:,k*w:k*w+n]*255
cv2.imwrite(R+'itar.webp',A,[cv2.IMWRITE_WEBP_QUALITY,84]);print('itar',A.shape,'عرض',w,'ارتفاع',H,'هامش',a/step*1000/6,'جوا',IN/step*1000/6)
