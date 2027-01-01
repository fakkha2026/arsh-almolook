# اختيار الحاكم من الملف (RT: dev/ أو اللاعبين)
import subprocess,time,sys
from playwright.sync_api import sync_playwright
RT='' if 'pl' in sys.argv else 'dev/';PT='8151' if RT else '8152'
sv=subprocess.Popen(['python3','-m','http.server',PT,'-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');x=b.new_context(viewport={'width':393,'height':780},device_scale_factor=1.5,has_touch=True)
  x.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
  g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));U=f'http://127.0.0.1:{PT}/arsh-almolook/{RT}?night=0';g.goto(U);RD="window.__ct&&__ct.S()";g.wait_for_function(RD,timeout=90000);g.wait_for_timeout(3500)
  E=g.evaluate;E("()=>{document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());const s=__ct.S();s.tut='done';s.heroes=['ar','fr','es','mn','vk','joan','roland','diego'];s.team=['ar'];__ct.fns.govWin()}");g.wait_for_timeout(800)
  sr=lambda:E("document.querySelector('.pfh').getAttribute('src')");a=sr();print('فوق',E("(()=>{const e=document.elementFromPoint(196,200);return e.tagName+'.'+e.className})()"));print('معالج',E("typeof document.querySelector('.pfh').onclick"));g.touchscreen.tap(196,200);g.wait_for_timeout(900);g.screenshot(path='/tmp/sh/h1.png');print('القائمة',E("document.querySelectorAll('[data-gv]').length"))
  E("document.querySelector('[data-gv=vk]').click()");g.wait_for_timeout(900);print(a,'->',sr(),E("__ct.S().team.join()"),E("document.getElementById('cmeav').getAttribute('src')"));g.screenshot(path='/tmp/sh/h2.png')
  g.reload();g.wait_for_function(RD,timeout=90000);g.wait_for_timeout(2500);print('بعد التحديث',E("__ct.S().gov"));print('أخطاء',er)
finally:sv.kill()
