import json,math,random,numpy as np,cairocffi as cairo
from PIL import Image
R='/home/claude/arsh-almolook/'
L=json.load(open('layout.json'));MS=L['MS'];C=L['C'];reg=np.array(L['reg']);N=len(reg)
import sys
S=float(sys.argv[1]) if len(sys.argv)>1 else 2;OX,OY,VW,VH=[float(v) for v in sys.argv[2:6]] if len(sys.argv)>5 else (0,0,MS,MS);rnd=random.Random(3);K=S/2
def surf(im):
  im=im.convert('RGBA');a=np.array(im).astype(np.float32);al=a[...,3:4]/255
  b=np.dstack([a[...,2:3]*al,a[...,1:2]*al,a[...,0:1]*al,a[...,3:4]]).astype(np.uint8)
  b=np.ascontiguousarray(b);s=cairo.ImageSurface.create_for_data(bytearray(b.tobytes()),cairo.FORMAT_ARGB32,im.width,im.height);return s
sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,int(VW*S),int(VH*S));cx=cairo.Context(sf);cx.translate(-OX*S,-OY*S)
g=Image.open(R+'gmush.webp');g=g.resize((int(100*S),int(100*S)),Image.LANCZOS);gs=surf(g)
pat=cairo.SurfacePattern(gs);pat.set_extend(cairo.EXTEND_REPEAT);cx.set_source(pat);cx.paint()
# collect cliff segments (skip pass edges)
pe={tuple(map(tuple,p['e'])) for p in L['passes']}
segs=[]
for k,es in L['edges'].items():
  for e in es:
    t=(tuple(e[0]),tuple(e[1]))
    if t in pe:continue
    segs.append(t)
# map border
for i in range(N):
  for e in (((i,0),(i+1,0)),((i,N),(i+1,N)),((0,i),(0,i+1)),((N,i),(N,i+1))):segs.append(e)
# jitter vertices consistently
J={}
def jv(p):
  if p not in J:
    edge=p[0] in(0,N) or p[1] in(0,N)
    J[p]=((p[0]*C+(0 if edge else rnd.uniform(-5,5)))*S,(p[1]*C+(0 if edge else rnd.uniform(-5,5)))*S)
  return J[p]
# chain segments into polylines
from collections import defaultdict
adj=defaultdict(list)
for a,b in segs:adj[a].append(b);adj[b].append(a)
used=set();lines=[]
def key(a,b):return (a,b) if a<b else (b,a)
for a,b in segs:
  if key(a,b) in used:continue
  used.add(key(a,b));ln=[a,b]
  for end in (0,1):
    while True:
      cur=ln[-1] if end else ln[0];prev=ln[-2] if end else ln[1]
      nx=[n for n in adj[cur] if key(cur,n) not in used]
      if len(adj[cur])!=2 or not nx:break
      used.add(key(cur,nx[0]))
      if end:ln.append(nx[0])
      else:ln.insert(0,nx[0])
  lines.append(ln)
def path(ln,dx=0,dy=0):
  pts=[jv(p) for p in ln]
  cx.move_to(pts[0][0]+dx,pts[0][1]+dy)
  # rounded corners via midpoints
  for i in range(1,len(pts)-1):
    mx=(pts[i][0]+pts[i+1][0])/2;my=(pts[i][1]+pts[i+1][1])/2
    cx.curve_to(pts[i][0]+dx,pts[i][1]+dy,pts[i][0]+dx,pts[i][1]+dy,mx+dx,my+dy)
  cx.line_to(pts[-1][0]+dx,pts[-1][1]+dy)
cx.set_line_join(cairo.LINE_JOIN_ROUND);cx.set_line_cap(cairo.LINE_CAP_ROUND)
for w,col,d in [(26,(0.15,0.2,0.08,.35),(5,9)),(22,(0.55,0.54,0.47,1),(0,4)),(20,(0.66,0.65,0.57,1),(0,0)),(13,(0.47,0.62,0.24,1),(0,-3)),(6,(0.6,0.74,0.33,1),(-1,-4))]:
  for ln in lines:path(ln,d[0]*K,d[1]*K)
  cx.set_source_rgba(*col);cx.set_line_width(w*K);cx.stroke()
# pass markers: small gate gap posts
pcol={1:(.2,.75,.35),2:(.25,.5,.95),3:(.7,.4,.95)}
for p in L['passes']:
  a,b=map(tuple,p['e']);(x1,y1),(x2,y2)=jv(a),jv(b);mx,my=(x1+x2)/2,(y1+y2)/2
  cx.arc(mx,my,13*min(K,1.5),0,7);cx.set_source_rgba(*pcol[p['lv']],.9);cx.fill_preserve();cx.set_source_rgb(1,1,1);cx.set_line_width(3);cx.stroke()
# distance to cliffs (coarse) for deco avoidance
occ=np.zeros((MS//4,MS//4),bool)
for ln in lines:
  pts=[jv(p) for p in ln]
  for (x1,y1),(x2,y2) in zip(pts,pts[1:]):
    n=int(max(abs(x2-x1),abs(y2-y1))/4)+1
    for t in np.linspace(0,1,n):
      x=int((x1+(x2-x1)*t)/S/4);y=int((y1+(y2-y1)*t)/S/4)
      occ[max(0,y-4):y+5,max(0,x-4):x+5]=True
cc=MS//2;occ[(cc-60)//4:(cc+60)//4,(cc-60)//4:(cc+60)//4]=True
trees=[surf(Image.open(R+f'gmd_t{i}.webp')) for i in range(1,7)];rocks=[surf(Image.open(R+f'gmd_s{i}.webp')) for i in range(1,4)]
items=[]
for _ in range(260):
  x0,y0=rnd.uniform(0,MS),rnd.uniform(0,MS);n=rnd.randint(2,7)
  for _ in range(n):
    x,y=x0+rnd.gauss(0,14),y0+rnd.gauss(0,10)
    if 0<x<MS and 0<y<MS and not occ[int(y)//4,int(x)//4]:items.append((y,x,rnd.choice(trees),rnd.uniform(9,13)))
for _ in range(900):
  x,y=rnd.uniform(0,MS),rnd.uniform(0,MS)
  if not occ[int(y)//4,int(x)//4]:items.append((y,x,rnd.choice(trees),rnd.uniform(8,12)))
for _ in range(260):
  x,y=rnd.uniform(0,MS),rnd.uniform(0,MS)
  if not occ[int(y)//4,int(x)//4]:items.append((y,x,rnd.choice(rocks),rnd.uniform(5,8)))
for y,x,s,wu in sorted(items,key=lambda t:t[0]):
  w=wu*S;sc=w/s.get_width();h=s.get_height()*sc
  cx.save();cx.translate(x*S-w/2,y*S-h*.85);cx.scale(sc,sc);cx.set_source_surface(s,0,0);cx.paint();cx.restore()
# center castle
cs=surf(Image.open(R+'mc_ar3.webp'));w=70*S;sc=w/cs.get_width();h=cs.get_height()*sc
cx.save();cx.translate(cc*S-w/2,cc*S-h*.7);cx.scale(sc,sc);cx.set_source_surface(cs,0,0);cx.paint();cx.restore()
out=sys.argv[6] if len(sys.argv)>6 else 'kharita_rok_2400.jpg'
sf.write_to_png('/tmp/r.png');im=Image.open('/tmp/r.png').convert('RGB');im.save(out,quality=88)
if out=='kharita_rok_2400.jpg':im.resize((1200,1200),Image.LANCZOS).save('kharita_rok_1200.jpg',quality=88)
print('lines',len(lines),'items',len(items))
