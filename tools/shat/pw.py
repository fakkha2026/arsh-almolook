import subprocess,time,json,os,urllib.request as ur
os.environ['NO_PROXY']='127.0.0.1';os.chdir('/tmp/sh')
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);nd=subprocess.Popen(['node','run.mjs'],stdout=subprocess.DEVNULL,stderr=open('nd.log','w'));time.sleep(1.5)
op=ur.build_opener(ur.ProxyHandler({}))
def post(p,o):return op.open(ur.Request('http://127.0.0.1:8200'+p,data=json.dumps(o).encode())).read()
def db(p):return json.loads(op.open('http://127.0.0.1:8200/db?'+p).read())
FB=open('fb.js').read();U='http://127.0.0.1:8123/arsh-almolook/dev/?night=0';er=[]
def fwd(r):
  q=r.request
  if q.method=='OPTIONS':return r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'})
  try:x=op.open(ur.Request('http://127.0.0.1:8200'+q.url.split('.dev',1)[1],data=(q.post_data or '').encode(),headers={'Authorization':q.headers.get('authorization','')}));st,bd=x.status,x.read()
  except Exception as e:st,bd=getattr(e,'code',500),e.read() if hasattr(e,'read') else b'{}'
  if '/wc/' in q.url:print('  >',q.headers.get('authorization','')[7:],q.url.split('.dev',1)[1],(q.post_data or '')[:90],'=>',bd.decode()[:160])
  r.fulfill(status=st,body=bd,headers={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'})
def boot(b,uid,loc,city=None):
  c=b.new_context(viewport={'width':402,'height':860},device_scale_factor=2,has_touch=True,locale=loc)
  c.route('**/*',lambda r:r.fulfill(status=200,body='',headers={'Content-Type':'text/javascript'}) if '/dev/fb.js' in r.request.url and uid!='u0' else fwd(r) if 'arsh-server' in r.request.url else r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  c.add_init_script(f"window.__UID='{uid}';setInterval(()=>{{const b=document.querySelector('#load.done #fskip');if(b)b.click()}},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1');\n"+(FB if uid!='u0' else '')+(f";if(!localStorage.ij){{localStorage.ij=1;localStorage.setItem('sahra_city',{json.dumps(city)})}}" if city else ''))
  g=c.new_page();g.on('pageerror',lambda e:er.append(uid+': '+str(e.stack)[:420]));g.on('dialog',lambda d:d.accept());g.goto(U);return g
R="document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove())"
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  g=boot(b,'u0','ar-SA');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  C=lambda nm:g.evaluate('''nm=>{const s=JSON.parse(localStorage.sahra_city);s.name=nm;s.tut='done';for(const b of s.blds)if(b.t==='th')b.lv=12;s.ally=null;return JSON.stringify(s)}''',nm)
  c1,c2=C('سعد'),C('Ivan');g.context.close()
  post('/set',{'p':'pub/v1','o':{'nm':'سعد','aid':'A1','ar':5,'al':'NMR','th':12,'civ':'ar','pw':4000000}});post('/set',{'p':'alliances/A1/mem/v1','o':{'r':5,'j':1}});post('/set',{'p':'alliances/A1','o':{'lead':'v1'}})
  post('/set',{'p':'pub/v2','o':{'nm':'Ivan','aid':'','al':'','th':12,'civ':'vk','pw':2500000,'kp':1200}})
  k=lambda g,s:(g.evaluate("s=>{const e=document.querySelector(s);if(!e)throw new Error('ما لقيت '+s);e.click()}",s),g.wait_for_timeout(700))
  A=boot(b,'v1','ar-SA',c1);A.wait_for_function("window.__ct&&__ct.S()",timeout=90000);A.wait_for_timeout(8000);A.evaluate(R)
  I=boot(b,'v2','ru-RU',c2);I.wait_for_function("window.__ct&&__ct.S()",timeout=90000);I.wait_for_timeout(8000);I.evaluate(R)
  print('شريط بدون تحالف',I.evaluate("document.querySelector('#cchat').innerText"))
  k(I,'#cchat');k(A,'#cchat');A.screenshot(path='1.png');k(A,'[data-a=chtab][data-v=w]')
  def say(g,t):g.fill('#chIn',t);k(g,'[data-a=chs]');g.wait_for_timeout(1500)
  say(A,'السلام عليكم، مين يبي تحالف قوي؟');say(I,'Привет! Я ищу активный альянс');say(A,'سريعة');print('رجع النص',A.evaluate("chIn.value"));
  I.screenshot(path='2.png');k(I,'.chtr');I.screenshot(path='3.png');I.wait_for_timeout(1500);I.screenshot(path='4.png')
  k(A,'.chtr');A.wait_for_timeout(1500);A.screenshot(path='5.png')
  k(A,'.chav[data-a=wcpf]');A.wait_for_timeout(800);A.screenshot(path='6.png');k(A,'[data-w=rep]');A.wait_for_timeout(800);k(A,'.chav[data-a=wcpf]');k(A,'[data-w=hid]');A.wait_for_timeout(500);A.screenshot(path='7.png');k(A,'.chhid');k(A,'[data-w=hid]')
  k(A,'[data-a=chlang]');A.screenshot(path='8.png');k(A,'.lnb[data-l=en]');k(A,'.ax');A.wait_for_timeout(500);print('بعد تغيير اللغة',A.evaluate("[...document.querySelectorAll('.chtr')].map(e=>e.textContent)"))
  # قراءة فوق والرسالة الجديدة ما تنزّله
  for i in range(30):post('/set',{'p':'config/wchat','o':{'m':[{'i':'abcdef%d'%j,'u':'v2','nm':'Ivan','tg':'','civ':'vk','tx':'msg %d'%j,'t':1} for j in range(20+i)]}}) if i in(0,29) else None;A.wait_for_timeout(900 if i in(0,29) else 0);i==0 and A.evaluate("chList.scrollTop=100")
  print('مكان القراءة',A.evaluate("[chList.scrollTop,chList.scrollHeight]"))
  k(A,'[data-a=chtab][data-v=a]');say(A,'هلا بالتحالف');A.screenshot(path='9.png')
  k(I,'[data-a=chtab][data-v=a]');I.screenshot(path='10.png')
  A.set_viewport_size({'width':860,'height':402});A.wait_for_timeout(1200);k(A,'[data-a=chtab][data-v=w]');A.screenshot(path='11.png')
  print('أخطاء',er)
finally:sv.kill();nd.kill()
