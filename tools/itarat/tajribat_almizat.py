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
  g.evaluate("(()=>{const S=__ct.S();S.blds.push({id:98,t:'hos',i:50,j:50,lv:5})})()")
  E="['atk_inf','atk_cav','atk_arc','atk_sie','def_inf','hp_sie','all','march','res','hos','frloot'].map(k=>k+':'+City.tv(k).toFixed(3)).join(' ')"
  B=g.evaluate(E);print('بدون',B)
  g.evaluate("(()=>{const S=__ct.S();window.IDS=['dragon','wolf','sea','valhalla','shadow','volcano','steel','icelord','bolt','pumpkin','pinkc','aurora']})()")
  for x in g.evaluate("IDS"):
    g.evaluate("x=>{__ct.S().frm=x}",x);a=g.evaluate(E).split();b0=B.split();lk=[u for u,v in zip(a,b0) if u!=v]
    g.evaluate("x=>{const S=__ct.S();S.trc=S.trc||{};window.K0=JSON.stringify(S.trc);['win','kp','scout','pw','rk','pal','gg','qst','res','evn','hlp','all'].forEach(k=>S.trc[k]=3)}",x);a=g.evaluate(E).split();print(x,'مقفول:',lk,'مفتوح:',[u for u,v in zip(a,b0) if u!=v]);g.evaluate("__ct.S().trc=JSON.parse(K0)")
  g.evaluate("(()=>{const S=__ct.S();S.frm='';['win','kp'].forEach(k=>S.trc[k]=3)})()");g.evaluate("window.__CW.frWin?__CW.frWin('dragon'):0");g.wait_for_timeout(900);g.screenshot(path='/tmp/k0.png')
  if g.locator('[data-frp]').count():g.evaluate("document.querySelector('[data-frp]').click()");g.wait_for_timeout(900);g.screenshot(path='/tmp/k1.png');g.evaluate("document.querySelector('.frgr').scrollIntoView()");g.wait_for_timeout(500);g.screenshot(path='/tmp/k2.png');print(g.evaluate(E))
  print(er)
finally:sv.terminate()
