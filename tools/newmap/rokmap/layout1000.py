import numpy as np, json, random
from PIL import Image, ImageDraw
rng=np.random.default_rng(7);random.seed(7)
MS=1200;C=40;N=MS//C   # 30x30 cells
c0=(N-1)/2
yy,xx=np.mgrid[0:N,0:N];dx=xx-c0;dy=yy-c0
noise=rng.normal(0,.55,(N,N))
cheb=np.maximum(abs(dx),abs(dy))+noise
reg=np.zeros((N,N),int)
z3=cheb<=3.4
z2=(cheb<=8.4)&~z3
ang=np.arctan2(dy,dx)+rng.normal(0,.12,(N,N))
q=((ang+np.pi+np.pi/4)//(np.pi/2)).astype(int)%4
reg[z2]=10+q[z2]
reg[z3]=20
# outer: voronoi with 16 seeds in ring
outer=~(z2|z3)
seeds=[]
while len(seeds)<18:
  p=rng.uniform(0,N,2)
  if max(abs(p[0]-c0),abs(p[1]-c0))>9.4 and all(np.hypot(*(p-s))>4.6 for s in seeds):seeds.append(p)
seeds=np.array(seeds)
d=np.stack([np.hypot(xx-s[0],yy-s[1])+rng.normal(0,.22,(N,N)) for s in seeds])
reg[outer]=100+np.argmin(d,0)[outer]
# clean tiny islands: majority filter twice
for _ in range(3):
  r2=reg.copy()
  for y in range(N):
    for x in range(N):
      nb=[reg[j,i] for j,i in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)) if 0<=j<N and 0<=i<N]
      if nb.count(reg[y,x])<=1:
        r2[y,x]=max(set(nb),key=nb.count)
  reg=r2
# remove thin corridors (8-neighbourhood)
for _ in range(5):
  r2=reg.copy()
  for y in range(N):
    for x in range(N):
      nb=[reg[j,i] for j in (y-1,y,y+1) for i in (x-1,x,x+1) if (j,i)!=(y,x) and 0<=j<N and 0<=i<N]
      if nb.count(reg[y,x])<=2 and len(nb)==8:r2[y,x]=max(set(nb),key=nb.count)
  reg=r2
# merge tiny regions
from collections import Counter as _C
cnt=_C(reg.flat)
for r,n in cnt.items():
  if n<8 and r!=20:
    ys,xs=np.where(reg==r);nb=[]
    for y,x in zip(ys,xs):
      nb+=[reg[j,i] for j,i in ((y-1,x),(y+1,x),(y,x-1),(y,x+1)) if 0<=j<N and 0<=i<N and reg[j,i]!=r]
    if nb:reg[reg==r]=max(set(nb),key=nb.count)
zone=lambda r:3 if r==20 else 2 if 10<=r<20 else 1
# boundary edges
E={}
for y in range(N):
  for x in range(N):
    a=reg[y,x]
    if x+1<N and reg[y,x+1]!=a:E.setdefault(tuple(sorted((a,reg[y,x+1]))),[]).append(((x+1,y),(x+1,y+1)))
    if y+1<N and reg[y+1,x]!=a:E.setdefault(tuple(sorted((a,reg[y+1,x]))),[]).append(((x,y+1),(x+1,y+1)))
passes=[]
for (a,b),es in E.items():
  za,zb=zone(a),zone(b);lv=max(za,zb)
  if len(es)<2:continue
  k=1 if len(es)<14 else 2
  if lv==3:k=2
  idx=[int(len(es)*(i+1)/(k+1)) for i in range(k)]
  es_sorted=sorted(es,key=lambda e:(e[0][0]+e[1][0],e[0][1]+e[1][1]))
  for i in idx:
    e=es_sorted[min(i,len(es)-1)];passes.append({'a':int(a),'b':int(b),'lv':lv,'e':[list(e[0]),list(e[1])]})
from collections import Counter
print('regions',len(set(reg.flat)),'passes',Counter(p['lv'] for p in passes))
json.dump({'MS':MS,'C':C,'reg':reg.tolist(),'passes':passes,'edges':{f'{a},{b}':[[list(p) for p in e] for e in es] for (a,b),es in E.items()}},open('layout1000.json','w'))
# schematic
S=2;W=MS//S*1;img=Image.new('RGB',(600,600));dr=ImageDraw.Draw(img);u=600/N
col={1:(118,170,80),2:(90,140,200),3:(150,100,190)}
for y in range(N):
  for x in range(N):
    z=zone(reg[y,x]);c=np.array(col[z]);c=c*(.88+.12*((reg[y,x]*37)%7)/6)
    dr.rectangle([x*u,y*u,(x+1)*u,(y+1)*u],fill=tuple(c.astype(int)))
for es in E.values():
  for (a,b) in es:dr.line([a[0]*u,a[1]*u,b[0]*u,b[1]*u],fill=(240,236,220),width=3)
pc={1:(60,200,90),2:(60,140,255),3:(200,120,255)}
for p in passes:
  (a,b)=p['e'];mx,my=(a[0]+b[0])/2*u,(a[1]+b[1])/2*u
  dr.ellipse([mx-7,my-7,mx+7,my+7],fill=pc[p['lv']],outline=(255,255,255),width=2)
dr.rectangle([300-10,300-10,310,310],fill=(255,210,60),outline=(90,60,0),width=2)
img.save('mukhatat1000.png')
