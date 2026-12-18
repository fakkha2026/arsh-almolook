T=[(499,232,'عرش العرب'),(766,366,'عرش الفرنسيين'),(766,766,'عرش الإسبان'),(232,766,'عرش المغول'),(232,366,'عرش الفايكنج')]
def base(title,body,note):
  th=''.join(f'<circle cx="{x}" cy="{y}" r="16" fill="#c9a227" stroke="#7a5d00" stroke-width="2"/><text x="{x}" y="{y+30}" text-anchor="middle" font-size="13" font-weight="bold" fill="#222">{n}</text>' for x,y,n in T)
  return f'''<html><body style="margin:0;background:#fff"><svg width="1000" height="1090" xmlns="http://www.w3.org/2000/svg" font-family="DejaVu Sans">
<defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#b9d98a"/><circle cx="5" cy="6" r="1" fill="#a6c977"/><circle cx="15" cy="14" r="1" fill="#a6c977"/></pattern>
<pattern id="m" width="24" height="20" patternUnits="userSpaceOnUse"><rect width="24" height="20" fill="#8a8574"/><path d="M0 20 L12 4 L24 20Z" fill="#76715f"/><path d="M8 9 L12 4 L16 9Z" fill="#eee"/></pattern></defs>
<rect width="1000" height="1000" fill="#6b6b5a"/><rect x="40" y="40" width="920" height="920" fill="url(#g)"/>
{body}
<circle cx="500" cy="500" r="75" fill="#3b2a55" opacity=".25"/><circle cx="500" cy="500" r="26" fill="#3b2a55"/><text x="500" y="505" text-anchor="middle" font-size="11" fill="#fff">قلعة الظلام</text>
{th}
<text x="980" y="1030" text-anchor="start" font-size="22" font-weight="bold" fill="#222" direction="rtl">{title}</text>
<text x="980" y="1065" text-anchor="start" font-size="15" fill="#333" direction="rtl">{note}</text></svg></body></html>'''
W='#4aa3c8';F='#4f7d3a';R='#9a978c';B='#8a5a2b'
def fo(*e): return ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{F}"/>' for x,y,a,b in e)
def ro(*e): return ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{R}"/>' for x,y,r in e)
def br(x,y,a=0): return f'<rect x="{x-20}" y="{y-5}" width="40" height="10" fill="{B}" transform="rotate({a} {x} {y})"/>'
def lab(x,y,t,c='#fff',s=13): return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{s}" fill="{c}" font-weight="bold">{t}</text>'
P={}
# 1 diagonal great river
P['1']=base('المخطط ١: النهر العظيم',
 f'<path d="M960 120 C 820 200, 760 260, 650 330 S 560 420, 600 520 S 470 640, 400 700 S 340 880, 40 930" fill="none" stroke="{W}" stroke-width="26"/>'
 +f'<ellipse cx="610" cy="470" rx="0" ry="0"/>'+br(700,300,-30)+br(585,440,70)+br(470,630,-20)+br(370,820,60)+br(150,915,-10)
 +fo((160,160,70,50),(850,880,70,50),(420,880,60,40),(880,560,40,60),(300,500,40,35))+ro((620,130,22),(140,560,18),(700,700,18))
 +lab(800,180,'نهر عريض يقسم الخريطة',"#1f5f7a",14),
 'نهر عريض قطري من فوق يمين لتحت يسار، يمر جنب قلعة الظلام، وعليه ٥ جسور — نصين يتقاتلون على الجسور')
# 2 moat around palace
P['2']=base('المخطط ٢: الخندق الملكي',
 f'<circle cx="500" cy="500" r="120" fill="none" stroke="{W}" stroke-width="22"/>'+br(500,380,90)+br(620,500,0)+br(500,620,90)+br(380,500,0)
 +f'<path d="M500 40 L500 370" stroke="{W}" stroke-width="12"/><path d="M415 585 C 380 700, 420 860, 300 960" stroke="{W}" stroke-width="12" fill="none"/>'
 +f'<ellipse cx="160" cy="130" rx="0" ry="0"/>'+fo((150,160,80,60),(850,160,80,60),(850,860,80,60),(150,860,70,55))+ro((330,250,20),(680,250,20),(680,750,20),(330,700,20))
 +lab(500,80,'شلال',"#1f5f7a",14),
 'قلعة الظلام بجزيرة وسط خندق دائري بـ ٤ جسور، شلال من الجبال فوق يغذّيه، وغابة كبيرة بكل زاوية')
# 3 mountain valleys
P['3']=base('المخطط ٣: الوديان',
 f'<path d="M40 560 L 300 600 L 400 560" stroke="url(#m)" stroke-width="45" fill="none" stroke-linecap="round"/>'
 +f'<path d="M960 600 L 700 620 L 600 560" stroke="url(#m)" stroke-width="45" fill="none" stroke-linecap="round"/>'
 +f'<path d="M640 40 L 620 200 L 560 380" stroke="url(#m)" stroke-width="45" fill="none" stroke-linecap="round"/>'
 +lab(390,560,'ممر','#222')+lab(620,565,'ممر','#222')+lab(560,390,'ممر','#222')
 +f'<ellipse cx="800" cy="160" rx="70" ry="45" fill="{W}"/><path d="M800 205 C 820 300, 880 380, 900 470" stroke="{W}" stroke-width="10" fill="none"/>'
 +f'<ellipse cx="300" cy="880" rx="70" ry="40" fill="{W}"/>'+fo((150,160,70,50),(380,120,50,40),(880,880,60,45),(560,860,60,40),(120,420,40,50))+ro((240,520,18),(760,520,18))
 +lab(800,165,'بحيرة جبلية'),
 '٣ سلاسل جبال تقسم الخريطة لـ ٣ وديان، وبينها ممرات ضيقة — كل ممر نقطة قتال، بحيرة جبلية ونهر صغير')
# 4 lakes land
P['4']=base('المخطط ٤: أرض البحيرات',
 f'<ellipse cx="300" cy="250" rx="90" ry="60" fill="{W}"/><ellipse cx="740" cy="230" rx="70" ry="50" fill="{W}"/><ellipse cx="760" cy="600" rx="60" ry="80" fill="{W}"/>'
 +f'<ellipse cx="280" cy="580" rx="60" ry="70" fill="{W}"/><ellipse cx="520" cy="860" rx="100" ry="50" fill="{W}"/>'
 +f'<path d="M390 260 C 480 300, 560 260, 670 230" stroke="{W}" stroke-width="10" fill="none"/><path d="M300 650 C 360 780, 420 830, 430 850" stroke="{W}" stroke-width="10" fill="none"/>'
 +br(530,275,0)+br(380,790,60)+fo((120,120,50,40),(880,120,50,40),(880,880,50,40),(120,880,50,40),(500,140,40,30),(160,420,35,40),(880,420,35,40))+ro((620,700,18),(380,420,16))
 +lab(300,255,'بحيرة')+lab(520,865,'بحيرة كبيرة'),
 '٥ بحيرات متفرقة يربطها جداولين، غابات صغيرة كثيرة — منظر مفتوح وهادي وأرض كثيرة للقلاع')
import subprocess
for k,v in P.items(): open(f'p{k}.html','w').write(v)
