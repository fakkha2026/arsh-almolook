# يركّب final.npy (١٠٠×١٤٤، ١=متاح) بالسيرفر (SMK/SMKL) واللعبة (OKC)
import numpy as np,base64,re
R='/home/claude/arsh-almolook/'
F=np.load(R+'tools/spots/v2/final.npy').astype(np.uint8)
def b64(bits):return base64.b64encode(np.packbits(np.array(bits,np.uint8)).tobytes()).decode()
smk=[1-F[cy,cx+44] for cy in range(100) for cx in range(100)]
smkl=[1-F[cy,c] for cy in range(100) for c in range(51)]
p=R+'server/src/index.js';s=open(p,encoding='utf8').read()
for n,b in [('SMK',smk),('SMKL',smkl)]:
    s,k=re.subn(r"(const %s = \(\(\) => \{ const b = atob\(')[^']+'"%n,lambda m:m.group(1)+b64(b)+"'",s);assert k==1
open(p,'w',encoding='utf8').write(s)
okc=b64(F.reshape(-1))
p=R+'map.js';s=open(p,encoding='utf8').read()
line="OKC=(()=>{const b=atob('%s'),a=new Uint8Array(14400);for(let i=0;i<14400;i++)a[i]=(b.charCodeAt(i>>3)>>(7-(i&7)))&1;return a})(),/* الأماكن المتاحة للقلاع (خانات ١٠، من XMIN) نفس السيرفر */\n "%okc
if 'OKC=(()=>' in s: s=re.sub(r"OKC=\(\(\)=>\{const b=atob\('[^']+'\)",lambda m:"OKC=(()=>{const b=atob('%s')"%okc,s)
else:
    s=s.replace(" gmBox=(x,y)=>{"," "+line+" gmBox=(x,y)=>{{const c=Math.floor((x-XMIN)/10),r=Math.floor(y/10);if(c>=0&&c<144&&r>=0&&r<100)return !OKC[r*144+c];}",1)
open(p,'w',encoding='utf8').write(s)
print('ok',F.sum())
