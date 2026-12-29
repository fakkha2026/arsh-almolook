# خطوط الأنهار (إحداثيات معاينة ١٨٠٠) من المنبع للمصب، وقناع الماء، وإحداثيات (س على المجرى، ع بعرض النهر) لكل بكسل. الناتج /tmp/anhar.npz
import numpy as np,cv2
from PIL import Image
from scipy.ndimage import gaussian_filter1d as G1,median_filter as MF
from scipy.spatial import cKDTree
Image.MAX_IMAGE_PIXELS=None
S=5000;F=S/1800
R={'A':[(480,0),(505,45),(465,100),(535,150),(545,230),(590,290),(625,360),(655,405)],
'B1':[(735,0),(725,25),(680,60),(670,95),(605,125),(640,150)],'B2':[(680,170),(690,195),(675,220),(715,275),(712,330)],
'D':[(1150,402),(1110,420),(1040,425),(960,465),(880,470),(840,465),(800,430),(760,412),(700,420),(655,408)],
'E':[(655,405),(645,450),(628,500),(640,540),(675,575),(690,615)],'F':[(1148,408),(1145,440),(1170,480),(1165,505),(1145,550),(1115,610)],
'G':[(1335,0),(1300,50),(1320,100),(1270,160),(1265,230),(1215,290),(1190,345),(1165,370),(1150,402)],
'H':[(0,490),(60,525),(120,535),(175,548),(230,580),(290,595),(340,625),(368,655)],'I':[(368,655),(420,655),(460,660),(500,690),(540,695),(570,680)],
'J':[(368,655),(365,690),(335,745),(360,800),(330,870),(325,915),(350,970),(370,1020),(345,1080),(365,1140),(362,1190)],
'K':[(600,1155),(540,1165),(470,1190),(410,1195),(362,1192)],'L':[(362,1190),(300,1225),(230,1250),(165,1285),(90,1300),(0,1335)],
'M':[(1800,490),(1740,520),(1680,545),(1625,555),(1560,585),(1500,610),(1440,645)],'N':[(1440,645),(1390,635),(1330,645),(1290,670),(1215,672)],
'O':[(1440,645),(1435,690),(1465,750),(1440,820),(1480,880),(1478,915),(1465,960),(1440,1010),(1470,1080),(1440,1140),(1442,1187)],
'P':[(1205,1160),(1260,1138),(1310,1150),(1345,1178),(1400,1185),(1442,1187)],'Q':[(1442,1187),(1495,1210),(1540,1255),(1600,1275),(1635,1295),(1700,1315),(1750,1325),(1800,1355)],
'R':[(695,1230),(655,1270),(655,1310),(635,1350),(650,1395),(660,1435)],'T':[(1130,1230),(1145,1270),(1140,1300),(1172,1345),(1150,1390),(1155,1435)],
'S1':[(905,1398),(860,1398),(800,1425),(740,1442),(690,1435),(660,1435)],'S2':[(905,1398),(960,1400),(1010,1435),(1060,1445),(1100,1428),(1155,1435)],
'U':[(660,1435),(625,1475),(598,1503),(570,1580),(540,1640),(530,1700),(490,1760),(470,1800)],'V':[(1155,1435),(1175,1475),(1200,1505),(1205,1570),(1250,1620),(1250,1660),(1290,1730),(1300,1800)]}
a=np.linspace(0,2*np.pi,49);R['Z']=[(900+113*np.cos(t),920+71*np.sin(t)) for t in a]
M=np.asarray(Image.open('/tmp/mapfull.png').convert('RGB').resize((S,S),Image.LANCZOS));h,s,v=cv2.split(cv2.cvtColor(M,cv2.COLOR_RGB2HSV))
el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
w=((h>=84)&(h<=114)&(s>70)&(v>70)).astype(np.uint8);w=cv2.morphologyEx(w,cv2.MORPH_OPEN,el(5));w=cv2.morphologyEx(w,cv2.MORPH_CLOSE,el(11))
k,l,st,_=cv2.connectedComponentsWithStats(w);w=(st[:,4]>500)[l]&(l>0)
iv=(~w).astype(np.uint8);k,l,st,_=cv2.connectedComponentsWithStats(iv);w|=(st[:,4]<260)[l]&(l>0)
br=np.bincount(l.ravel(),weights=(v>175).ravel()&(s<120).ravel(),minlength=k)/np.maximum(st[:,4],1);w|=((st[:,4]<1500)&(br>.5))[l]&(l>0)
cor=np.zeros((S,S),np.uint8)
def spl(P,step=4):
    P=np.array(P,float)
    for e,i in ((0,1),(-1,-2)):
        if P[e].min()<=0 or P[e].max()>=1800:v_=P[e]-P[i];P[e]=P[e]+v_/np.hypot(*v_)*22
    P=P*F;d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];from scipy.interpolate import PchipInterpolator as PI
    t=np.linspace(0,d[-1],int(d[-1]/step)+2);return np.c_[PI(d,P[:,0])(t),PI(d,P[:,1])(t)]
def norm(C,cl):
    m='wrap' if cl else 'nearest'
    if cl:g=(np.roll(C[:-1],-1,0)-np.roll(C[:-1],1,0));g=np.r_[g,g[:1]]
    else:g=np.gradient(C,axis=0)
    g/=np.hypot(*g.T)[:,None]+1e-9;return g,np.c_[-g[:,1],g[:,0]]
OUT={}
for n,P in R.items():
    cl=n=='Z';C=spl(P);md='wrap' if cl else 'nearest';NR=200;r=np.arange(-NR,NR+1)
    for it in range(4):
        C=np.c_[G1(C[:,0],6,mode=md),G1(C[:,1],6,mode=md)];t,nn=norm(C,cl);X=(C[:,0:1]+nn[:,0:1]*r).round().astype(int);Y=(C[:,1:2]+nn[:,1:2]*r).round().astype(int)
        ok=(X>=0)&(X<S)&(Y>=0)&(Y<S);I=np.where(ok,w[Y.clip(0,S-1),X.clip(0,S-1)],False);off=np.full(len(C),np.nan);hw=np.full(len(C),np.nan)
        for q in range(len(C)):
            row=I[q];c=NR
            if not row[c]:
                z=np.flatnonzero(row[c-22:c+23]);
                if not len(z):continue
                c=c-22+z[np.argmin(abs(z-22))]
            a0=c;b0=c
            while a0>0 and row[a0-1]:a0-=1
            while b0<2*NR and row[b0+1]:b0+=1
            off[q]=(a0+b0)/2-NR;hw[q]=(b0-a0+1)/2
        g=np.isfinite(off);md0=np.nanmedian(hw);h0=np.where(g,hw,md0);med=np.maximum(MF(h0,61,mode='nearest'),md0*.7);g&=(hw<med*1.35)&(hw>med*.55);qi=np.arange(len(C));off=np.interp(qi,qi[g],off[g]);hw=np.interp(qi,qi[g],hw[g]);off=G1(off,6,mode=md)
        C=C+nn*off[:,None]*(.8 if it<3 else .5)
    hw=G1(hw,14,mode=md);C=np.c_[G1(C[:,0],4,mode=md),G1(C[:,1],4,mode=md)]
    if cl:C[-1]=C[0]
    ds=np.hypot(*np.diff(C,axis=0).T);s_=np.r_[0,np.cumsum(ds/(2*(hw[1:]+hw[:-1])/2))];OUT[n]=(C,hw,s_);print(n,'نص العرض',hw.mean().round(1),'طول',round(s_[-1],2),end=' | ')
np.savez_compressed('/tmp/anhar.npz',w=w,**{f'{n}_{q}':v for n,(a_,b_,c_) in OUT.items() for q,v in (('C',a_),('h',b_),('s',c_))},names=np.array(list(OUT)))
z=M.copy();z[w]=(z[w]*.5+np.array([255,0,120])*.5).astype(np.uint8);z=cv2.resize(z,(1800,1800),interpolation=cv2.INTER_AREA)
for n,(C,hw,s_) in OUT.items():
    p=(C/F).round().astype(int);cv2.polylines(z,[p.reshape(-1,1,2)],False,(255,255,0),2);q=len(p)//2;cv2.arrowedLine(z,tuple(int(x) for x in p[q]),tuple(int(x) for x in p[min(len(p)-1,q+7)]),(0,0,0),3,tipLength=.9)
Image.fromarray(z).save('/tmp/a.png')
