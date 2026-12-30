import subprocess,time,json,os,urllib.request as ur
os.environ['NO_PROXY']='127.0.0.1'
from playwright.sync_api import sync_playwright
os.chdir('/tmp/sv')
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);nd=subprocess.Popen(['node','run.mjs'],stdout=subprocess.DEVNULL,stderr=open('/tmp/sv/nd.log','w'));time.sleep(1.5)
op=ur.build_opener(ur.ProxyHandler({}))
def post(p,o):return op.open(ur.Request('http://127.0.0.1:8200'+p,data=json.dumps(o).encode())).read()
def db(p):return json.loads(op.open('http://127.0.0.1:8200/db?'+p).read())
FB=open('fb.js').read();U='http://127.0.0.1:8123/arsh-almolook/dev/?night=0';er=[]
def fwd(r):
  q=r.request
  if q.method=='OPTIONS':return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
  try:x=op.open(ur.Request('http://127.0.0.1:8200'+q.url.split('.dev',1)[1],data=(q.post_data or '').encode(),headers={'Authorization':q.headers.get('authorization','')}));st,bd=x.status,x.read()
  except Exception as e:st,bd=getattr(e,'code',500),e.read() if hasattr(e,'read') else b'{}'
  if '/pvp/' in q.url:print('  >',q.headers.get('authorization','')[7:],q.url.split('/pvp/')[1],(q.post_data or '')[:90],'=>',bd.decode()[:230])
  r.fulfill(status=st,body=bd,headers={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'})
def boot(b,uid,city=None):
  c=b.new_context(viewport={'width':402,'height':860},device_scale_factor=2,has_touch=True)
  c.route('**/*',lambda r:r.fulfill(status=200,body='',headers={'Content-Type':'text/javascript'}) if '/dev/fb.js' in r.request.url and uid!='u0' else fwd(r) if 'arsh-server' in r.request.url else r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  c.add_init_script(f"window.__UID='{uid}';localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1');window.__adv=0;{{const p=performance.now.bind(performance);performance.now=()=>p()+__adv;const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>r(t=>f(t+__adv))}}\n"+(FB if uid!='u0' else '')+(f";if(!localStorage.ij){{localStorage.ij=1;localStorage.setItem('sahra_city',{json.dumps(city)})}}" if city else ''))
  g=c.new_page();g.on('pageerror',lambda e:er.append(uid+': '+str(e.stack)[:420]));g.on('dialog',lambda d:d.accept());g.goto(U);return g
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  g=boot(b,'u0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  C=lambda nm,n,th:g.evaluate('''([nm,n,th])=>{const s=JSON.parse(localStorage.sahra_city);s.name=nm;s.tut='done';s.shield=0;s.troops={inf:n,arc:n,cav:0,sie:0};s.tiers={inf:[0,0,0,n,0],arc:[0,0,0,n,0],cav:[0,0,0,0,0],sie:[0,0,0,0,0]};s.res={food:9e6,wood:8e6,stone:3e6,gold:1e6};s.gems=5000;for(const b of s.blds){if(b.t==='th')b.lv=th}if(!s.blds.some(b=>b.t==='sto'))s.blds.push({id:801,t:'sto',i:1,j:1,lv:10});s.blds.push({id:802,t:'hos',i:1,j:1,lv:2});s.nid=900;s.ally=null;s.heroes=['fr','es'];s.team=['fr','es'];return JSON.stringify(s)}''',[nm,n,th])
  c1,c2=C('سعد',200000,20),C('فهد',3000,12);g.context.close()
  for u,al in(('attack1',''),('victim1','')):post('/set',{'p':'pub/'+u,'o':{'aid':al,'ar':0,'at':1}})
  V=boot(b,'victim1',c2);V.wait_for_function("window.__ct&&__ct.S()",timeout=90000);V.wait_for_timeout(9000)
  A=boot(b,'attack1',c1);A.wait_for_function("window.__ct&&__ct.S()",timeout=90000);A.wait_for_timeout(9000)
  st="(()=>{const s=__ct.S();return JSON.stringify({جنود:s.troops,برا:s.away,جرحى:s.wounded,موارد:Object.values(s.res).map(Math.round),قوة:s.dfp,حريق:s.bu>Date.now(),تقارير:s.reports.map(r=>r.kind+':'+r.win),تعزيز:s.rfo})})()"
  print('أ',A.evaluate(st));print('م',V.evaluate(st))
  for x in (A,V):x.evaluate("document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());WMap.open()")
  A.wait_for_timeout(7000);print('مكان',db('pub/victim1').get('x'),db('pub/victim1').get('y'),A.evaluate("WMap.__t.WD().cities.filter(c=>c.real).map(c=>[c.uid,c.x,c.y,c.lv])"))
  for _ in range(8):
    if A.evaluate("WMap.__t.WD().cities.some(c=>c.uid==='victim1')"):break
    A.evaluate("WMap.sync()");A.wait_for_timeout(2500)
  print('لقاه',A.evaluate("WMap.__t.WD().cities.some(c=>c.uid==='victim1')"))
  F="window.__o=WMap.__t.WD().cities.find(c=>c.uid==='victim1')"
  A.evaluate("()=>{%s;WMap.__t.cz(11,__o.x,__o.y)}"%F);A.wait_for_timeout(1200);A.evaluate("WMap.__t.pop(__o)");A.wait_for_timeout(700);A.screenshot(path='/tmp/v1.png')
  k=lambda g,s:(g.evaluate("s=>{const e=document.querySelector(s);if(!e)throw new Error('ما لقيت '+s);e.click()}",s),g.wait_for_timeout(900))
  k(A,'#mpop [data-x=spy]');print('كشاف',A.evaluate("document.querySelector('#mside').innerHTML.slice(0,500)"));A.wait_for_timeout(500);A.evaluate("document.querySelector('[data-ss]').click()");A.wait_for_timeout(800);A.screenshot(path='/tmp/v2.png')
  A.evaluate("__adv+=6e5");A.wait_for_timeout(2500)
  A.evaluate("WMap.__t.pop(__o)");k(A,'#mpop [data-x=att]');A.wait_for_timeout(1500);A.screenshot(path='/tmp/v3.png');k(A,'[data-w=go]');A.wait_for_timeout(2500)
  V.wait_for_timeout(500);V.screenshot(path='/tmp/v4.png')
  A.evaluate("{const M=WMap.__t.M()[0];M.t0-=M.dur}");A.wait_for_timeout(3500);A.evaluate("WMap.__t.cz(11,__o.x,__o.y)");A.wait_for_timeout(1200);A.screenshot(path='/tmp/v5.png');print('جيش',A.evaluate("WMap.mq()"))
  A.wait_for_timeout(8000);A.screenshot(path='/tmp/v6.png');A.evaluate("__adv+=2e6");A.wait_for_timeout(2500)
  print('أ',A.evaluate(st));print('م',V.evaluate(st));V.screenshot(path='/tmp/v7.png')
  V.evaluate("City.mailMap();");V.evaluate("document.querySelector('[data-mt=rep],[data-ml=rep]')?.click()");V.wait_for_timeout(700);V.screenshot(path='/tmp/v8.png')
  V.evaluate("__ct.fns.shieldWin()");V.wait_for_timeout(1500);V.screenshot(path='/tmp/v9.png');V.evaluate("document.querySelector('[data-pv=douse]').click()");V.wait_for_timeout(1500);print('بعد الإطفاء',V.evaluate("[__ct.S().bu>Date.now(),__ct.S().gems]"));
  # تعزيز
  for u in('attack1','victim1'):post('/set',{'p':'pub/'+u,'o':{'aid':'A1'}});post('/set',{'p':'alliances/A1/mem/'+u,'o':{'r':1,'j':1}})
  V.reload();A.reload();[x.wait_for_function("window.__ct&&__ct.S()",timeout=90000) for x in(A,V)];A.wait_for_timeout(12000);print('حالي',A.evaluate("City.raMe()"))
  A.evaluate("document.querySelectorAll('.wz,.tut').forEach(e=>e.remove());WMap.open()");A.wait_for_timeout(5000);A.evaluate("WMap.sync()");A.wait_for_timeout(2500);A.evaluate("()=>{%s;WMap.__t.cz(11,__o.x,__o.y)}"%F);A.wait_for_timeout(900);A.evaluate("WMap.__t.pop(__o)");k(A,'#mpop [data-x=rf]');A.screenshot(path='/tmp/v10.png');k(A,'#mpop [data-p="25"]');A.wait_for_timeout(1500);print('أ',A.evaluate(st))
  A.reload();A.wait_for_function("window.__ct&&__ct.S()",timeout=90000);A.wait_for_timeout(9000);print('بعد الرجوع',A.evaluate(st),A.evaluate("City.busy()"));A.evaluate("City.rfBack('victim1')");A.wait_for_timeout(1500);print('رجع',A.evaluate(st))
  print(er)
except Exception as e:print('ERR',str(e)[:300])
finally:
 print(er);sv.terminate();nd.terminate()
