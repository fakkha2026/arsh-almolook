# فيديو الهجوم ← شيت bza_<وحش>.webp ٨×٨ (٦٤ صورة) بنفس مقاس ومكان شيت الوقفة bz_<وحش>.webp
import sys,numpy as np,cv2,json
sys.path.insert(0,'/home/claude/arsh-almolook/tools/karton')
from video import read,key
from PIL import Image
G='/home/claude/arsh-almolook/'
for n,(a,b),(cw0,ch0) in (('bear',(10,146),(257,220)),('mammoth',(28,196),(232,220))):
    F=read(G+f'tools/beasts/{n}_attack.mp4');I=np.linspace(a,b,64,endpoint=False).round().astype(int);K=[key(F[i]) for i in I]
    for o in K:# بقع وردي محبوسة بين اليد والجسم
        c=o.astype(int);d=(np.minimum(c[...,0],c[...,2])-c[...,1]>45)&(abs(c[...,0]-c[...,2])<75)&(c[...,3]>0);print(int(d.sum()),end=' ');o[cv2.dilate(d.astype(np.uint8),np.ones((3,3)))>0]=0
    s0=np.asarray(Image.open(G+f'bz_{n}.webp').convert('RGBA'))[:ch0,:cw0];bb=lambda q:(lambda y,x:(x.min(),y.min(),x.max(),y.max()))(*np.where(q>120))
    p=bb(s0[...,3]);q=bb(K[0][...,3]);k=((p[2]-p[0])/(q[2]-q[0])+(p[3]-p[1])/(q[3]-q[1]))/2;print(n,'وقفة',p,'هجوم',q,'نسبة',round(k,3),round((p[2]-p[0])/(q[2]-q[0]),3),round((p[3]-p[1])/(q[3]-q[1]),3))
    B=[bb(x[...,3]) for x in K];x0=min(t[0] for t in B)-6;y0=min(t[1] for t in B)-6;x1=max(t[2] for t in B)+7;y1=max(t[3] for t in B)+7
    R=1.25;cw,ch=round((x1-x0)*k*R),round((y1-y0)*k*R);S=Image.new('RGBA',(cw*8,ch*8))
    for i,o in enumerate(K):
        im=Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA)).crop((x0,y0,x1,y1)).convert('RGBa').resize((cw,ch),Image.LANCZOS).convert('RGBA');S.paste(im,(i%8*cw,i//8*ch))
    S.save(G+f'bza_{n}.webp',quality=86,method=6)
    # إزاحة الخانة بالنسبة لخانة الوقفة (بمقياس خانة الوقفة)
    print(n,dict(cw=cw,ch=ch,w=round(cw/R/ch0,4),h=round(ch/R/ch0,4),x=round((p[0]-cw0/2-(q[0]-x0)*k)/ch0,4),y=round((p[3]-(q[3]-y0)*k)/ch0,4)))
