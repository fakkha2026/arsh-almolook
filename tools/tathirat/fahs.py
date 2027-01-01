# تصوير المعركة: fahs.py نوع مستوى [قادة]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
K=sys.argv[1];NH=int(sys.argv[2]) if len(sys.argv)>2 else 3;PT=sys.argv[3] if len(sys.argv)>3 else '8161'
sv=subprocess.Popen(['python3','-m','http.server',PT,'-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
FK="""(()=>{const r=performance.now.bind(performance);let off=0,fr=null;performance.now=()=>fr!=null?fr:r()+off;window.__fr=()=>{fr=performance.now()};window.__go=d=>{fr+=d};window.__un=()=>{off=fr-r();fr=null}})()"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  c=b.new_context(viewport={'width':402,'height':860},device_scale_factor=1.5,has_touch=True)
  c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  c.add_init_script(FK+";localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1');setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300)")
  g=c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:300]));g.goto(f'http://127.0.0.1:{PT}/arsh-almolook/dev/?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(4000)
  E=g.evaluate
  E("n=>{const s=__ct.S();s.tut='done';s.heroes=['fr','es','ar','vk'];s.hlv={fr:5,es:5,ar:5};s.troops={inf:200000,arc:80000,cav:60000,sie:20000};s.blds.find(b=>b.t==='th').lv=25;document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());WMap.open()}",NH);g.wait_for_timeout(4500)
  print(E("""([K,NH])=>{const T=WMap.__t;T.fogOff();const W=T.WD(),me=W.me,ok={barb:o=>!o.f&&!o.m&&o.lv<20,fort:o=>o.f,mon:o=>o.m===1,bear:o=>!o.f&&!o.m&&o.lv>=21&&o.lv<26,mam:o=>!o.f&&!o.m&&o.lv>=26,city:0}[K];const L=(ok?W.bars.filter(ok):W.cities.filter(o=>o!==me&&!o.real)).sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y));const o=L[0];window.O=o;if(!o)return 'ما فيه';
   const hs=['fr','es','ar'].slice(0,NH);T.send(o,{inf:60000,arc:20000,cav:0,sie:K==='fort'||K==='city'?6000:0},hs[0],null,1,0,hs.slice(1));const M=T.M()[0];return JSON.stringify([o.k,o.lv,o.x|0,o.y|0,M&&M.ph,M&&M.h,M&&M.h2])}""",[K,NH]))
  E("()=>{const M=WMap.__t.M()[0];M.t0-=M.dur-1200;const c=WMap.__t.cam();WMap.__t.cz(%s,O.x,O.y+.5)}"%(sys.argv[4] if len(sys.argv)>4 else '22'));g.wait_for_timeout(700)
  E("__fr()");I=[]
  for i in range(200):
   E("__go(40);WMap.nd()");g.wait_for_timeout(40)
   if E("WMap.__t.M()[0].ph")=='fight':break
  for i in range(24):
   g.wait_for_timeout(130);f=f'/tmp/wv/f{PT}.png';g.screenshot(path=f);I.append(Image.open(f).convert('RGB').crop((40,280,563,960)).resize((262,340)))
   for _ in range(5):E("__go(54);WMap.nd()");g.wait_for_timeout(25)
  G=Image.new('RGB',(262*8,340*3))
  for i,m in enumerate(I):G.paste(m,(i%8*262,i//8*340))
  G.save(f'/tmp/wv/m_{K}{NH}.png');print('أخطاء',er)
finally:sv.kill()
