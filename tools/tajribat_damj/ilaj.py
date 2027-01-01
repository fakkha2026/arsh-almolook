# فحص المستشفى: الوقت والتكلفة حسب المستوى، والمستويات ترجع نفسها (RT: dev/ ثم اللاعبين)
import subprocess,time,json
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8154','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for RT in ('dev/',''):
   er=[];x=b.new_context(viewport={'width':393,'height':700},device_scale_factor=1.5,has_touch=True)
   x.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
   x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')")
   g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:300]));g.goto(f'http://127.0.0.1:8154/arsh-almolook/{RT}?night=0');g.wait_for_function("window.__ct&&__ct.S()",timeout=90000);g.wait_for_timeout(3000);E=g.evaluate;n=RT or 'pl'
   E("()=>{document.querySelectorAll('.wz,.tut,#tdlg,#tblock,#tarr').forEach(e=>e.remove());const s=__ct.S();s.tut='done';s.gems=1e5;s.res={food:9e6,wood:9e6,stone:9e6,gold:9e6};s.blds.find(b=>b.t==='hos').lv=30;s.wounded={};s.woundT={};s.away=null}")
   st=lambda:E("JSON.stringify({جيش:__ct.S().troops.inf,مستويات:__ct.S().tiers.inf,جرحى:__ct.S().wounded.inf,جرحى_م:(__ct.S().woundT||{}).inf})")
   for i in range(5):
    E("i=>{const s=__ct.S();s.wounded={inf:1000};s.woundT={inf:[0,0,0,0,0].map((_,k)=>k===i?1000:0)};__ct.fns.healWin()}",i);print(n,i+1,E("document.querySelector('.hcost').innerText.replace(/\\s+/g,' ')+' | '+document.getElementById('hNow').innerText"))
   g.screenshot(path=f"/tmp/sh/h_{n.strip('/')}.png")
   # رحلة كاملة: جيش مخلوط كله طالع، ينجرح ويتعالج ويرجع بنفس المستويات
   E("()=>{const s=__ct.S();s.wounded={};s.woundT={};s.troops={inf:0,arc:0,cav:0,sie:0};s.tiers={inf:[0,0,0,0,0]};s.awayT={inf:[1000,0,0,0,3000]};s.away={inf:4000};City.returnHome({win:true,lv:1,sent:{inf:4000},wounded:{inf:400},died:{},loot:{}})}");print(' رجع',st())
   E("__ct.fns.healWin()");a=E("__ct.S().gems");E("document.getElementById('hNow').click()");print(' فوري',st(),'جواهر',a-E("__ct.S().gems"))
   E("()=>{const s=__ct.S();s.wounded={inf:200};delete s.woundT;__ct.fns.healWin()}");print(' حفظ قديم',st());E("document.getElementById('hGo').click()");E("()=>{const j=__ct.S().jobs.find(j=>j.kind==='heal');j.end=Date.now()-1}");g.wait_for_timeout(2500);print(' علاج عادي',st());print(' أخطاء',er);x.close()
finally:sv.kill()
