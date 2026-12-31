# فحص الحفظ: صفحتين على نفس الجهاز، وجهازين على نفس الحساب (Firebase وهمي)
import subprocess,time,json,sys,urllib.parse
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
U='http://127.0.0.1:8123/arsh-almolook/';DB={};FB=open('/tmp/sh/fb.js').read();er=[]
def db(r):
 u=r.request.url
 if '/set' in u:
  o=json.loads(r.request.post_data);DB.setdefault(o['p'],{}).update(o['o'] or {});return r.fulfill(status=200,body='{}',headers={'Access-Control-Allow-Origin':'*'})
 p=urllib.parse.unquote(u.split('?',1)[1]);v=DB.get(p) if p.count('/')%2 else [];r.fulfill(status=200,body=json.dumps(v),headers={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'})
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  def ctx(fire):
   x=b.new_context(viewport={'width':393,'height':780},has_touch=True)
   def rt(r):
    u=r.request.url
    if ':8200' in u:return db(r)
    if fire and u.split('?')[0].endswith('/fb.js'):return r.fulfill(status=200,body='window.__UID="u1";'+FB,headers={'Content-Type':'text/javascript'})
    return r.continue_() if '127.0.0.1' in u or u.startswith(('data:','blob:')) else r.abort()
   x.route('**/*',rt);x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);if(!localStorage.getItem('sahra_civ'))localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')");return x
  RD="window.__ct&&__ct.S()"
  def op(x,u='dev/?night=0'):
   g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto(U+u);g.wait_for_function(RD,timeout=60000);g.wait_for_timeout(3500);return g
  mem=lambda g:g.evaluate("__ct.S().troops.inf|0")
  dsk=lambda g:g.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('sahra_city')||'null');return s?s.troops.inf|0:null})()")
  cld=lambda:(json.loads(DB.get('users/u1',{}).get('sahra_city','null')) or {'troops':{}})['troops'].get('inf')
  setv=lambda g,n:g.evaluate("n=>{const s=__ct.S();s.tut='done';s.troops.inf=n;s.acad=s.acad||{};s.acad.blades=n>9?10:0}",n)
  vis=lambda g,v:g.evaluate("v=>{Object.defineProperty(document,'visibilityState',{value:v,configurable:true});Object.defineProperty(document,'hidden',{value:v==='hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'))}",v)
  if 'j2' not in sys.argv:
   print('== نفس الجهاز');x=ctx(0);A=op(x);setv(A,5);A.wait_for_timeout(4000);vis(A,'hidden');B=op(x,'?night=0');print('الجديدة قرت',mem(B));setv(B,32000000)
   bad=0
   for i in range(12):
    B.wait_for_timeout(1000);v=dsk(B);bad+=(i>4 and v!=32000000)
   print('انكتب فوقه؟',bool(bad),'المحفوظ',dsk(B))
   Object="";A.evaluate("()=>{Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});document.dispatchEvent(new Event('visibilitychange'))}");A.wait_for_timeout(2500);A.wait_for_function(RD,timeout=60000);A.wait_for_timeout(3000)
   print('القديمة لما رجعنا لها:',mem(A),'المحفوظ',dsk(A));setv(A,40);A.wait_for_timeout(6000);print('وتحفظ عادي بعدها:',dsk(A));x.close()
  print('== جهازين');c1=ctx(1);c2=ctx(1);A=op(c1);setv(A,5);A.wait_for_timeout(12000);print('السحابة',cld());vis(A,'hidden')
  B=op(c2,'?night=0');print('الجهاز الثاني قرا',mem(B));setv(B,32000000);B.wait_for_timeout(13000);print('السحابة',cld())
  A.wait_for_timeout(9000);print('والأول مخفي وشغال، السحابة',cld())
  A.evaluate("()=>{Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}");A.wait_for_timeout(4000);A.wait_for_function(RD,timeout=60000);A.wait_for_timeout(5000)
  print('الأول لما رجع له',mem(A),'السحابة',cld());c1.close();c2.close();print(er)
finally:sv.kill()
