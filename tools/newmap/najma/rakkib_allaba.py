# يحوّل خريطة النجمة لملفات اللعبة (نسخة التطوير): ٦٤ مربع + صورة مصغرة + أقنعة المنع
import os,re,numpy as np,cv2
D=os.path.dirname(os.path.abspath(__file__)); R=D+'/../../..'; O=R+'/dev/star'; os.makedirs(O,exist_ok=True)
g={'__file__':D+'/mutabiq.py','__name__':'x'}; exec(open(D+'/mutabiq.py').read(),g)
M=np.clip(g['M'],0,255).astype(np.uint8)[:6144,:6144]
for j in range(8):
    for i in range(8): cv2.imwrite(f'{O}/t_{j*8+i}.webp',M[j*768:(j+1)*768,i*768:(i+1)*768],[cv2.IMWRITE_WEBP_QUALITY,82])
cv2.imwrite(f'{O}/all.webp',cv2.resize(M,(2048,2048),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,82])
cv2.imwrite(f'{O}/small.webp',cv2.resize(M,(768,768),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,75])
m=cv2.resize(M,(2000,2000),interpolation=cv2.INTER_AREA); hsv=cv2.cvtColor(m,cv2.COLOR_BGR2HSV); S,V=hsv[...,1].astype(int),hsv[...,2].astype(int)
op=lambda a,k:cv2.morphologyEx(a.astype(np.uint8),cv2.MORPH_OPEN,np.ones((k,k),np.uint8))
rock=cv2.morphologyEx(op(S<85,3),cv2.MORPH_CLOSE,np.ones((11,11),np.uint8))
tree=cv2.morphologyEx(op(V<95,3),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))&(1-rock)
a=np.zeros((2000,2000,4),np.uint8); a[...,3]=rock*255; cv2.imwrite(f'{O}/rock.webp',a,[cv2.IMWRITE_WEBP_QUALITY,101])
def rle(b):
    f=b.ravel().astype(np.uint8); idx=np.flatnonzero(np.diff(f))+1; runs=np.diff(np.r_[0,idx,f.size]).tolist()
    if f[0]: runs=[0]+runs
    return ','.join(np.base_repr(n,36).lower() for n in runs)
small=lambda a:cv2.resize(a*255,(500,500),interpolation=cv2.INTER_AREA)>100
B=small(rock); X=small(rock|tree)
open(R+'/dev/star.js','w').write(f"/* أقنعة خريطة النجمة — تتولد من tools/newmap/najma/rakkib_allaba.py */\nwindow.STARB='{rle(B)}';window.STARX='{rle(X)}';\n")
p=cv2.resize(M,(1000,1000),interpolation=cv2.INTER_AREA); p[X.repeat(2,0).repeat(2,1)]=(p[X.repeat(2,0).repeat(2,1)]*.4+np.array([0,0,255])*.6)
cv2.imwrite('/tmp/claude-0/s/376963773880/scratchpad/mask.jpg',p)
