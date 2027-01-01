# بعد شيل أيقونة «البناء»: درس لاعب جديد كامل بضغطات حقيقية + كتابة الكمية بالحقيبة
import subprocess,time,sys
from playwright.sync_api import sync_playwright
RT='' if 'pl' in sys.argv else 'dev/';PT='8182' if RT=='' else '8181'
sv=subprocess.Popen(['python3','-m','http.server',PT,'-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);x=b.new_context(viewport={'width':393,'height':780},device_scale_factor=1,has_touch=True)
  x.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
  g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('dialog',lambda d:d.accept());g.goto(f'http://127.0.0.1:{PT}/arsh-almolook/{RT}?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(3500);E=g.evaluate
  print('أزرار الشريط',E("[...document.querySelectorAll('#cnav .fab')].map(b=>b.innerText.trim().split('\\n')[0]).join(' | ')"))
  last=None;same=0;shot=0
  for n in range(400):
   st=E("(()=>{const s=__ct.S(),d=document.getElementById('tdlg'),a=document.getElementById('tarr');return {t:s.tut,i:s.tutI,d:!!(d&&d.classList.contains('on')),a:!!(a&&(a.classList.contains('on')||getComputedStyle(a).display!=='none'&&a.getBoundingClientRect().width))}})()")
   if st['t']=='done':print('الدرس خلص ✓ مباني',E("__ct.S().blds.map(b=>b.t).join()"));break
   if st['i']!=last:last=st['i'];same=0
   same+=1
   if same>60:print('وقف عند الخطوة',st);g.screenshot(path='/tmp/wv/dars.png');break
   if st['d']:E("document.getElementById('tdlg').click()");g.wait_for_timeout(120);continue
   # الضغط على المطلوب
   q=E("""()=>{const on=s=>{const e=document.querySelector(s);return e&&e.getBoundingClientRect().width?e:null};const p=on('#city.placing #pyes');if(p)return ['#pyes'];return null}""")
   if q:E("document.querySelector('#pyes').click()");g.wait_for_timeout(300);continue
   if same==4 and E("!!document.querySelector('[data-sl]')") and not E("document.querySelector('#cwin').classList.contains('on')"):
    k=E("""()=>{const s=__ct.S(),W=document.documentElement.getBoundingClientRect().width||innerWidth,t=!s.blds.some(b=>b.t==='tav')&&s.tutI>15?'tav':'farm',e=document.querySelector('[data-sl='+t+']:not(.lk)');if(!e)return null;const r=e.getBoundingClientRect(),c=document.querySelector('#city').getBoundingClientRect();return [t,Math.round((r.x+r.width/2)/c.width*100),Math.round((r.y+r.height/2)/c.height*100)]}""")
    if k:print('لوحة',k[0],'مكانها بالشاشة ٪',k[1:],'خطوة',st['i']);shot+=1;g.screenshot(path=f'/tmp/wv/sl{shot}.png');g.touchscreen.tap(k[1]/100*393,k[2]/100*780);g.wait_for_timeout(500);continue
   if same%4==0:
    a=E("(()=>{const a=document.getElementById('tarr');if(!a||!a.classList.contains('on'))return null;const c=document.querySelector('#city').getBoundingClientRect();return [parseFloat(a.style.left)/c.width*393,parseFloat(a.style.top)/c.height*780]})()")
    if a:g.touchscreen.tap(*a)
    else:E("()=>{const e=[...document.querySelectorAll('.hcard button,.hcard')].pop();if(e)e.click();__ct.S().jobs.forEach(j=>j.end=Math.min(j.end,Date.now()+300))}")
   g.wait_for_timeout(250)
  # الكمية
  E("()=>{const s=__ct.S();s.tut='done';document.querySelectorAll('.tdlg,.tblock,.tarr,.hcard').forEach(e=>e.remove());s.items.rp_wood2=41;s.res.wood=0;document.querySelector('#cwin').classList.remove('on');__ct.fns.bagWin('res')}");g.wait_for_timeout(500);E("document.querySelector('[data-it=rp_wood2]').click()");g.wait_for_timeout(300)
  q=g.locator('#bQn');q.tap();g.wait_for_timeout(200);g.keyboard.type('25');print('انكتب',q.input_value());g.screenshot(path='/tmp/wv/qty.png');E("document.querySelector('[data-q=\"1\"]').click()");print('بعد +',g.locator('#bQn').input_value());g.locator('#bQn').tap();g.wait_for_timeout(100);g.keyboard.type('900');print('أكثر من اللي عنده',g.locator('#bQn').input_value());g.locator('#bQn').tap();g.wait_for_timeout(100);g.keyboard.type('10');g.locator('#bUse').tap();g.wait_for_timeout(400);print('باقي',E("__ct.S().items.rp_wood2"),'خشب',E("Math.round(__ct.S().res.wood)"))
  print('أخطاء',er)
finally:sv.kill()
