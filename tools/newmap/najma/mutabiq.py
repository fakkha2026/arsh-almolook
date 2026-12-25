# يرسم الخريطة من صورة المخطط نفسها: الجبال والشجر بأماكنها، بقمم وأشجار تصاميمه
import os,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__)); N=6144; rng=np.random.default_rng(5)
# المخطط بدون الأرقام والخطوط والكتابة
m=cv2.imread(f'{D}/mukhattat.jpg')[78:1278,24:1224]
hsv=cv2.cvtColor(m,cv2.COLOR_BGR2HSV); H,S,V=[hsv[...,i].astype(int) for i in range(3)]
tree=((H>=45)&(H<=85)&(V<110)&(S>100)).astype(np.uint8)*255
rock=((S<75)|((H<28)&(V<130))).astype(np.uint8)*255
rock=cv2.morphologyEx(rock,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
for k in (tree,rock): k[570:625,475:720]=0                     # كتابة «القلعة والحرب»
for x,y in [(47,101),(347,101),(647,101),(947,101),(47,251),(347,251),(647,251),(947,251),(47,401),(347,401),(647,401),(947,401),(47,551),(197,551),(797,551),(1097,551),(197,701),(797,701),(47,851),(347,851),(647,851),(947,851),(47,1001),(347,1001),(647,1001),(947,1001),(47,1151),(347,1151),(647,1151),(947,1151)]:
    cv2.circle(rock,(x-24,y-78),24,0,-1); cv2.circle(tree,(x-24,y-78),24,0,-1)
    if x<70 or x>1170 or y<110: cv2.circle(rock,(x-24,y-78),24,255,-1)
rock=cv2.morphologyEx(rock,cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
rock=cv2.resize(rock,(N,N),interpolation=cv2.INTER_NEAREST); tree=cv2.resize(tree,(N,N),interpolation=cv2.INTER_NEAREST)
# أرض عشب من تصميمه ٥ (بدون شجر)
src=open(f'{D}/rakkib.py').read()
src=src[:src.index('# مسارات السلاسل')]
a=src.index('P=[(10,0,0,2,1)'); b=src.index('for n,c,r,w,h in P:')
src=src[:a]+'P=[(5,c,r,2,1) for r in range(8) for c in (0,2,4,6)]\n'+src[b:]
a=src.find('# قلعة النص'); 
if a>0: src=src[:a]
g={'__file__':f'{D}/rakkib.py','__name__':'x'}; exec(src,g); M=g['M'][:N,:N]
ST=[cv2.imread(f'{D}/jabal{i}.png',-1) for i in (1,2,3)]; T=cv2.imread(f'{D}/shajara.png',-1)
# الساحة الدائرية (تصميمه) في النص
A=1700; a0=3072-A//2
ar=cv2.resize(cv2.imread(f'{D}/saha.jpg'),(A,A),interpolation=cv2.INTER_AREA).astype(np.float32)
ar=np.clip(ar+(g['target']-g['grass'](ar.astype(np.uint8))),0,255)
al=np.zeros((A,A),np.float32); al[70:-70,70:-70]=1; al=cv2.GaussianBlur(al,(0,0),32)[...,None]
reg=M[a0:a0+A,a0:a0+A]; reg[:]=reg*(1-al)+ar*al
for k in (rock,tree): k[2340:3800,2340:3800]=0
items=[]
dist=cv2.distanceTransform(rock,cv2.DIST_L2,5)
ys,xs=np.nonzero(dist>25); order=np.argsort(-dist[ys,xs]+rng.uniform(0,25,len(ys)))
taken=np.zeros((N,N),np.uint8)
for i in order:
    y,x=ys[i],xs[i]
    if taken[y,x]: continue
    d=dist[y,x]; w=float(np.clip(d*2.3,210,370))*rng.uniform(.92,1.12)
    cv2.circle(taken,(int(x),int(y)),int(w*.36),1,-1); items.append((y+w*.3,x,'j',w,int(rng.integers(3))))
dt=cv2.distanceTransform(tree,cv2.DIST_L2,3)
ys,xs=np.nonzero(tree); order=rng.permutation(len(ys)); taken[:]=0
for i in order:
    y,x=ys[i],xs[i]
    if taken[y,x] or rock[y,x]: continue
    cv2.circle(taken,(int(x),int(y)),135,1,-1); items.append((y+30,x,'t',rng.uniform(58,76),0))
for base,x,kind,w,v in sorted(items):
    s=ST[v] if kind=='j' else T
    if kind=='t':
        ya,xa=np.nonzero(s[...,3]>128); s=s[ya.min():ya.max()+1,xa.min():xa.max()+1]
    k=w/s.shape[1]; s=cv2.resize(s,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
    h,ww=s.shape[:2]; X=int(np.clip(x-ww/2,0,N-ww)); Y=int(np.clip(base-h,0,N-h))
    al=s[...,3:]/255.; reg=M[Y:Y+h,X:X+ww]
    sh=cv2.GaussianBlur(np.pad(s[...,3],((12,0),(18,0)))[:h,:ww],(25,25),0)[...,None]/255.
    reg[:]=reg*(1-.28*sh); reg[:]=reg*(1-al)+s[...,:3]*al
out=cv2.resize(M.astype(np.uint8),(1200,1200),interpolation=cv2.INTER_AREA)
cv2.imwrite('/mnt/user-data/outputs/خريطة النجمة كاملة.jpg',cv2.resize(M.astype(np.uint8),(2400,2400),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,90])
ref=cv2.imread(f'{D}/mukhattat.jpg')[78:1278,24:1224]
cv2.imwrite('/mnt/user-data/outputs/المخطط والخريطة.jpg',np.hstack([out,np.full((1200,30,3),255,np.uint8),ref]),[cv2.IMWRITE_JPEG_QUALITY,90])
