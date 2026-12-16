import numpy as np, re, base64, json
s=open('arsh-almolook/server/src/index.js').read()
b=base64.b64decode(re.search(r"const SMK = \(\(\) => \{ const b = atob\('([^']+)'\)",s).group(1))
SMK=np.unpackbits(np.frombuffer(b,np.uint8))[:10000].reshape(100,100)
G=np.load('gmk.npy');B=np.load('bmk.npy');O=np.load('omk.npy');P=np.load('Pn.npy')
# full blocked over x in [-440,1000): cols 720
FULL=np.zeros((500,720),np.uint8)
FULL[:,220:]=G|B
EX=(P>0.5).astype(np.uint8)
EX[:125,220:252]|=B[:125,:32]
FULL[:,:252]=EX
OPEN=np.zeros((500,720),np.uint8); OPEN[:,220:]=O
def cellblk(cx,cy):
    x=cx*10+5; y=cy*10+5
    i=int(np.floor((x+440)/2)); j=int(np.floor(y/2))
    if 0<=j<500 and 0<=i<720 and OPEN[j,i]: return 0
    i0=max(0,int(np.floor((x+440-14)/2))); i1=min(719,int(np.floor((x+440+14)/2)))
    j0=max(0,int(np.floor((y-14)/2))); j1=min(499,int(np.floor((y+6)/2)))
    return int(FULL[j0:j1+1,i0:i1+1].any())
# verify rule on old area cx 10..99
mine=np.array([[cellblk(cx,cy) for cx in range(100)] for cy in range(100)])
reg=(slice(0,100),slice(10,100)); print('agree old area',(mine[reg]==SMK[reg]).mean())
L=np.array([[cellblk(cx,cy) for cx in range(-44,7)] for cy in range(100)],np.uint8)
L[:,0]=1  # world edge
print('left cells free',(1-L[1:99,1:]).sum(),'old free',(1-SMK[1:99,1:99]).sum())
np.save('EX.npy',EX); np.save('SMKL.npy',L)
def rle(a):
    a=a.reshape(-1); out=[]; v=0; i=0; n=len(a)
    while i<n:
        j=i
        while j<n and a[j]==v: j+=1
        out.append(np.base_repr(j-i,36).lower()); v^=1; i=j
    return ','.join(out)
open('ex_rle.txt','w').write(rle(EX))
open('smkl_b64.txt','w').write(base64.b64encode(np.packbits(L.reshape(-1))).decode())
print(len(open('ex_rle.txt').read()))
