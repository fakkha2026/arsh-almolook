import subprocess,time
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1);er=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome');x=b.new_context(viewport={'width':402,'height':860},device_scale_factor=2,has_touch=True)
  x.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
  x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
  g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('dialog',lambda d:d.accept());g.goto('http://127.0.0.1:8123/arsh-almolook/dev/?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(5000)
  g.evaluate("""()=>{document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());const s=__ct.S();s.tut='done';s.gems=1e6;s.res={food:9e9,wood:9e9,stone:9e9,gold:9e9};s.vip&&(s.vip.pts=1e7);let id=900;for(const t of ['arc','sta','sie','tav','aca','sto','trade','qua','gold'])s.blds.push({id:id++,t,i:1,j:1,lv:29});for(const b of s.blds)b.lv=29}""")
  def up(t,l):
   g.evaluate("([t,l])=>{const s=__ct.S();for(const b of s.blds)b.lv=l;__ct.selB(s.blds.find(b=>b.t===t).id);__ct.fns.upWin()}",[t,l]);g.wait_for_timeout(200)
   return g.evaluate("[uNow.innerText.replace(/\\s+/g,' '),uGo.innerText.replace(/\\s+/g,' ')]")
  for l in (4,9,14,19,24,29):print(l+1,up('th',l))
  g.evaluate("__ct.S().res.food=0");print('ناقص كل الطعام ٢٠',up('th',19));bf=g.evaluate("__ct.S().gems");g.evaluate("uNow.click()");g.wait_for_timeout(300);print('انخصم',bf-g.evaluate("__ct.S().gems"),'طعام',g.evaluate("__ct.S().res.food"))
  g.evaluate("__ct.S().res.food=9e9;__ct.selB(__ct.S().blds.find(b=>b.t==='bar').id);__ct.fns.trainWin(__ct.S().blds.find(b=>b.t==='bar'))");g.wait_for_timeout(500);print('تدريب',g.evaluate("[tg.innerText,tt.innerText]"))
  g.evaluate("cshop.click()");g.wait_for_timeout(700)
  for tab in ('spd','upg'):
   print(tab,g.evaluate("t=>{const b=[...document.querySelectorAll('#cwin button')].find(b=>Object.values(b.dataset).includes(t));if(!b)return 'لا';b.click();return 1}",tab));g.wait_for_timeout(700);g.screenshot(path=f'/tmp/sh/g_{tab}.png')
  g.evaluate("__ct.fns.vipWin('shop')");g.wait_for_timeout(700);g.screenshot(path='/tmp/sh/g_vip.png');print(er)
finally:sv.kill()
