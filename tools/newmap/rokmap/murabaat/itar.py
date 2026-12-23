# إطار الخريطة: الهامش المرسوم برا الحد (٢٠ وحدة) من صور جيمني الأصلية rNN.jpg، عشان جبال الأطراف تكتمل. الناتج itar.webp: ١٦ شريط (٤ لكل ضلع: فوق، تحت، يسار، يمين)
import os,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__))+'/';R=os.path.abspath(D+'../../../..')+'/'
SZ=2048;a=int(SZ*.12/1.24);b=int(SZ*1.12/1.24);step=b-a;BW=int(step*.09);IN=12;PX=7;DP=(a+IN)/step*1000/6   # العمق بوحدة الخريطة
im={n:cv2.resize(cv2.imread(D+f'r{n:02d}.jpg'),(SZ,SZ),interpolation=cv2.INTER_LANCZOS4).astype(np.float32) for n in range(1,37) if (n-1)%6 in(0,5) or (n-1)//6 in(0,5)}
# كل ضلع نحوّله لاتجاه واحد: الصفوف = العمق من برا (٠) لجوا، الأعمدة = على طول الضلع
view=[lambda I:I,lambda I:I[::-1],lambda I:I.transpose(1,0,2),lambda I:I[:,::-1].transpose(1,0,2)]
sq=[[1+i for i in range(6)],[31+i for i in range(6)],[1+6*j for j in range(6)],[6+6*j for j in range(6)]]
ramp=np.clip(1-np.arange(step)/BW,0,1)*.5;rows=[]
for v,S in zip(view,sq):
  P=[v(im[n])[:a+IN] for n in S];parts=[P[0][:,:a]]
  for k in range(6):
    c=P[k][:,a:b].copy();ac=np.zeros_like(c);w=np.zeros(step,np.float32)
    if k<5:q=P[k+1];s=q[:,:a];r=ramp[::-1][-a:];ac[:,-a:]+=s*r[None,:,None];w[-a:]+=r        # هامش الجار اليمين
    if k>0:q=P[k-1];s=q[:,b:b+a];r=ramp[:s.shape[1]];ac[:,:len(r)]+=s*r[None,:,None];w[:len(r)]+=r
    parts.append(c*(1-w[None,:,None])+ac)
  parts.append(P[5][:,b:b+a]);L=np.hstack(parts)
  W4=int(round((1000+2*a/step*1000/6)*PX/4))*4;L=cv2.resize(L,(W4,int(round(DP*PX))),interpolation=cv2.INTER_AREA);rows.append(L)
H=rows[0].shape[0];w=rows[0].shape[1]//4;y=(np.arange(H)+.5)/PX;al=np.clip((y-.8)/4.5,0,1);al=al*al*(3-2*al)      # الطرف البعيد يذوب في الأرض اللي وراه
OV=4;A=np.zeros((16*(H+2),w+OV,4),np.uint8)   # كل شريط يتداخل مع اللي بعده ٤ بكسل
for s,L in enumerate(rows):
  # شريط يتلاشى عند الزوايا برضو
  x=(np.arange(w*4)+.5)/PX;e=np.minimum(x,w*4/PX-x);ea=np.clip((e-.8)/4.5,0,1);ea=ea*ea*(3-2*ea);m=np.minimum(al[:,None],ea[None])
  for k in range(4):o=(s*4+k)*(H+2);n=min(w+OV,w*4-k*w);A[o:o+H,:n,:3]=L[:,k*w:k*w+n].clip(0,255);A[o:o+H,:n,3]=m[:,k*w:k*w+n]*255
cv2.imwrite(R+'itar.webp',A,[cv2.IMWRITE_WEBP_QUALITY,84]);print('itar',A.shape,'عرض',w,'ارتفاع',H,'هامش',a/step*1000/6,'جوا',IN/step*1000/6)
