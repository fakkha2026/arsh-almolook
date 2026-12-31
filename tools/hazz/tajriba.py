import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');x=b.new_context(viewport={'width':402,'height':780},device_scale_factor=2,has_touch=True)
  x.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
  g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('dialog',lambda d:d.accept());g.goto('http://127.0.0.1:8123/arsh-almolook/dev/?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  g.evaluate("()=>{document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());const s=__ct.S();s.tut='done';s.gems=50000;__CW.evWin('login')}");g.wait_for_timeout(700);g.screenshot(path='l1.png')
  k=lambda q,t=800:(g.evaluate("q=>{const e=document.querySelector(q);if(!e)throw new Error('ما لقيت '+q);e.click()}",q),g.wait_for_timeout(t))
  k('[data-et=luck]',1500);g.screenshot(path='l2.png')
  k('[data-lks="1"]');g.screenshot(path='l3.png');k('[data-b="0"]');k('[data-b="10"]');k('[data-b="10"]');print('عملات',g.evaluate("[__ct.S().lk.c,__ct.S().gems]"));k('.lkov .lkx')
  k('[data-lk=hero]');g.screenshot(path='l4.png');k('[data-h=roland]',1200)
  k('[data-lks="1"]',2000);g.screenshot(path='l5.png');g.wait_for_timeout(2600);g.screenshot(path='l6.png');k('.lkx');k('[data-lks="10"]',4800);g.screenshot(path='l7.png');k('.lkx')
  g.wait_for_timeout(500);g.screenshot(path='l8.png');print(g.evaluate("JSON.stringify(__ct.S().lk)"));k('[data-lkm="0"]');print('بعد الصندوق',g.evaluate("JSON.stringify(__ct.S().lk.got)"));k('.lkx');k('[data-lkm="4"]');g.screenshot(path='l9.png');k('.lkx')
  print('حد اليوم',g.evaluate("""async()=>{const L=__ct.S().lk;L.c=999;L.sk=1;let n=0;while(L.n<150&&n<200){document.querySelector('[data-lks="10"]:not(:disabled)')?.click();if(L.n>140&&L.n<150)document.querySelector('[data-lks="1"]')?.click();document.querySelectorAll('.lkov').forEach(e=>e.remove());n++}return [L.n,L.t,L.c,document.querySelector('[data-lks="1"]').disabled]}"""))
  x.set_default_timeout(5000);g.set_viewport_size({'width':860,'height':402});g.wait_for_timeout(1500);g.evaluate("__CW.evWin('luck')");g.wait_for_timeout(800);g.screenshot(path='l10.png')
  print(er)
finally:sv.kill()
