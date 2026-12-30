import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':402,'height':760},device_scale_factor=2,has_touch=True)
  c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  c.add_init_script("localStorage.setItem('sahra_civ','ar');setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300)")
  g=c.new_page();g.on('pageerror',lambda e:er.append(str(e.stack)[:300]));g.goto('http://127.0.0.1:8123/arsh-almolook/dev/?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(3000)
  g.evaluate("(()=>{const S=__ct.S();S.tut='done';S.heroes=['ar'];S.team=['ar'];S.items.gkey=92;document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());S.blds.push({id:99,t:'tav',i:60,j:60,lv:5})})()")
  g.evaluate("(()=>{const I=__ct.S().items;I.gr_belt_r=20;I.gr_belt_c=19;I.gr_belt_l=0})()")
  T="[...document.querySelectorAll('#grMg,#bMg')].map(b=>b.textContent+' '+b.disabled).join()";I="(()=>{const I=__ct.S().items;return [I.gr_belt_c,I.gr_belt_r,I.gr_belt_l].join()})()"
  g.evaluate("__CW.bagWin()");g.wait_for_timeout(700)
  g.evaluate("[...document.querySelectorAll('#cwin button')].filter(b=>/عتاد/.test(b.textContent)).forEach(b=>b.click())");g.wait_for_timeout(500)
  for n in ['r','c']:
   g.evaluate("n=>{const i=[...document.querySelectorAll('#cwin img')].find(i=>i.src.includes('gr_belt_'+n));if(i)i.closest('button').click()}",n);g.wait_for_timeout(500);print(n,g.evaluate(T))
   g.screenshot(path='/tmp/m_'+n+'.png')
   if n=='r':g.evaluate("document.querySelector('#bMg').click()");g.wait_for_timeout(500);print(g.evaluate(I))
  print(g.evaluate(I),er)
finally:sv.terminate()
