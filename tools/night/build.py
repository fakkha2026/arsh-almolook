import cv2,numpy as np,json
B=json.load(open('boxes.json'))['boxes'];W,H=9584,6656;S=2048
P={int(n):cv2.imread(f'out_{int(n):02d}.png').astype(np.float32) for n in B}
X={int(n):tuple(v) for n,v in B.items()}
# overlap gain solve (log per channel)
pairs=[]
for a in P:
  for b in P:
    if a>=b:continue
    ax,ay=X[a];bx,by=X[b]
    x0,x1=max(ax,bx),min(ax,bx)+S;y0,y1=max(ay,by),min(ay,by)+S
    if x1-x0<200 or y1-y0<200:continue
    A=P[a][y0-ay:y1-ay,x0-ax:x1-ax];Bq=P[b][y0-by:y1-by,x0-bx:x1-bx]
    pairs.append((a,b,np.log(A.reshape(-1,3).mean(0)+1)-np.log(Bq.reshape(-1,3).mean(0)+1),(x1-x0)*(y1-y0)))
N=24;G=np.zeros((N,3))
for c in range(3):
  M=[];r=[];w=[]
  for a,b,d,ar in pairs:
    row=np.zeros(N);row[a-1]=1;row[b-1]=-1;M.append(row*np.sqrt(ar));r.append(-d[c]*np.sqrt(ar))
  # anchor: mean gain 0
  M.append(np.ones(N)*1e3);r.append(0)
  G[:,c]=np.linalg.lstsq(np.array(M),np.array(r),rcond=None)[0]
print(np.round(np.exp(G),3))
acc=np.zeros((H,W,3),np.float32);wt=np.zeros((H,W),np.float32)
def ramp(n,lo,hi):
  v=np.ones(n,np.float32)
  if lo:v[:lo]=np.linspace(0.001,1,lo)
  if hi:v[-hi:]=np.minimum(v[-hi:],np.linspace(1,0.001,hi))
  return v
for n,(x,y) in X.items():
  im=P[n]*np.exp(G[n-1])[None,None,:]
  lx=0 if x==0 else 500;hx=0 if x+S==W else 500;ly=0 if y==0 else 480;hy=0 if y+S==H else 480
  w=np.outer(ramp(S,ly,hy),ramp(S,lx,hx))
  acc[y:y+S,x:x+S]+=im*w[...,None];wt[y:y+S,x:x+S]+=w
N_=np.clip(acc/wt[...,None],0,255).astype(np.uint8)
cv2.imwrite('night_full.png',N_)
cv2.imwrite('night_small.jpg',cv2.resize(N_,(1600,1111),interpolation=cv2.INTER_AREA))
