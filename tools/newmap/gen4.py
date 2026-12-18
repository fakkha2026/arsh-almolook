exec(open('gen.py').read().split("P={}\n#")[0])
T.clear()
MT='url(#m)'
def ring(r,w,c,o=1): return f'<circle cx="500" cy="500" r="{r}" fill="none" stroke="{c}" stroke-width="{w}" opacity="{o}"/>'
def gap(a,r,w=60):
  import math;x=500+r*math.cos(math.radians(a));y=500+r*math.sin(math.radians(a))
  return f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{w/2}" fill="url(#g)"/><rect x="{x-12:.0f}" y="{y-12:.0f}" width="24" height="24" fill="#c8a878" stroke="#6b4b20" stroke-width="2"/>'
body=(f'<rect x="40" y="40" width="920" height="920" fill="#a9cf78"/>'
 +f'<circle cx="500" cy="500" r="330" fill="#9cc56c"/><circle cx="500" cy="500" r="190" fill="#8fbb60"/>'
 +ring(330,34,MT)+ring(190,26,'#4aa3c8')
 +''.join(gap(a,330) for a in (45,135,225,315))+''.join(gap(a,190,46) for a in (0,90,180,270))
 +''.join(f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="#4f7d3a"/>' for x,y,a,b in [(130,130,50,40),(870,130,50,40),(130,870,50,40),(870,870,50,40),(500,90,50,30),(500,910,50,30),(90,500,30,50),(910,500,30,50),(330,330,30,22),(670,670,30,22),(670,330,26,20),(330,670,26,20)])
 +lab(500,70,'المنطقة ١: البداية (هادية)','#2d5016',16)+lab(500,240,'المنطقة ٢: الوسط','#2d5016',15)+lab(500,395,'المنطقة ٣: النخبة','#fff',14)
 +lab(800,200,'ممر جبلي','#5a4a20',12)+lab(640,520,'جسر','#5a4a20',11))
html=base('مخطط: الحلقات الثلاث (بدون عروش)',body,'٣ مناطق: البداية بالأطراف ← الوسط ← النخبة حول قلعة الظلام. سلسلة جبال بـ ٤ ممرات بين ١ و٢، ونهر دائري بـ ٤ جسور بين ٢ و٣')
open('p13.html','w').write(html)
