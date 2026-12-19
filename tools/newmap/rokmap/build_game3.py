# ١٩ ديسمبر ٩م: خريطة رايز (مناطق وجروف متعرجة) + نص البوابات المعتمد بالمركز — عالم ١٠٠٠
import json,random,numpy as np,cv2,cairocffi as cairo
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
R='/home/claude/arsh-almolook/';B=R+'tools/newmap/clash/bawabat/'
L=json.load(open('layout1000.json'));N=len(L['reg']);MS=1000;C=MS/N;rnd=random.Random(5)
SC=0.27;C0=500-500*SC;CW=1000*SC;RING=445*SC   # نص البوابات
# حواف الجروف: كل الحدود ما عدا حدود المركز (رقم ٢٠) والممرات
pe={tuple(map(tuple,p['e'])) for p in L['passes']}
segs=[]
for k,es in L['edges'].items():
  a,b=map(int,k.split(','))
  if 20 in(a,b):continue
  for e in es:
    t=(tuple(e[0]),tuple(e[1]))
    if t not in pe:segs.append(t)
for i in range(N):
  for e in (((i,0),(i+1,0)),((i,N),(i+1,N)),((0,i),(0,i+1)),((N,i),(N,i+1))):segs.append(e)
J={}
def jv(p):
  if p not in J:
    edge=p[0] in(0,N) or p[1] in(0,N)
    J[p]=(p[0]*C+(0 if edge else rnd.uniform(-4,4)),p[1]*C+(0 if edge else rnd.uniform(-4,4)))
  return J[p]
from collections import defaultdict
adj=defaultdict(list)
for a,b in segs:adj[a].append(b);adj[b].append(a)
used=set();lines=[];key=lambda a,b:(a,b) if a<b else (b,a)
for a,b in segs:
  if key(a,b) in used:continue
  used.add(key(a,b));ln=[a,b]
  for end in(0,1):
    while True:
      cur=ln[-1] if end else ln[0]
      nx=[n for n in adj[cur] if key(cur,n) not in used]
      if len(adj[cur])!=2 or not nx:break
      used.add(key(cur,nx[0]))
      if end:ln.append(nx[0])
      else:ln.insert(0,nx[0])
  lines.append([jv(p) for p in ln])
json.dump(lines,open('cliff_lines.json','w'))
def draw_cliffs(cx,S):
  cx.set_line_join(cairo.LINE_JOIN_ROUND);cx.set_line_cap(cairo.LINE_CAP_ROUND)
  for w,col,d in [(12,(0.15,0.2,0.08,.33),(2.2,4)),(10,(0.55,0.54,0.47,1),(0,1.8)),(9,(0.66,0.65,0.57,1),(0,0)),(6,(0.47,0.62,0.24,1),(0,-1.4)),(2.8,(0.6,0.74,0.33,1),(-.4,-1.9))]:
    for pts in lines:
      cx.move_to((pts[0][0]+d[0])*S,(pts[0][1]+d[1])*S)
      for i in range(1,len(pts)-1):
        mx=(pts[i][0]+pts[i+1][0])/2;my=(pts[i][1]+pts[i+1][1])/2
        cx.curve_to((pts[i][0]+d[0])*S,(pts[i][1]+d[1])*S,(pts[i][0]+d[0])*S,(pts[i][1]+d[1])*S,(mx+d[0])*S,(my+d[1])*S)
      cx.line_to((pts[-1][0]+d[0])*S,(pts[-1][1]+d[1])*S)
    cx.set_source_rgba(*col);cx.set_line_width(w*S);cx.stroke()
def tosave(sf,path,q=86):
  a=np.frombuffer(sf.get_data(),np.uint8).reshape(sf.get_height(),sf.get_width(),4).astype(np.float32)
  al=a[...,3:4]/255;rgb=np.where(al>0,a[...,[2,1,0]]/np.maximum(al,1e-3),0)
  im=Image.fromarray(np.dstack([np.clip(rgb,0,255),a[...,3:4]]).astype(np.uint8),'RGBA');im.save(path,quality=q,method=4);return im
# طبقة نظرة عامة ٢٠٤٨ + بلاط ١٠×١٠ (كل بلاطة ١٠٠ وحدة بدقة ٨ بكسل/وحدة)
sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,2048,2048);draw_cliffs(cairo.Context(sf),2.048);ov=tosave(sf,R+'gmrk_o.webp')
T=10;q=100;S=8;has=[]
for i in range(T):
  for j in range(T):
    sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,q*S,q*S);cx=cairo.Context(sf);cx.translate(-i*q*S,-j*q*S);draw_cliffs(cx,S)
    a=np.frombuffer(sf.get_data(),np.uint8)
    if a[3::4].max()==0:continue
    tosave(sf,R+f'gmrk_{i}_{j}.webp');has.append(i+j*T)
# ماسك الجروف ٥٠٠×٥٠٠
blk=np.zeros((500,500),np.uint8)
for pts in lines:
  p=np.array([[x/2,y/2] for x,y in pts],np.int32);cv2.polylines(blk,[p],False,1,thickness=5)
blk[(np.arange(500)[None,:]<5)|(np.arange(500)[:,None]<5)|(np.arange(500)[None,:]>494)|(np.arange(500)[:,None]>494)]=1
Y,X=np.mgrid[:500,:500];blk[np.hypot(X*2-500,Y*2-500)<RING+6]=1
# ماء النص من خريطة البوابات
Xi=Image.open(B+'kharita_bawabat_x4.jpg').convert('RGB');Sm=np.asarray(Xi.resize((1024,1024),Image.LANCZOS));h=cv2.cvtColor(Sm,cv2.COLOR_RGB2HSV);H,Sa,V=[h[...,k].astype(int) for k in range(3)]
yy,xx=np.mgrid[:1024,:1024];r=np.hypot(xx-512,yy-512)/1024
water=((H>=88)&(H<=112)&(Sa>70)&(V>110)&(r<0.42)).astype(np.uint8);water=cv2.morphologyEx(water,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
w5=np.zeros((500,500),np.uint8);n=int(CW/2);o=int(C0/2);w5[o:o+n,o:o+n]=cv2.resize(water,(n,n),interpolation=cv2.INTER_AREA)>0
# الشجر والصخور: مجموعات خفيفة متوزعة بعيد عن الجروف والنص
far=cv2.dilate(blk,np.ones((7,7),np.uint8))
pts=[];groups=[]
def ok(x,y):return 6<x<994 and 6<y<994 and not far[int(y/2),int(x/2)] and np.hypot(x-500,y-500)>RING+14
tries=0
while len(groups)<300 and tries<60000:
  tries+=1;gx,gy=rnd.uniform(15,985),rnd.uniform(15,985)
  if not ok(gx,gy) or any((gx-a)**2+(gy-b)**2<45**2 for a,b in groups):continue
  groups.append((gx,gy));kind='s' if rnd.random()<.22 else 't';n=rnd.randint(1,2) if kind=='s' else rnd.randint(2,5)
  sp=rnd.randint(1,6) if kind=='t' else rnd.randint(1,3)
  for _ in range(n):
    for _t in range(20):
      px,py=gx+rnd.uniform(-15,15),gy+rnd.uniform(-10,10)
      if ok(px,py) and all((px-p[1])**2+(py-p[2])**2>(8 if kind=='t' else 6)**2 for p in pts):
        pts.append([kind,round(px,1),round(py,1),sp if rnd.random()<.6 else (rnd.randint(1,6) if kind=='t' else rnd.randint(1,3)),round(rnd.uniform(.9,1.15)*(1.5 if kind=='t' else 1.2),2)]);break
pts.sort(key=lambda p:p[2])
for k in pts:cv2.circle(blk,(int(k[1]/2),int(k[2]/2)),4 if k[0]=='t' else 3,1,-1)
def rle(m):
  f=m.reshape(-1).astype(np.uint8);out=[];v=0;p=0;Nn=len(f)
  while p<Nn:
    q2=p
    while q2<Nn and f[q2]==v:q2+=1
    out.append(np.base_repr(q2-p,36).lower());p=q2;v^=1
  return ','.join(out)
# الخريطة الصغيرة: عشب + نص + جروف + شجر
tile=Image.open(B+'ushb/ushb_tile.jpg').convert('RGB');tp=tile.resize((205,205),Image.LANCZOS);full=Image.new('RGB',(2048,2048))
for a in range(0,2048,205):
  for b in range(0,2048,205):full.paste(tp,(a,b))
cen=Image.open(R+'gmb_3.webp').convert('RGBA').resize((int(2048*SC),int(2048*SC)),Image.LANCZOS);full.paste(cen,(int(C0*2.048),int(C0*2.048)),cen)
full.paste(ov,(0,0),ov)
spr={}
for k in pts:
  f=(B+'shajar/shajara%d.webp'%k[3]) if k[0]=='t' else (B+'shajar/sakhra%d.webp'%k[3]);im=spr.get(f) or Image.open(f);spr[f]=im
  s=2.048/20*k[4];s2=im.resize((max(1,int(im.width*s)),max(1,int(im.height*s))),Image.LANCZOS);full.paste(s2,(int(k[1]*2.048-s2.width/2),int(k[2]*2.048-s2.height*.6)),s2)
full.save(R+'gm_3c.webp',quality=88);full.resize((820,820),Image.LANCZOS).save(R+'gm_3cs.webp',quality=82);full.resize((1024,1024)).save('kharita_laeb_kamla.jpg',quality=85)
passes=[{'lv':p['lv'],'x':round((jv(tuple(p['e'][0]))[0]+jv(tuple(p['e'][1]))[0])/2,1),'y':round((jv(tuple(p['e'][0]))[1]+jv(tuple(p['e'][1]))[1])/2,1)} for p in L['passes'] if 20 not in(p['a'],p['b'])]
json.dump({'w':rle(w5),'b':rle(blk),'deco':pts,'tiles':has,'passes':passes,'SC':SC},open('nm_rok.json','w'))
print('lines',len(lines),'tiles',len(has),'deco',len(pts),'passes',len(passes),'blk',round(blk.mean(),3))
