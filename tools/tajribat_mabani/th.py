import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');x=b.new_context(viewport={'width':402,'height':860},device_scale_factor=2,has_touch=True)
  x.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
  g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('dialog',lambda d:d.accept());g.goto('http://127.0.0.1:8123/arsh-almolook/dev/?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  print('ct',g.evaluate("Object.keys(__ct).join(',')")[:400])
  def load(js):
   g.evaluate("js=>{const s=JSON.parse(localStorage.sahra_city||JSON.stringify(__ct.S()));s.tut='done';s.res={food:9e8,wood:9e8,stone:9e8,gold:9e8};s.gems=9e6;s.jobs=[];(new Function('s',js))(s);window.__keep=JSON.stringify(s)}",js)
   k=g.evaluate("__keep");x.add_init_script("localStorage.setItem('sahra_city',%r)"%k if False else "if(!sessionStorage.q%d){sessionStorage.q%d=1;localStorage.setItem('sahra_city',%s)}"%(load.n,load.n,__import__('json').dumps(k)));load.n+=1
   g.reload();g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000);g.evaluate("document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove())")
  load.n=0
  def openup(t):
   g.evaluate("closeWin=0,0") if False else None
   r=g.evaluate("t=>{const s=__ct.S(),b=s.blds.find(b=>b.t===t);__ct.selB(b.id);__ct.fns.upWin();return 1}",t);g.wait_for_timeout(600);return r
  load("for(const b of s.blds)b.lv=b.t==='th'?5:3;s.blds.find(b=>b.t==='bar').lv=5")
  print(openup('th'));g.screenshot(path='/tmp/sh/t1.png');print(g.evaluate("[(document.querySelector('.need')||{}).textContent,uGo.disabled,uNow.disabled,[...document.querySelectorAll('.lagb')].map(e=>e.innerText.replace(/\\n/g,' '))]"))
  g.evaluate("document.querySelector('.lagb:last-child').click()");g.wait_for_timeout(1500);g.screenshot(path='/tmp/sh/t2.png')
  openup('th');g.evaluate("document.querySelector('.lagb').click()");g.wait_for_timeout(1000);g.screenshot(path='/tmp/sh/t3.png');g.evaluate("bmenu.classList.remove('on')")
  g.evaluate("""()=>{const s=__ct.S();let id=900;for(const [t,n] of Object.entries({arc:1,sta:1,sie:1,tav:1,hos:1,aca:1,sto:1,trade:1}))if(!s.blds.some(b=>b.t===t))s.blds.push({id:id++,t,i:1,j:1,lv:5});for(const b of s.blds)b.lv=5}""")
  openup('th');print('كلها ٥',g.evaluate("[(document.querySelector('.need')||{}).textContent,uGo.disabled,uNow.disabled]"));g.evaluate("uNow.click()");g.wait_for_timeout(500);print('القاعة',g.evaluate("__ct.S().blds.find(b=>b.t==='th').lv"))
  openup('th');print('بعدها',g.evaluate("[document.querySelector('.need').textContent,document.querySelectorAll('.lagb').length,uNow.disabled]"))
  openup('bar');print('ثكنات ٥→٦',g.evaluate("[(document.querySelector('.need')||{}).textContent,uNow.disabled]"))
  g.evaluate("()=>{const s=__ct.S();for(const b of s.blds)b.lv=6;s.blds.push({id:990,t:'farm',i:1,j:1,lv:2});s.blds.push({id:991,t:'qua',i:1,j:1,lv:6})}");openup('th');print('مزرعة ثانية ٢',g.evaluate("[(document.querySelector('.need')||{}).textContent,uNow.disabled]"))
  g.evaluate("()=>{for(const b of __ct.S().blds)b.lv=1}");openup('th');print('قاعة ١',g.evaluate("[(document.querySelector('.need')||{}).textContent,uNow.disabled]"))
  print(er)
finally:sv.kill()
