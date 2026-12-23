# يبدل صور واسماء القادة القدامى بالكرتونيين في نسخة التطوير + شيت مؤقت للخريطة من الصورة الثابتة (لين توصل الفيديوهات)
import re,math
from PIL import Image
import json
NEW={'ar':('saif','سيف','فارس الصحراء','ما يتراجع قدام أحد، سيفه يلمع قبل الشمس وخيله أول من يوصل.'),
 'fr':('lucien','لوسيان','فارس الريشة الزرقا','يهتم بشنبه مثل ما يهتم برمحه، بس وقت الحرب ما يوقف قدامه أحد.'),
 'es':('carmen','كارمن','درع الشمس','ترسها يحمي رجالها كلهم، ونظرة منها تكفي توقف العدو.'),
 'mn':('timur','تيمور','صيّاد السهوب','يضحك وهو يصيب الهدف من آخر السهل، وسهامه ما تخلص.'),
 'vk':('olaf','أولاف','عملاق الشمال','قلبه طيب وفأسه ثقيل، والبرابرة يهربون لما يشوفون لحيته.')}
def sub(p,L):
  s=open(p).read()
  for a,b,n in L:
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
  s,k=re.subn(r'\b(lead|lf|hc)_\$\{((?!HX\()[^{}]+)\}\.webp',r'\1_${HX(\2)}.webp',s);print(p,'صور',k);open(p,'w').write(s)
D='dev/'
import sys
c=open(D+'city.js').read();M=open(D+'map.js').read();I=open(D+'index.html').read()
def rep(s,a,b,n=1):
  assert s.count(a)==n,(s.count(a),a[:90]);return s.replace(a,b)
for k,(f,nm,tag,bio) in NEW.items():
  c,n=re.subn(r"(\n %s:\{nm:')[^']*(',civ:'[a-z]+',rar:'[^']*',st:5,tag:')[^']*(',bio:')[^']*'"%k,lambda m:m[1]+nm+m[2]+tag+m[3]+bio+"'",c);assert n==1
  I,n=re.subn(r"(\{id:'%s',.*?fd:')[^']*'"%k,lambda m:m[1]+nm+"'",I);assert n==1
  I=rep(I,"%s:'lead_%s.webp'"%(k,k),"%s:'lead_%s.webp'"%(k,f))
I=rep(I,"<script>window.__ERR=[];","<script>/* ٢٣ ديسمبر: القادة الكرتونيين مكان القدامى (نفس الحساب والمستوى، الصورة والاسم بس) */window.HNEW="+json.dumps({k:v[0] for k,v in NEW.items()})+";window.HX=k=>HNEW[k]||k;</script><script>window.__ERR=[];")
I=rep(I,"L.push('lf_'+k+'.webp','lead_'+k+'.webp')","L.push('lf_'+HX(k)+'.webp','lead_'+HX(k)+'.webp')")
# الشيت المؤقت: ٨ صور × ٣ صفوف
NA={}
for k,(f,*_) in NEW.items():
  o=Image.open(f'lead_{f}.webp').convert('RGBA');bh=200;w=round(o.width*bh/o.height);o=o.resize((w,bh),Image.LANCZOS);cw=w+70;ch=235;S=Image.new('RGBA',(cw*8,ch*3))
  for r in range(3):
    for i in range(8):
      t=i/8*2*math.pi
      if r<2:an=3.2*math.sin(t);up=7*abs(math.sin(t));sx=0
      else:q=[0,-7,-11,-4,9,14,8,2][i];an=-q;up=4 if i in(2,3) else 0;sx=q*.9
      L=Image.new('RGBA',(cw,ch));L.alpha_composite(o,((cw-w)//2,ch-6-bh));L=L.rotate(an,Image.BICUBIC,center=(cw/2,ch-6))
      Z=Image.new('RGBA',(cw,ch));Z.paste(L,(round(sx),-round(up)));S.paste(Z,(cw*i,ch*r))
  S.save(f'n2_L_{f}.webp',quality=86,method=6);NA['L_'+f]={'cw':cw,'ch':ch,'n':8,'b':200,'r':[8,8,8],'f':'n2_','v':1}
i=M.index('const NA={')+9;M=M[:i+1]+json.dumps(NA)[1:-1].replace(' ','')+','+M[i+1:]
M=rep(M,"const LK='L_'+hk;","const LK='L_'+HX(hk);");M=rep(M,"NA['L_'+M.h]","NA['L_'+HX(M.h)]")
M=rep(M,"'lf_'+(o.civ||'fr')+'.webp'","'lf_'+HX(o.civ||'fr')+'.webp'");M=rep(M,"'lf_'+(M.h||(civ&&civ.id)||'fr')+'.webp'","'lf_'+HX(M.h||(civ&&civ.id)||'fr')+'.webp'")
c=re.sub(r"'(lf|lead)_'\+([a-zA-Z.]+|\([^()]*\))\+'",lambda m:"'%s_'+HX(%s)+'"%(m[1],m[2]),c)
R=lambda s:re.subn(r'\b(lead|lf|hc)_\$\{((?!HX\()[^{}]+)\}\.webp',r'\1_${HX(\2)}.webp',s)
c,a=R(c);M,b=R(M);print('بدّلت',a,b)
I=re.sub(r'((?:map|city)\.js\?v=)\d+',r'\g<1>1798150000',I)
open(D+'city.js','w').write(c);open(D+'map.js','w').write(M);open(D+'index.html','w').write(I)
