# مخطط ساحة القلعة للرسم بجيمني: ٤ مربعات (١٥ و١٦ و٢١ و٢٢)، الخريطة الحقيقية حولها والجبال أشرطة رمادية
# python3 saha_mukhattat.py N  — لو فيه sNN.jpg مرسوم للجار (يسار/فوق) ينحط شريطه في مكانه
import sys,os,numpy as np,cv2,cairocffi as cairo,importlib.util as U
D=os.path.dirname(os.path.abspath(__file__))+'/';n=int(sys.argv[1]);src=sys.argv[2]     # src = الخريطة الكاملة قبل الساحة (npy)
sp=U.spec_from_file_location('markaz',D+'markaz.py');mk=U.module_from_spec(sp);sp.loader.exec_module(mk)
mk.LAYERS=[l for l in mk.LAYERS if l[0][4:6] in((333.6-20,650),(704-20,318))]             # عشب بس + أطراف الجبال اللي برا
M=np.load(src);mk.apply(M,1651);s=9.906;Q=1000/6;m=Q*.12;i,j=(n-1)%6,(n-1)//6;ox,oy=i*Q-m,j*Q-m;W=Q+2*m;PX=1024;S=PX/W
g=cv2.resize(M[round(oy*s):round((oy+W)*s),round(ox*s):round((ox+W)*s)],(PX,PX),interpolation=cv2.INTER_AREA)
sf=cairo.ImageSurface(cairo.FORMAT_ARGB32,PX,PX);c=cairo.Context(sf);c.scale(S,S);c.translate(-ox,-oy);c.set_line_join(cairo.LINE_JOIN_ROUND);c.set_line_cap(cairo.LINE_CAP_ROUND)
lo,hi,e=354,646,490
for a,b in [((500,325),(500,385)),((500,615),(500,675)),((325,500),(385,500)),((615,500),(675,500))]:   # طريق البوابات
  c.move_to(*a);c.line_to(*b);c.set_source_rgb(.74,.6,.42);c.set_line_width(9);c.stroke()
L=[[(e-10,lo),(lo,lo),(lo,e-10)],[(1010-e,lo),(hi,lo),(hi,e-10)],[(e-10,hi),(lo,hi),(lo,1010-e)],[(1010-e,hi),(hi,hi),(hi,1010-e)]]
for w,col,dy in [(17,(.3,.33,.28),1),(14,(.55,.55,.52),0),(5,(.7,.7,.66),-.8)]:
  p=L[{15:0,16:1,21:2,22:3}[n]];c.move_to(p[0][0],p[0][1]+dy)
  for q in p[1:]:c.line_to(q[0],q[1]+dy)
  c.set_source_rgb(*col);c.set_line_width(w);c.stroke()
o=np.frombuffer(sf.get_data(),np.uint8).reshape(PX,PX,4).astype(np.float32);al=o[...,3:]/255;g=g[...,::-1]*(1-al)+o[...,:3]
ov=int(PX*.194)
for nb,side in [(n-1,'L'),(n-6,'T')]:
  f=D+f's{nb:02d}.jpg'
  if nb in(15,16,21) and os.path.exists(f):
    J=cv2.resize(cv2.imread(f),(PX,PX),interpolation=cv2.INTER_AREA).astype(np.float32);w=np.ones(ov,np.float32);w[-30:]=np.linspace(1,0,30)
    if side=='L':g[:,:ov]=J[:,PX-ov:]*w[None,:,None]+g[:,:ov]*(1-w[None,:,None])
    else:g[:ov]=J[PX-ov:]*w[:,None,None]+g[:ov]*(1-w[:,None,None])
cv2.imwrite(D+f'saha{n}.jpg',g.clip(0,255).astype(np.uint8),[1,94])
