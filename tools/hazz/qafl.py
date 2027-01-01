# فحص قفل/فتح فعالية الحظ (المطوّر ولاعب عادي) ووقت/سعر التدريب. يحتاج /tmp/srv/arsh-almolook و tools/tajribat_harb/fb.js
import subprocess,time,json,urllib.parse,os
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));DEV='o5js8T8pWJPMcrik4ny4H00LjZK2';DB={};er=[]
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);FB=open(R+'/tools/tajribat_harb/fb.js').read()
def db(r):
 u=r.request.url;H={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'}
 if '/set' in u:
  o=json.loads(r.request.post_data);DB.setdefault(o['p'],{}).update(o['o'] or {});return r.fulfill(status=200,body='{}',headers=H)
 p=urllib.parse.unquote(u.split('?',1)[1]);r.fulfill(status=200,body=json.dumps(DB.get(p) if p.count('/')%2 else []),headers=H)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  def op(uid,RT='dev/'):
   x=b.new_context(viewport={'width':393,'height':660},device_scale_factor=1.5,has_touch=True)
   def rt(r):
    u=r.request.url
    if ':8200' in u:return db(r)
    if u.split('?')[0].endswith('/fb.js'):return r.fulfill(status=200,body='window.__UID="'+uid+'";'+FB,headers={'Content-Type':'text/javascript'})
    return r.continue_() if '127.0.0.1' in u or u.startswith(('data:','blob:')) else r.abort()
   x.route('**/*',rt);x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
   g=x.new_page();g.on('dialog',lambda d:(print('  سؤال:',d.message),d.accept()));g.on('pageerror',lambda e:er.append(str(e)[:300]));g.goto(f'http://127.0.0.1:8123/arsh-almolook/{RT}?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
   g.evaluate("()=>{document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());const s=__ct.S();s.tut='done';s.gems=1e5;s.res={food:9e6,wood:9e6,stone:9e6,gold:9e6}}");return g
  ev=lambda g:(g.evaluate("document.getElementById('cevt').click()"),g.wait_for_timeout(700))
  tabs=lambda g:g.evaluate("[...document.querySelectorAll('[data-et]')].map(e=>e.innerText.trim().replace(/\\s+/g,' ')).join(' | ')")
  D=op(DEV);P=op('u1');ev(D);ev(P);print('مطوّر',tabs(D));print('لاعب',tabs(P))
  P.evaluate("document.querySelector('[data-et=luck]').click()");print('زر القفل عند اللاعب:',P.evaluate("!!document.querySelector('[data-lk=tog]')"))
  D.evaluate("document.querySelector('[data-et=luck]').click()");D.wait_for_timeout(1500);D.screenshot(path='/tmp/sh/q1.png')
  D.evaluate("document.querySelector('[data-lk=tog]').click()");D.wait_for_timeout(1500);D.screenshot(path='/tmp/sh/q2.png');print('السحابة',DB.get('config/game'));print('مطوّر بعد القفل',tabs(D))
  P.wait_for_timeout(2500);print('لاعب مفتوحة عنده الصفحة',tabs(P));P.reload();P.wait_for_function("window.__ct&&__ct.S()",timeout=90000);P.wait_for_timeout(5000);ev(P);print('لاعب بعد الدخول',tabs(P))
  D.evaluate("document.querySelector('[data-lk=tog]').click()");D.wait_for_timeout(1200);print('السحابة',DB.get('config/game'));P.reload();P.wait_for_function("window.__ct&&__ct.S()",timeout=90000);P.wait_for_timeout(5000);ev(P);print('لاعب بعد الفتح',tabs(P))
  T=op('u2','');
  for n,g in (('dev',D),('pl',T)):
   g.evaluate("()=>{const s=__ct.S();s.tut='done';s.tiers=s.tiers||{};s.blds.find(b=>b.t==='bar').lv=30;s.acad=Object.assign(s.acad||{},{t2_inf:1,t3_inf:1,t4_inf:1,t5_inf:1});const i=s.blds.find(b=>b.t==='bar').id;__ct.selB(i);__ct.act('train')}");g.wait_for_timeout(900)
   for i in range(5):
    g.evaluate("i=>{document.querySelector(`[data-ti=\"${i}\"]`).click();const r=document.getElementById('tr');r.value=2000;r.oninput({target:r})}",i);print(n,i+1,g.evaluate("[document.getElementById('to').textContent,document.getElementById('tt').textContent,document.getElementById('tg').textContent].join(' / ')"))
   g.screenshot(path=f'/tmp/sh/t_{n}.png');a=g.evaluate("__ct.S().gems");g.evaluate("document.getElementById('tNow').click()");g.wait_for_timeout(400);print('  خصم الفوري',a-g.evaluate("__ct.S().gems"))
   g.evaluate("document.getElementById('tGo').click()");g.wait_for_timeout(400);g.evaluate("document.getElementById('tSp').click()");g.wait_for_timeout(600);print('  تسريع',g.evaluate("(document.getElementById('spG')||{}).innerText"))
  print('أخطاء',er)
finally:sv.kill()
