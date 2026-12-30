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
  g.evaluate("window.__CW&&(__CW.chestWin())");g.wait_for_timeout(700)
  tap=lambda s:(g.locator(s).first.click(),g.wait_for_timeout(700))
  tap('#cOds');g.screenshot(path='/tmp/od.png');g.evaluate('__CW.chestWin()');g.wait_for_timeout(500)
  tap('#cGoldK');g.screenshot(path='/tmp/k0.png');tap('.kqc button:nth-child(3)');g.screenshot(path='/tmp/k1.png')
  J="(()=>{const S=__ct.S();return JSON.stringify([S.items,S.heroes,S.hsh,S.res.food])})()";print(g.evaluate(J));tap('.kq .qb');print(g.evaluate(J));g.wait_for_timeout(2500);g.screenshot(path='/tmp/k2.png');n=0
  while g.locator('#hOk').count() and n<9:tap('#hOk');n+=1
  print('قادة',n);g.wait_for_timeout(1500);g.screenshot(path='/tmp/k3.png');tap('#rOk');tap('#cGoldK');tap('.kqc button:nth-child(4)');tap('.kq .qb');g.wait_for_timeout(2500)
  while g.locator('#hOk').count():tap('#hOk')
  g.wait_for_timeout(1500);g.screenshot(path='/tmp/k4.png');print(g.evaluate(J),er)
finally:sv.terminate()
