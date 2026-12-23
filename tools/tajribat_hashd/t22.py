import subprocess,time,json,os,urllib.request as ur
os.environ['NO_PROXY']='127.0.0.1'
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);nd=subprocess.Popen(['node','/tmp/sv/run.mjs'],stdout=subprocess.DEVNULL,stderr=open('/tmp/w/nd.log','w'));time.sleep(1.5)
op=ur.build_opener(ur.ProxyHandler({}))
def post(p,o):return op.open(ur.Request('http://127.0.0.1:8200'+p,data=json.dumps(o).encode(),headers={'Content-Type':'text/plain'})).read()
def db(p):return json.loads(op.open('http://127.0.0.1:8200/db?'+p).read())
FB=open('fb.js').read();U='http://127.0.0.1:8123/arsh-almolook/dev/';er=[]
def fwd(r):
  q=r.request
  if q.method=='OPTIONS':return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
  try:
    x=op.open(ur.Request('http://127.0.0.1:8200'+q.url.split('.dev',1)[1],data=(q.post_data or '').encode(),headers={'Authorization':q.headers.get('authorization','')}));st,bd=x.status,x.read()
  except Exception as e:st,bd=getattr(e,'code',500),e.read() if hasattr(e,'read') else b'{}'
  r.fulfill(status=st,body=bd,headers={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'})
def boot(b,uid,city=None):
  c=b.new_context(viewport={'width':430,'height':860},device_scale_factor=2,has_touch=True)
  c.route('**/*',lambda r:r.fulfill(status=200,body='',headers={'Content-Type':'text/javascript'}) if '/dev/fb.js' in r.request.url and uid!='u0' else fwd(r) if 'arsh-server' in r.request.url else r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  c.add_init_script(f"window.__UID='{uid}';localStorage.setItem('sahra_civ','ar');window.__adv=0;{{const p=performance.now.bind(performance);performance.now=()=>p()+__adv}}\n"+(FB if uid!='u0' else '')+(f";if(!localStorage.ij){{localStorage.ij=1;localStorage.setItem('sahra_city',{json.dumps(city)})}}" if city else ''))
  g=c.new_page();g.on('pageerror',lambda e:er.append(uid+': '+str(e.stack)[:420]));g.goto(U);return g
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  g=boot(b,'u0');g.wait_for_timeout(19000)
  C=lambda nm:g.evaluate('''nm=>{const s=JSON.parse(localStorage.sahra_city);s.name=nm;s.tut='done';s.troops={inf:200000,arc:0,cav:0,sie:0};s.tiers={inf:[0,0,0,0,200000]};s.ally=null;return JSON.stringify(s)}''',nm)
  c1,c2=C('سعد'),C('فهد');g.context.close()
  A=boot(b,'u1',c1);B=boot(b,'u2',c2);A.wait_for_timeout(20000);A.screenshot(path='q0.png')
  T=lambda g:g.evaluate("(()=>{const s=JSON.parse(localStorage.sahra_city);return {جنود:s.troops.inf,برا:s.away&&s.away.inf||0,جرحى:s.wounded.inf|0,طعام:Math.round(s.res.food),رحلة:s.rl?(s.rl.go?'انطلق':'ينتظر'):null}})()")
  print('تحالف',A.evaluate("City.raMe()"),B.evaluate("City.raMe()"));print('أ',T(A),'ب',T(B))
  k=lambda g,s:(g.evaluate("s=>{const e=document.querySelector(s);if(!e)throw new Error('ما لقيت '+s);e.click()}",s),g.wait_for_timeout(700))
  A.evaluate("document.querySelectorAll('.wz,.tut').forEach(e=>e.remove());document.getElementById('cmap').click()");A.wait_for_timeout(4000)
  A.evaluate("window.rkSearch()");k(A,'.k6i[data-t=bear]');k(A,'.k6g');A.wait_for_timeout(2500);k(A,'#mpop [data-x=ral]');k(A,'#mpop [data-w="5"]');A.screenshot(path='q0.png');k(A,'#mpop [data-x=go]');A.wait_for_timeout(2500)
  B.evaluate("document.getElementById('cmap').click()");B.wait_for_timeout(5000)
  RID=lambda:list((db('alliances/A1').get('ral') or {}))
  def join(g):
    g.evaluate("id=>WMap.ralWin(id)",RID()[0]);g.wait_for_timeout(500);k(g,'#mpop [data-x=rj]');k(g,'#mpop [data-x=go]');g.wait_for_timeout(2000)
  join(B);print('١ انضم ب',T(B));B.evaluate("id=>WMap.ralWin(id)",RID()[0]);B.wait_for_timeout(300);k(B,'#mpop [data-x=rc]');B.wait_for_timeout(2000);print('١ انسحب ب',T(B),'الباقين',[list(r['j']) for r in db('alliances/A1')['ral'].values()])
  join(B);A.reload();B.wait_for_timeout(18000);print('٢ القائد طلع ورجع وهو ينتظر',T(A));A.evaluate("document.getElementById('cmap').click()");A.wait_for_timeout(3500)
  k(A,'#mral');k(A,'#mpop [data-x=rc]');A.wait_for_timeout(2000);print('٢ القائد لغى',T(A),RID());B.wait_for_timeout(16000);print('٢ ب رجع جيشه',T(B),'| شاشته:',B.evaluate("document.getElementById('mral').className"))
  A.evaluate("window.rkSearch()");k(A,'.k6i[data-t=bear]');k(A,'.k6g');A.wait_for_timeout(2500);k(A,'#mpop [data-x=ral]');k(A,'#mpop [data-w="5"]');k(A,'#mpop [data-x=go]');A.wait_for_timeout(2500)
  post('/ff',{'ms':297000});A.wait_for_timeout(9000)
  rep="(()=>{const r=(City.reports()||[]).filter(r=>r.ral)[0];return r?JSON.stringify({فوز:r.win,موارد:r.loot,أغراض:r.it||0}):''})()"
  for i in range(40):
    A.evaluate("if(WMap.mq().length)__adv+=WMap.mq().some(m=>m.ph==='fight')?3e3:4e4");A.wait_for_timeout(1500);da=A.evaluate(rep)
    if da:break
  print('٣ حشد لحاله ضعيف',da,T(A));print(er)
finally:
 sv.terminate();nd.terminate()
