import re,base64,math,sys
from PIL import Image,ImageDraw,ImageFont
src=open('server/src/index.js',encoding='utf8').read()
def mask(name,n):
    b=base64.b64decode(re.search(r"const %s = \(\(\) => \{ const b = atob\('([^']+)'"%name,src).group(1))
    return [(b[i>>3]>>(7-(i&7)))&1 for i in range(n)]
SMK=mask('SMK',10000); SMKL=mask('SMKL',5100)
MS,CELL,XMIN=1000,10,-440; XC=XMIN//CELL
ctr=lambda c:c*CELL+CELL/2
def ok(cx,cy):
    if not(cx>=XC+1 and cy>=1 and cx<MS//CELL-1 and cy<MS//CELL-1):return False
    m=SMKL[cy*51+cx-XC] if cx<7 else SMK[cy*100+cx]
    return (not m) and math.hypot(ctr(cx)-MS/2,ctr(cy)-MS/2)>40
im=Image.open('./gm_3.webp').convert('RGB'); W,H=im.size; s=H/1000
ov=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(ov); n=0
for cy in range(100):
  for cx in range(XC,100):
    x0=(cx*CELL-XMIN)*s; y0=cy*CELL*s; box=[x0+1,y0+1,x0+CELL*s-1,y0+CELL*s-1]
    if ok(cx,cy): d.rectangle(box,fill=(40,230,60,120)); n+=1
    else: d.rectangle(box,fill=(230,30,30,70))
out=Image.alpha_composite(im.convert('RGBA'),ov); d=ImageDraw.Draw(out)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',34)
for gx in range(0,1441,100):
  X=gx*s; d.line([X,0,X,H],fill=(255,255,255,200),width=2); d.text((X+6,6),str(gx),font=f,fill='white',stroke_width=3,stroke_fill='black')
for gy in range(100,1001,100):
  Y=gy*s; d.line([0,Y,W,Y],fill=(255,255,255,200),width=2); d.text((6,Y-40),str(gy),font=f,fill='white',stroke_width=3,stroke_fill='black')
out.convert('RGB').save('/home/claude/work/alamakin_almutaha.jpg',quality=88)
print(n,W,H)
