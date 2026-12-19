# مخطط لكل مربع (٦×٦) من خريطة رايز للرسم مع جيمني — مع هامش ١٢٪ من الجيران عشان نوصل الأطراف
import json,cairocffi as cairo,numpy as np
from PIL import Image,ImageDraw,ImageFont
lines=json.load(open('cliff_lines.json'));d=json.load(open('nm_rok.json'));MS=1000;N=6;Q=MS/N;M=Q*.12;PX=1024
def draw(cx,S,ox,oy):
  cx.set_source_rgb(.55,.72,.33);cx.paint()
  cx.set_line_join(cairo.LINE_JOIN_ROUND);cx.set_line_cap(cairo.LINE_CAP_ROUND)
  for w,col,dy in [(16,(.3,.33,.28),2.5),(13,(.55,.55,.52),0),(5,(.68,.68,.64),-2)]:
    for pts in lines:
      cx.move_to((pts[0][0]-ox)*S,(pts[0][1]-oy+dy*.3)*S)
      for p in pts[1:]:cx.line_to((p[0]-ox)*S,(p[1]-oy+dy*.3)*S)
      cx.set_source_rgb(*col);cx.set_line_width(w*S);cx.stroke()
  for p in d['passes']:  # ممر: طريق ترابي يعبر الفتحة
    cx.arc((p['x']-ox)*S,(p['y']-oy)*S,7*S,0,7);cx.set_source_rgb(.72,.6,.42);cx.fill()
  cx.arc((500-ox)*S,(500-oy)*S,34*S,0,7);cx.set_source_rgb(.78,.74,.64);cx.fill()   # ساحة القصر
idx=0;thumbs=[]
for j in range(N):
  for i in range(N):
    idx+=1;ox=i*Q-M;oy=j*Q-M;W=Q+2*M;S=PX/W
    sf=cairo.ImageSurface(cairo.FORMAT_RGB24,PX,PX);cx=cairo.Context(sf);draw(cx,S,ox,oy)
    sf.write_to_png(f'murabaat/m{idx:02d}.png')
    im=Image.open(f'murabaat/m{idx:02d}.png').convert('RGB');im.save(f'murabaat/m{idx:02d}.jpg',quality=92);thumbs.append(im)
# لوحة كل المربعات مرقمة
sheet=Image.new('RGB',(N*210+10,N*210+10),'white');dr=ImageDraw.Draw(sheet)
for k,im in enumerate(thumbs):
  i,j=k%N,k//N;sheet.paste(im.resize((200,200)),(10+i*210,10+j*210));dr.rectangle([10+i*210,10+j*210,50+i*210,40+j*210],fill='black');dr.text((16+i*210,14+j*210),str(k+1),fill='white')
sheet.save('murabaat/kul_almurabaat.jpg',quality=88);print('ok',idx)
