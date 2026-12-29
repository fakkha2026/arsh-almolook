# ٢٩ ديسمبر ٤:٢٧ م: يقص سور جيمني من صورته (sur_jimini.jpg) -> ../../sr_l/r/t/b.webp ونسخة الليل
import numpy as np,torch,torch.nn as nn,os
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import gaussian_filter as G,label,distance_transform_edt as EDT,binary_dilation as D,binary_fill_holes
W0,H0=2576,1449;K=2;UP='/home/claude/v3/sur2x.png'
if not os.path.exists(UP):
    src=open('../ard_almadina/takbeer.py').read().replace("'ard_final.png'","'sur_jimini.jpg'").replace('.resize((5152,2898),Image.LANCZOS)','').replace('/home/claude/v3/ard2x.png',UP);exec(src)
I=Image.open(UP).convert('RGB');W,H=I.size;print(I.size)
a=np.asarray(I).astype(float)
L=[(1240,1112),(1240,1090),(1176,1090),(1173,1118),(1171,1151),(990,1151),(988,1138),(985,1118),(960,1114),(932,1117),(920,1127),(900,1112),(850,1080),(800,1048),(750,1018),(703,994),(703,960),(690,950),(665,946),(645,950),(634,966),(600,934),(550,905),(500,874),(453,850),(453,813),(440,804),(415,800),(395,805),(385,815),(300,762),(250,732),(194,696),(194,652),(182,643),(181,640),(181,602),(196,592),(199,577)]
T=[(300,524),(450,440),(600,355),(700,298),(716,286),(720,283),(750,283),(758,277),(1064,277),(1066,283),(1128,283),(1131,277),(1450,277),(1452,283),(1508,283),(1511,277),(1816,277),(1820,284),(1858,284),(1900,308),(1975,354),(2050,395),(2130,441),(2200,479),(2270,521),(2340,562),(2381,582),(2382,594),(2394,600),(2394,652)]
R=[(2576-x,y) for x,y in L[::-1]];R=[p for p in R if p[1]>645]
Q=L+T+R+[(1322,1112),(1322,1105),(1303,1106),(1290,1098),(1277,1106),(1258,1105),(1258,1112)]
def poly(P,k=K):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon([(x*k,y*k) for x,y in P],fill=255);return np.asarray(m)>0
inn=poly(Q)
# برج الثكنات مغطي قطعة من السور الخلفي: نكملها من نفس السور على بعد مسافتين دعامة
hole=poly([(1898,268),(1950,268),(1950,345),(1898,320)]);best=None
g=a.mean(2);ys,xs=slice(300*K,360*K),slice(1955*K,2030*K);t=g[ys,xs]
for dx in range(138*K,156*K):
    for dy in range(76*K,92*K):
        e=np.abs(g[300*K+dy:360*K+dy:2,1955*K+dx:2030*K+dx:2]-t[::2,::2]).mean()
        if best is None or e<best[0]:best=(e,dx,dy)
print('تكملة',best);_,dx,dy=best;
roof=poly([(2060,392),(2090,392),(2090,416),(2060,416)]);s=np.roll(a,(-dy//2,-dx//2),(0,1));m=np.asarray(Image.fromarray((roof*255).astype('uint8')).filter(ImageFilter.GaussianBlur(3)))[...,None]/255.;a=a*(1-m)+s*m
s=np.roll(a,(-dy,-dx),(0,1));m=np.asarray(Image.fromarray((hole*255).astype('uint8')).filter(ImageFilter.GaussianBlur(3)))[...,None]/255.;a=a*(1-m)+s*m
r,gg,b=[G(a[...,i],.7) for i in range(3)]
v=(gg-np.maximum(r,b))/np.maximum(gg,30)
al=np.clip((.105-v)/.07,0,1)*~inn
yy,xx=np.mgrid[:H,:W];al[(xx<120*K)|(xx>2455*K)|(yy<150*K)|(yy>1262*K)]=0
fnt=(xx>1398*K)&(xx<1425*K)&(yy<1152*K)&(yy>1100*K);al[fnt]=0
lb,n=label(al>.5);c=np.bincount(lb.ravel());c[0]=0;k=lb==c.argmax();print(n,c.max())
k2=binary_fill_holes(k);hl,_=label(k2&~k);hc=np.bincount(hl.ravel());small=(hc<260*K)[hl]&(hl>0)   # ثقوب صغيرة داخل السور بس
al=np.where(D(k,iterations=3),al,0);al=np.where(small,1,al);from scipy.ndimage import binary_erosion as ER
al=np.where(ER(k|small,iterations=3),1,al)
gate=poly([(1255,1160),(1325,1160),(1325,1242),(1255,1242)]);al=np.where(gate&(al>.0)|gate,1,al)
# لون الحواف من أقرب بكسل سليم
sol=al>.97;ix=EDT(~sol,return_distances=False,return_indices=True);c2=a[ix[0],ix[1]];col=np.where(sol[...,None],a,c2)
# الظل
ref=np.asarray(Image.open('madina_marja3.png').convert('RGB').resize((W0,H0),Image.LANCZOS)).astype(float);sm=np.asarray(Image.open('sur_jimini.jpg').convert('RGB')).astype(float)
gr=lambda z:(z[...,1]-np.maximum(z[...,0],z[...,2]))>10
A1=np.asarray(Image.fromarray((al*255).astype('uint8')).resize((W0,H0)))>20;ok=gr(ref)&gr(sm)&~D(A1,iterations=2)
y=lambda z:G(z.mean(2),1.5);q=1-y(sm)/np.maximum(y(ref),1);w=G(ok.astype(float),2.5);q=G(np.where(ok,q,0),2.5)/np.maximum(w,.02)
ix=EDT(~ok,return_distances=False,return_indices=True);q=np.where(ok,q,q[ix[0],ix[1]]);far=EDT(~A1);q=np.clip((q-.07)*1.25,0,.6)*np.clip((75-far)/30,0,1)*np.where(w>.02,1,np.clip((8-EDT(~ok))/8,0,1))
inn1=np.asarray(Image.fromarray((inn*255).astype('uint8')).resize((W0,H0)))>128;q=np.where(inn1&(far>45),0,q)
sh=np.asarray(Image.fromarray(G(q,1.5).astype('float32')).resize((W,H),Image.BICUBIC)).clip(0,1)
A=al+sh*(1-al);C=col*(al/np.maximum(A,1e-3))[...,None]+np.array([22,34,10])*(sh*(1-al)/np.maximum(A,1e-3))[...,None]
Z=1.7/K
# الليل: نفس معادلة الأرض، ونور على البوابة والأبراج
nc=C*np.array([.47,.52,.67])
for x,yq in [(1209,1175),(1369,1175)]+[(x,y) for x,y in[(945,1185),(1631,1185),(665,1016),(1911,1016),(400,867),(2176,867),(145,712),(2432,712),(742,222),(1834,222)]]:
    d=((xx-x*K)**2+(yy-yq*K)**2)/((16 if yq!=1175 else 26)*K)**2.;nc+=np.exp(-d)[...,None]*np.array([120,80,24])
B=dict(l=(60,140,762,1262),r=(1812,140,2520,1262),t=(760,140,1814,292),b=(760,1010,1814,1262))
for nm,cc in(('sr_',C),('sr_n_',nc)):
    im=Image.fromarray(np.dstack([cc,A*255]).clip(0,255).astype('uint8'))
    for q_,(x0,y0,x1,y1) in B.items():
        p=im.crop((x0*K,y0*K,x1*K,y1*K)).resize((round((x1-x0)*1.7),round((y1-y0)*1.7)),Image.LANCZOS);p.save(f'../../{nm}{q_}.webp',quality=88,method=6)
