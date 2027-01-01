# الصفحات تبقى مفتوحة بعد الترقية/العلاج
import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');x=b.new_context(viewport={'width':393,'height':780},device_scale_factor=1.5,has_touch=True)
  x.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
  g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('dialog',lambda d:d.accept());g.goto('http://127.0.0.1:8123/arsh-almolook/dev/?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(4000)
  E=g.evaluate;T=lambda:E("[cwin.classList.contains('on'),(cwin.querySelector('b,h2,h3')||{}).innerText]")
  k=lambda q,t=500:(E("q=>{const e=document.querySelector(q);if(!e)throw new Error('ما لقيت '+q);e.click()}",q),g.wait_for_timeout(t))
  E("()=>{document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());const s=__ct.S();s.tut='done';s.gems=5e6;for(const r in s.res)s.res[r]=5e7;s.blds.find(b=>b.t==='th').lv=8;if(!s.blds.some(b=>b.t==='hos'))s.blds.push({id:++s.nid,t:'hos',i:2,j:2,lv:3})}")
  lv=lambda t:E("t=>t==='wall'?__ct.S().wall:__ct.S().blds.find(b=>b.t===t).lv",t)
  for t in ('hos','wall'):
   i=E("t=>t==='wall'?'wall':__ct.S().blds.find(b=>b.t===t).id",t);E("i=>{__ct.selB(i);__ct.fns.upWin()}",i);a=lv(t)
   k('#uNow');k('#uNow');print(t,'فوري مرتين',a,'->',lv(t),T())
   k('#uGo');print(' ترقية بالوقت:',T(),E("!!document.getElementById('urun')"));g.screenshot(path=f'/tmp/sh/s_{t}.png')
   if t=='hos':
    k('#uSp');k('#spG',900);print(' بعد التسريع:',lv(t),T(),E("!!document.getElementById('uNow')&&!document.getElementById('urun')"))
   else:
    E("()=>{__ct.S().jobs.forEach(j=>j.end=Date.now()+1500)}");g.wait_for_timeout(3000);print(' خلص لحاله:',lv(t),T(),E("!!document.getElementById('uNow')&&!document.getElementById('urun')"))
  E("()=>[...cwin.querySelectorAll('button')].find(b=>/إغلاق|رجوع|خروج/.test(b.ariaLabel||'')||b.className==='x').click()");g.wait_for_timeout(400);print('خروج',T()[0])
  # أعلى مستوى يحتاج القاعة
  E("()=>{const s=__ct.S();s.blds.find(b=>b.t==='hos').lv=7;__ct.selB(s.blds.find(b=>b.t==='hos').id);__ct.fns.upWin()}");k('#uNow');print('وصل القاعة',lv('hos'),T(),E("document.getElementById('uNow').disabled"))
  E("()=>{const s=__ct.S();s.wounded={inf:300,arc:200,cav:0,sie:0};__ct.fns.healWin()}");k('[data-ha=\"none\"]');k('[data-hd=\"inf\"][data-v=\"max\"]');k('#hNow');print('علاج فوري جزئي',E("JSON.stringify(__ct.S().wounded)"),T())
  k('#hGo');print('علاج بالوقت',T());g.screenshot(path='/tmp/sh/s_heal.png');k('#spG',900);print('خلص العلاج',T(),E("cwin.innerText.slice(0,60)"));g.screenshot(path='/tmp/sh/s_heal2.png')
  print('أخطاء',er)
finally:sv.kill()
