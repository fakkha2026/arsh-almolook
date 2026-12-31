import subprocess,time,json,os,urllib.request as ur
os.environ['NO_PROXY']='127.0.0.1'
from playwright.sync_api import sync_playwright
os.chdir('/tmp/war')
WK=604800000;AT=57600000;nw=int(time.time()*1000);OFFS=((nw-AT)//WK)*WK+AT+WK+3600000-nw
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);nd=subprocess.Popen(['node','up.mjs'],stdout=subprocess.DEVNULL,stderr=open('/tmp/war/nd.log','w'));time.sleep(1.5)
op=ur.build_opener(ur.ProxyHandler({}))
def post(p,o):return op.open(ur.Request('http://127.0.0.1:8200'+p,data=json.dumps(o).encode())).read()
def db(p):return json.loads(op.open('http://127.0.0.1:8200/db?'+p).read())
FB=open('fb.js').read();U='http://127.0.0.1:8123/arsh-almolook/dev/?night=0';er=[]
def fwd(r):
  q=r.request
  if q.method=='OPTIONS':return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
  try:x=op.open(ur.Request('http://127.0.0.1:8200'+q.url.split('.dev',1)[1],data=(q.post_data or '').encode(),headers={'Authorization':q.headers.get('authorization','')}));st,bd=x.status,x.read()
  except Exception as e:st,bd=getattr(e,'code',500),e.read() if hasattr(e,'read') else b'{}'
  if '/aly/pal' in q.url or 'rnew' in q.url or 'rjoin' in q.url or st!=200:print('  >',q.headers.get('authorization','')[7:],q.url.split('.dev',1)[1],(q.post_data or '')[:90],'=>',bd.decode()[:230])
  r.fulfill(status=st,body=bd,headers={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'})
def boot(b,uid,city=None):
  c=b.new_context(viewport={'width':402,'height':860},device_scale_factor=2,has_touch=True)
  c.route('**/*',lambda r:r.fulfill(status=200,body='',headers={'Content-Type':'text/javascript'}) if '/dev/fb.js' in r.request.url and uid!='u0' else fwd(r) if 'arsh-server' in r.request.url else r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  c.add_init_script(f"window.__UID='{uid}';{{const R=Date.now.bind(Date),D=Date,o={OFFS}+(+(sessionStorage.xo||0));window.__xo=v=>{{sessionStorage.xo=v}};window.Date=class extends D{{constructor(...a){{a.length?super(...a):super(R()+o)}}static now(){{return R()+o}}}}}};setInterval(()=>{{const b=document.querySelector('#load.done #fskip');if(b)b.click()}},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1');window.__adv=0;{{const p=performance.now.bind(performance);performance.now=()=>p()+__adv;const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>r(t=>f(t+__adv))}}\n"+(FB if uid!='u0' else '')+(f";if(!localStorage.ij){{localStorage.ij=1;localStorage.setItem('sahra_city',{json.dumps(city)})}}" if city else ''))
  g=c.new_page();g.on('pageerror',lambda e:er.append(uid+': '+str(e.stack)[:420]));g.on('dialog',lambda d:d.accept());g.goto(U);return g
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  g=boot(b,'u0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  C=lambda nm,n,th:g.evaluate('''([nm,n,th])=>{const s=JSON.parse(localStorage.sahra_city);s.name=nm;s.tut='done';s.shield=0;s.troops={inf:n,arc:n,cav:0,sie:0};s.tiers={inf:[0,0,0,n,0],arc:[0,0,0,n,0],cav:[0,0,0,0,0],sie:[0,0,0,0,0]};s.res={food:9e6,wood:8e6,stone:3e6,gold:1e6};s.gems=5000;for(const b of s.blds){if(b.t==='th')b.lv=th}if(!s.blds.some(b=>b.t==='sto'))s.blds.push({id:801,t:'sto',i:1,j:1,lv:10});s.blds.push({id:802,t:'hos',i:1,j:1,lv:2});s.nid=900;s.ally=null;s.heroes=['fr','es'];s.team=['fr','es'];return JSON.stringify(s)}''',[nm,n,th])
  c1,c2=C('سعد',200000,20),C('فهد',3000,12);g.context.close()
  post('/set',{'p':'pub/v1','o':{'nm':'سعد','aid':'A1','ar':5,'al':'NMR','an':'النمور','pw':4000000,'at':1}});post('/set',{'p':'alliances/A1/mem/v1','o':{'r':5,'j':1}});post('/set',{'p':'alliances/A1','o':{'lead':'v1'}})
  post('/set',{'p':'pub/v2','o':{'nm':'فهد','aid':'B1','ar':5,'al':'WLF','an':'الذئاب','pw':4000000,'at':1}});post('/set',{'p':'alliances/B1/mem/v2','o':{'r':5,'j':1}})
  A=boot(b,'v1',c1);A.wait_for_function("window.__ct&&__ct.S()",timeout=90000);A.wait_for_timeout(9000)
  st="(()=>{const s=__ct.S();return JSON.stringify({جنود:s.troops,برا:s.away,جرحى:s.wounded,تقارير:s.reports.map(r=>[r.pal,r.win,r.rein,r.ap,r.bp])})})()"
  k=lambda g,s:(g.evaluate("s=>{const e=document.querySelector(s);if(!e)throw new Error('ما لقيت '+s);e.click()}",s),g.wait_for_timeout(900))
  O=lambda g:(g.evaluate("document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());WMap.open()"),g.wait_for_timeout(6000),g.evaluate("WMap.__t.cz(6,500,500)"),g.wait_for_timeout(3500))
  O(A);A.screenshot(path='/tmp/w1.png');PO="window.__po=()=>{const W=WMap.__t;W.pop({k:'pal',x:500,y:500})}";print('حالة',A.evaluate("City.raMe()"))
  A.evaluate("%s;__po()"%PO);A.wait_for_timeout(900);A.screenshot(path='/tmp/w2.png')
  k(A,'#mpop [data-x=patt]');A.wait_for_timeout(1500);A.screenshot(path='/tmp/w3.png');print('زر',A.evaluate("(document.querySelector('.k7pr')||{}).textContent"))
  k(A,'[data-w=go]');A.wait_for_timeout(1500);A.evaluate("__adv+=9e5");A.wait_for_timeout(2500);A.screenshot(path='/tmp/w4.png');A.evaluate("__adv+=12e3");A.wait_for_timeout(4000);A.screenshot(path='/tmp/w5.png');print('بعد',A.evaluate(st),A.evaluate("localStorage.palq"))
  A.evaluate("__adv+=2e6");A.wait_for_timeout(2500);print('رجع',A.evaluate(st))
  d=db('config/palace');print('القلعة',{k:d.get(k) for k in('h','g','d')})
  P0=lambda **o:post('/set',{'p':'config/palace','o':{**db('config/palace'),**o}})
  def hit(g,pic,third=0):
    g.evaluate("%s;WMap.__t.cz(6,500,500)"%PO);g.wait_for_timeout(900);g.evaluate("__po()");g.wait_for_timeout(1300);g.evaluate("__po()");g.wait_for_timeout(700);g.screenshot(path=pic);k(g,'#mpop [data-x=patt]');g.wait_for_timeout(1300);k(g,'[data-w=go]');g.wait_for_timeout(1500);g.evaluate("__adv+=9e5");g.wait_for_timeout(2500);g.evaluate("__adv+=12e3");g.wait_for_timeout(33000)
  P0(g=300000,l={});hit(A,'/tmp/x1.png');d=db('config/palace');print('احتلال',d['h'] and d['h']['tg'],d['g']);A.evaluate("__adv+=2e6");A.wait_for_timeout(2500);s1=A.evaluate(st)
  P0(l={});A.evaluate("localStorage.palq='';");hit(A,'/tmp/x2.png');A.evaluate("__adv+=2e6");A.wait_for_timeout(31000);print('قبل',s1);print('تعزيز',A.evaluate(st),db('config/palace')['g'])
  A.evaluate("City.mailMap()");A.wait_for_timeout(500);A.evaluate("(document.querySelector('[data-mt=rep],[data-ml=rep]')||{click(){}}).click()");A.wait_for_timeout(800);A.screenshot(path='/tmp/x3.png')
  # حشد: القائد v1 وعضو v3، والقلعة بيد الذئاب، والقائد يسكّر جواله بعد الانطلاق
  post('/set',{'p':'pub/v3','o':{'nm':'خالد','aid':'A1','ar':1,'al':'NMR','an':'النمور','pw':4000000,'at':1}});post('/set',{'p':'alliances/A1/mem/v3','o':{'r':1,'j':1}})
  P0(g=600000,h={'aid':'B1','tg':'WLF','nm':'الذئاب','at':1,'by':'x','lu':'u9'},l={});A.evaluate("WMap.open()");A.wait_for_timeout(1500)
  A.evaluate("__po()");A.wait_for_timeout(1500);A.evaluate("__po()");A.wait_for_timeout(800);k(A,'#mpop [data-x=pral]');k(A,'#mpop [data-w="5"]');A.wait_for_timeout(1300);k(A,'[data-w=go]');A.wait_for_timeout(2500)
  R=db('alliances/A1')['ral'];rid=[q for q in R if R[q]['o'].get('pal')][-1];print('حشد',rid,R[rid]['tn'],R[rid]['bp'])
  C=boot(b,'v3',c1.replace('سعد','خالد'));C.wait_for_function("window.__ct&&__ct.S()",timeout=90000);C.wait_for_timeout(9000);O(C)
  C.evaluate("%s;__po()"%PO);C.wait_for_timeout(1200);C.evaluate("__po()");C.wait_for_timeout(700)
  C.evaluate("document.querySelector('#mpop [data-x=pral]').click()");C.wait_for_timeout(1200);C.screenshot(path='/tmp/x4.png');C.evaluate("(()=>{const b=[...document.querySelectorAll('#mpop button,#cwin button')].find(b=>/انضم/.test(b.textContent));b&&b.click()})()");C.wait_for_timeout(1500);C.screenshot(path='/tmp/x5.png');C.evaluate("(()=>{const b=document.querySelector('[data-w=go]');b&&b.click()})()");C.wait_for_timeout(2500)
  print('انضموا',[(u,x['pw']) for u,x in db('alliances/A1')['ral'][rid]['j'].items()]);d0=db('config/palace')['d'];post('/ff',{'ms':299000});A.wait_for_timeout(7000);print('انطلق',A.evaluate("WMap.mq().length"),C.evaluate("WMap.mq().length"));A.context.close()
  C.evaluate("__adv+=9e5");C.wait_for_timeout(2500);C.evaluate("__adv+=12e3");C.wait_for_timeout(22000);d=db('config/palace');print('بعد الحشد والقائد مسكّر:',d['h']['tg'],d['g'],{u:d['d'].get(u,0)-d0.get(u,0) for u in('v1','v3')})
  # بعد القفل: الجوائز والتاج
  C.evaluate("__xo(5*3600e3+300e3)");C.reload();C.wait_for_function("window.__ct&&__ct.S()",timeout=90000);C.wait_for_timeout(8000);g0=C.evaluate("[__ct.S().gems,__ct.S().palC]");O(C);C.screenshot(path='/tmp/x6.png');print('جوائز',g0,C.evaluate("[__ct.S().gems,__ct.S().palC]"));C.evaluate("document.querySelectorAll('.wz,.rwd,.chx').forEach(e=>e.remove())");C.evaluate("%s;__po()"%PO);C.wait_for_timeout(1000);C.screenshot(path='/tmp/x7.png')
  C.reload();C.wait_for_function("window.__ct&&__ct.S()",timeout=90000);C.wait_for_timeout(8000);O(C);print('ما تتكرر',C.evaluate("__ct.S().gems"))
  print(er)
except Exception as e:print('ERR',str(e)[:300])
finally:
 print(er);sv.terminate();nd.terminate()
