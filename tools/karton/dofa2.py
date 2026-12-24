# الدفعة الثانية: ١٢ قائد. تنظيف الوردي (مع التوهج والدخان والرمل الشفاف) + البطاقة والوجه وصورة البداية + شيت خريطة مؤقت
import cv2,numpy as np,math,json,os,sys
from scipy import ndimage as nd
from PIL import Image
U='/mnt/user-data/uploads/'
# ملف، (مركز الوجه س، ص، نص المربع)، أعلى الرأس، القدم — بمقياس ١٩٣٢
F={'frida':('f0367451',(1000,560,335),230,1825),'thorgan':('90810fab',(970,640,310),395,1840),'sarna':('30c43c05',(980,560,390),115,1835),'bulat':('87ee1de8',(970,560,385),185,1815),
'ganzo':('10020b0a',(930,690,340),265,1800),'valentina':('7ebee43b',(990,690,400),295,1825),'pedro':('f8004c6c',(970,610,390),120,1825),'gonzalo':('2e404891',(960,520,360),150,1800),
'bastian':('51364183',(950,540,350),190,1828),'elodie':('c6118526',(945,790,330),330,1822),'reem':('97375fd6',(955,510,340),185,1800),'faris':('32803b4a',(945,520,350),185,1818)}
AR=dict(zip(F,['فريدا','ثورغان','سارنا','بولات','غانزو','فالنتينا','بيدرو','غونزالو','باستيان','إيلودي','ريم','فارس']))
def clean(f,n=''):
  im=cv2.imread(U+f+'-image.jpg').astype(np.float32);bg=np.median(np.concatenate([im[:40].reshape(-1,3),im[-40:].reshape(-1,3)]),0);B,G,R=im[...,0],im[...,1],im[...,2]
  m=np.minimum((R-G)/(bg[2]-bg[1]),(B-G)/(bg[0]-bg[1]));d=np.linalg.norm(im-bg,axis=2)
  core=d<30;lb,k=nd.label(core);sz=np.bincount(lb.ravel());ok=sz>10;ok[0]=False;core=ok[lb]
  # الشفاف (توهج، دخان، رمل): كل لون فيه وردي واضح وموصول بالخلفية
  semi=(m>.34)|core;lb,k=nd.label(semi);ids=np.unique(lb[core]);semi=np.isin(lb,ids[ids>0])
  a=np.ones(m.shape,np.float32);al=np.clip(1-(m-.03)/.94,0,1);a[semi]=al[semi]
  ed=nd.binary_dilation(semi,iterations=4)&~semi;a[ed]=np.clip(1-(m[ed]-.05)/.9,0,1);a[core]=0
  A=a[...,None];c=np.where(A>.02,np.clip((im-bg*(1-A))/np.maximum(A,.02),0,255),0)
  nr=nd.binary_dilation(semi,iterations=9)&(a>0);ex=np.clip(np.minimum(c[...,2],c[...,0])-c[...,1],0,None)*nr;w=nd.distance_transform_edt(~semi);w=np.clip(1-w/9,0,1)
  c[...,0]-=ex*.8*w;c[...,2]-=ex*.45*w*(c[...,2]<c[...,0]+70)
  if n=='reem':# الرمل: وردي مخلوط فيه، يرجع لون رملي
    y=np.arange(a.shape[0])[:,None]/a.shape[0]*1932;z=(y>1335)&(m>.045)&(R>150)&(R>B*1.25);z=nd.binary_dilation(z,iterations=2)&(y>1335)&(R>140)&(R>B*1.15);v=np.maximum(c[...,2],c[...,1]);v=np.clip(v,175,240)
    for ch,k in ((2,1),(1,.80),(0,.50)):c[...,ch]=np.where(z,v*k,c[...,ch])
    a=np.where(z,np.minimum(a,np.clip(1-(m-.03)/.9,0,1)),a)
  if n in('frida','sarna'):# توهج سماوي بدون بنفسجي
    z=semi&(a<.85)&(c[...,0]>c[...,1]*.9);c[...,2]=np.where(z,np.minimum(c[...,2],c[...,1]*.75),c[...,2]);c[...,1]=np.where(z,np.maximum(c[...,1],c[...,0]*.85),c[...,1])
  a[a<.07]=0;al=(a*255).astype(np.uint8);lb,k=nd.label(al>20);sz=np.bincount(lb.ravel());big=sz>1200;big[0]=False;al[~nd.binary_dilation(big[lb],iterations=3)]=0
  return np.dstack([np.clip(c,0,255).astype(np.uint8),al])
if __name__=='__main__':
  os.makedirs('/tmp/out2',exist_ok=True);NA={};V=[]
  for i,(n,(f,(fx,fy,fs),ht,ft)) in enumerate(F.items()):
    o=clean(f,n);k=o.shape[0]/1932;ys,xs=np.where(o[...,3]>60);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    P=Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA));c=P.crop((x0,y0,x1,y1));w,h=c.size
    c.resize((round(w*1000/h),1000),Image.LANCZOS).save(f'lead_{n}.webp',quality=90,method=6)
    q=lambda *b:tuple(int(v*k) for v in b);T=ht-35;H=1060
    P.crop(q(fx-H/3,T,fx+H/3,T+H)).resize((240,360),Image.LANCZOS).save(f'hc_{n}.webp',quality=90,method=6)
    P.crop(q(fx-fs,fy-fs,fx+fs,fy+fs)).resize((192,192),Image.LANCZOS).save(f'lf_{n}.webp',quality=90,method=6)
    s=min(560/h,900/w);r=c.resize((round(w*s),round(h*s)),Image.LANCZOS);b=Image.new('RGBA',(1280,720),(255,0,255,255));b.alpha_composite(r,((1280-r.width)//2,650-r.height));b=b.convert('RGB');b.save(f'/tmp/out2/{i+1:02d}_{AR[n]}.png');b.save(f'tools/karton/bidaya_{n}.png')
    # شيت مؤقت
    z=200/((ft-ht)*k);r=c.resize((round(w*z),round(h*z)),Image.LANCZOS);fxp=round((fx*k-x0)*z);half=max(fxp,r.width-fxp)+34;cw=2*half;ch=r.height+34;S=Image.new('RGBA',(cw*8,ch*3))
    for rr in range(3):
      for j in range(8):
        t=j/8*2*math.pi
        if rr<2:an=3.2*math.sin(t);up=7*abs(math.sin(t));sx=0
        else:g=[0,-7,-11,-4,9,14,8,2][j];an=-g;up=4 if j in(2,3) else 0;sx=g*.9
        L=Image.new('RGBA',(cw,ch));L.alpha_composite(r,(half-fxp,ch-6-r.height));L=L.rotate(an,Image.BICUBIC,center=(cw/2,ch-6));Z=Image.new('RGBA',(cw,ch));Z.paste(L,(round(sx),-round(up)));S.paste(Z,(cw*j,ch*rr))
    S.save(f'n2_L_{n}.webp',quality=86,method=6);NA['L_'+n]=dict(cw=cw,ch=ch,n=8,b=200,r=[8,8,8],f='n2_',v=1)
    Q=Image.new('RGBA',(520,560),(96,150,90,255));Q.paste((235,235,235,255),(0,280,520,560));e=c.copy();e.thumbnail((500,540));Q.alpha_composite(e,((520-e.width)//2,(560-e.height)//2));fc=Image.open(f'lf_{n}.webp').convert('RGBA').resize((150,150));hc=Image.open(f'hc_{n}.webp').convert('RGBA').resize((150,225));Y=Image.new('RGBA',(670,560),(40,60,110,255));Y.paste(Q,(0,0));Y.alpha_composite(fc,(520,10));Y.alpha_composite(hc,(520,200));V.append(Y.convert('RGB'));print(n,w,h,cw,ch)
  json.dump(NA,open('/tmp/w/NA3.json','w'));G=Image.new('RGB',(670*4,560*3))
  for i,v in enumerate(V):G.paste(v,(670*(i%4),560*(i//4)))
  G.save('/tmp/w/D.png')
