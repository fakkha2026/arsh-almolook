import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');x=b.new_context(viewport={'width':393,'height':780},device_scale_factor=1.5,has_touch=True)
  x.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
  g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('response',lambda r:er.append(r.url) if r.status==404 else 0);g.goto('http://127.0.0.1:8123/arsh-almolook/dev/?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  E=lambda q:g.evaluate(q)
  sh=lambda n:(g.wait_for_timeout(700),g.screenshot(path=f'/tmp/sh/t{n}.png'))
  k=lambda q,t=250:(g.evaluate("q=>{const e=document.querySelector(q);if(!e)throw new Error('ما لقيت '+q);e.click()}",q),g.wait_for_timeout(t))
  E("()=>{document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());const s=__ct.S();s.tut='done';s.gear={helm:'l',chest:'r',belt:'c'};__ct.fns.tmWin('glove',0)}")
  print('مقفل',E("(()=>{const b=document.getElementById('tmUp');return [b.disabled,b.textContent]})()"))
  E("()=>{const s=__ct.S();s.blds.find(b=>b.t==='th').lv=25;Object.assign(s.items,{tm_g:5,tm_d:5,tm_j:0});__ct.fns.tmWin('glove')}");sh(1)
  p0=E("__ct.fns.power()");k('[data-tmi="0"]');sh(2);k('#tmUp');sh(3)
  print('م١',E("[__ct.S().tmm.glove,__ct.S().items.tm_g,__ct.fns.bon('atk_arc'),__ct.fns.bon('hp_arc'),__ct.fns.bon('atk_inf'),__ct.fns.power()]"),p0)
  k('#tmUp');sh(4);print('ناقص',E("[__ct.S().tmm.glove[0],!!document.querySelector('.tmsh')]"));k('.tmsh .ax')
  E("()=>Object.assign(__ct.S().items,{tm_g:9e3,tm_d:9e3,tm_j:260})");G=E("__ct.S().items.tm_g")
  E("()=>__ct.fns.tmWin('glove',0)");n=1
  while E("!!document.getElementById('tmUp')") and n<100:
   if n==6:sh(5)
   k('#tmUp',30);n+=1
  print('خطوات',n,E("[__ct.S().items.tm_g,__ct.S().items.tm_d,__ct.S().items.tm_j,__ct.fns.bon('atk_arc')]"));sh(6)
  E("()=>{const s=__ct.S();s.tmm={helm:[1,2,3],chest:[8,12,16],glove:[63,20,24],neck:[0,1,0],belt:[40,45,50],boot:[4,4,0]};__ct.fns.tmWin('chest',2)}");sh(7)
  E("()=>{const s=__ct.S();s.tmm.chest[2]=33;s.items.tm_j=0;__ct.fns.tmWin('chest',2)}");k('[data-tmo="tm_j"]');k('[data-tmx="tm_g"]');sh(8);print('تبديل',E("[__ct.S().items.tm_g,__ct.S().items.tm_j]"))
  E("__ct.fns.govWin()");sh(9);k('.pfst [data-tmk="belt"]');print(E("document.querySelector('#cwin [data-v]').dataset.v"));E("__ct.fns.gearWin('helm')");sh(10)
  E("__ct.fns.bagWin('oth')");sh(11)
  g.set_viewport_size({'width':375,'height':640});E("__ct.fns.tmWin('chest',2)");sh(12)
  print(er)
finally:sv.kill()
