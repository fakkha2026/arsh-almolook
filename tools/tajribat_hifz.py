# فحص الحفظ (١ يناير): تبويبات، جهازين، تحديث وهو يلعب، مكان ثاني محد يلمسه، حفظين مختلفين، ورجوع لنسخة
import subprocess,time,json,sys,urllib.parse
from playwright.sync_api import sync_playwright
W=sys.argv[1] if len(sys.argv)>1 else 'tab';UIDX='o5js8T8pWJPMcrik4ny4H00LjZK2' if W=='fix' else 'u1';RT='?night=0' if 'pl' in sys.argv else 'dev/?night=0'
sv=subprocess.Popen(['python3','-m','http.server','8123','-d','/tmp/srv'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
U='http://127.0.0.1:8123/arsh-almolook/';DB={};FB=open('/tmp/sh/fb.js').read();er=[];SETS=[0]
def db(r):
 u=r.request.url;H={'Access-Control-Allow-Origin':'*','Content-Type':'application/json'}
 if '/set' in u:
  o=json.loads(r.request.post_data);DB.setdefault(o['p'],{}).update(o['o'] or {});SETS[0]+=o['p']=='users/'+UIDX;return r.fulfill(status=200,body='{}',headers=H)
 p=urllib.parse.unquote(u.split('?',1)[1]);v=DB.get(p) if p.count('/')%2 else [];r.fulfill(status=200,body=json.dumps(v),headers=H)
RD="window.__ct&&__ct.S()"
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  def ctx(fire=1):
   x=b.new_context(viewport={'width':393,'height':780},has_touch=True)
   def rt(r):
    u=r.request.url
    if ':8200' in u:return db(r)
    if fire and u.split('?')[0].endswith('/fb.js'):return r.fulfill(status=200,body='window.__UID="'+UIDX+'";'+FB,headers={'Content-Type':'text/javascript'})
    return r.continue_() if '127.0.0.1' in u or u.startswith(('data:','blob:')) else r.abort()
   x.route('**/*',rt);x.add_init_script("setInterval(()=>{const b=document.querySelector('#load.done #fskip');if(b)b.click()},300);if(!localStorage.getItem('sahra_civ'))localStorage.setItem('sahra_civ','ar');localStorage.setItem('tallUI','1')");return x
  def rdy(g,w=2500):
   for _ in range(4):
    try:g.wait_for_timeout(w);g.wait_for_function(RD,timeout=60000);return g
    except Exception:pass
  def op(x,u=RT):
   g=x.new_page();g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto(U+u);return rdy(g,4000)
  mem=lambda g:g.evaluate("__ct.S().troops.inf|0")
  dsk=lambda g:g.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('sahra_city')||'null');return s?s.troops.inf|0:null})()")
  cld=lambda:(json.loads(DB.get('users/'+UIDX,{}).get('sahra_city','null')) or {'troops':{}})['troops'].get('inf')
  def tap(g):
   g.bring_to_front();g.mouse.move(3,300);g.mouse.down();g.mouse.up()
  def play(g,n,w=9000):
   tap(g);rdy(g,1500);tap(g);g.wait_for_timeout(700);g.evaluate("n=>{const s=__ct.S();s.tut='done';s.troops.inf=n}",n);tap(g);g.wait_for_timeout(w)
  ok=lambda t,c,*a:print('✓' if c else '✗✗✗',t,*a)
  if W=='tab':
   x=ctx();A=op(x);play(A,500);B=op(x);ok('الثانية قرت',mem(B)==500,mem(B));play(B,32000000);ok('محفوظ',dsk(B)==cld()==32000000,dsk(B),cld())
   B.wait_for_timeout(12000);ok('القديمة شغالة وما كتبت فوقه',dsk(B)==cld()==32000000,dsk(B),cld())
   tap(A);rdy(A);ok('لمس القديمة: خذت الجديد',mem(A)==32000000,mem(A));play(A,40);ok('وتكمل تحفظ',dsk(A)==cld()==40,dsk(A),cld())
   tap(B);rdy(B);ok('ورجع للثانية',mem(B)==40,mem(B))
   ok('اللاعب العادي ما أخذ أبحاث',not A.evaluate('Object.keys(__ct.S().acad||{}).length'))
  if W=='upd':
   c1=ctx();c2=ctx();A=op(c1);play(A,500);B=op(c2);print('المكان الثاني عنده',mem(B));n0=SETS[0];bad=0
   for i in range(9):
    tap(A);A.evaluate("n=>{__ct.S().troops.inf=n}",1000+i);
    if i in (2,5):B.reload();rdy(B)   # يتحدث لحاله
    A.wait_for_timeout(5000);bad+=mem(A)!=1000+i
   A.wait_for_timeout(9000);ok('مكان ثاني محد يلمسه ما أثر',not bad and cld()==dsk(A)==1008,mem(A),cld(),'كتابات',SETS[0]-n0)
   A.reload();rdy(A);ok('تحديث صفحة اللعب نفسها',mem(A)==1008,mem(A))
   tap(B);rdy(B);ok('لمس الثاني خذ الجديد',mem(B)==1008,mem(B));play(B,2000);tap(A);rdy(A);ok('ورجع للأول',mem(A)==2000,mem(A),cld())
  if W=='conf':
   c1=ctx();c2=ctx();A=op(c1);play(A,500);B=op(c2);play(B,600)
   # الأول يلعب بدون نت، والثاني يلعب بنت
   A.evaluate("()=>{const f=window.fetch;window.__f=f;window.fetch=(u,o)=>String(u).includes('8200')?Promise.reject(1):f(u,o)}");tap(A);A.wait_for_timeout(500);A.evaluate("()=>{__ct.S().troops.inf=9000}");tap(A);A.wait_for_timeout(5000)
   A.reload();A.wait_for_timeout(4000);ok('ما سأل اللاعب',not A.query_selector('#chsv'))
   rdy(A,3000);ok('أخذ الأحدث لعباً من حاله',mem(A)==9000,mem(A));tap(A);A.wait_for_timeout(9000);ok('وصار بالسحابة',cld()==9000,cld())
   L=A.evaluate("CloudSave.baks().map(b=>[b.w,b.tr])");print('النسخ',L);i=[k for k,v in enumerate(L) if v[1]>=600 and v[1]<700]
   if i:
    A.evaluate("i=>{CloudSave.restore(CloudSave.baks()[i].c)}",i[0]);rdy(A,5000);ok('رجع للنسخة',mem(A)==600 and cld()==600,mem(A),cld())
  if W=='conf2':
   # الأول لعب بدون نت قبل، والثاني لعب بعده: ياخذ الثاني
   c1=ctx();c2=ctx();A=op(c1);play(A,500);B=op(c2);play(B,600)
   A.evaluate("()=>{const f=window.fetch;window.fetch=(u,o)=>String(u).includes('8200')?Promise.reject(1):f(u,o)}");tap(A);A.wait_for_timeout(500);A.evaluate("()=>{__ct.S().troops.inf=9000}");tap(A);A.wait_for_timeout(5000)
   play(B,700);A.reload();A.wait_for_timeout(4000);ok('ما سأل',not A.query_selector('#chsv'));rdy(A,3000);ok('أخذ الأحدث لعباً',mem(A)==700 and cld()==700,mem(A),cld());ok('والثاني انحفظ نسخة',any(v==9000 or 9000<=v<9100 for v in A.evaluate("CloudSave.baks().map(b=>b.tr)")),A.evaluate("CloudSave.baks().map(b=>b.tr)"))
  if W=='out':
   # يطور ويطلع بنفس اللحظة، ويفتح من مكان ثاني
   c1=ctx();c2=ctx();A=op(c1);play(A,500);B=op(c2)
   for i,how in enumerate(('hide','close')):
    n=3000+i;tap(A);A.wait_for_timeout(900);A.evaluate("n=>{__ct.S().troops.inf=n}",n)
    A.evaluate("()=>{Object.defineProperty(document,'visibilityState',{get:()=>'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))}")
    B.wait_for_timeout(250);ok('طلع بسرعة ووصل حسابه '+how,cld()==n,cld())
    A.evaluate("()=>{delete document.visibilityState;document.dispatchEvent(new Event('visibilitychange',{bubbles:true}))}");rdy(A,1500);ok('ورجع للعبة',mem(A)==n,mem(A))
   B.reload();rdy(B);ok('المكان الثاني فيه نفس التقدم',mem(B)==3001,mem(B));tap(B);rdy(B);play(B,4000);tap(A);rdy(A);ok('ورجع للأول',mem(A)==4000,mem(A))
  if W=='hero':
   # نجوم القادة بس: طوّرها بمكان وما وصلت، والمكان الثاني لعب بعدها
   c1=ctx();c2=ctx();A=op(c1);play(A,500);B=op(c2);HS="JSON.stringify(__ct.S().hlv)+(__ct.S().heroes.length)"
   A.evaluate("()=>{const f=window.fetch;window.fetch=(u,o)=>String(u).includes('8200')?Promise.reject(1):f(u,o)}");tap(A);A.wait_for_timeout(500)
   A.evaluate("()=>{const s=__ct.S();s.heroes=[...new Set([...s.heroes,'fr','vk'])];s.hlv={...(s.hlv||{}),fr:5,vk:5};s.hxp={...(s.hxp||{}),fr:900000}}");tap(A);A.wait_for_timeout(5000);h=A.evaluate(HS)
   play(B,800);A.reload();A.wait_for_timeout(4000);rdy(A,3000);ok('القادة ما ضاعوا والجيش الأحدث موجود',A.evaluate(HS)==h and mem(A)==800,A.evaluate(HS),mem(A));tap(A);A.wait_for_timeout(8000)
   B.reload();rdy(B);ok('والمكان الثاني فيه نفسهم',B.evaluate(HS)==h,B.evaluate(HS))
  if W=='fix':
   # حساب المطوّر: القادة بالنسخة الاحتياطية بس
   c1=ctx();A=op(c1);play(A,500);D=DB['users/'+UIDX];S0=json.loads(D['sahra_city']);S0['hlv']={'fr':5,'ar':5};S0['troops']['arc']=150000;S0['hxp']={'fr':777};S0['heroes']=list(set(S0['heroes']+['fr']))
   D['_b1']={'t':int(time.time()*1000) if time.time()>1798750800 else 1798760000000,'c':json.dumps(S0),'a':0};c2=ctx();B=op(c2);rdy(B,6000);ok('رجعوا القادة',B.evaluate("(__ct.S().hlv||{}).fr")==5 and 'fr' in B.evaluate("__ct.S().heroes") and B.evaluate('__ct.S().troops.arc')==150000,B.evaluate("JSON.stringify(__ct.S().hlv)"));tap(B);B.wait_for_timeout(8000);ok('وانحفظوا',json.loads(DB['users/'+UIDX]['sahra_city'])['hlv'].get('fr')==5)
   B.reload();rdy(B);ok('وباقين بعد التحديث',B.evaluate("__ct.S().hlv.fr")==5)
   if 'pl' not in sys.argv:o=json.loads(B.evaluate('JSON.stringify(__ct.S().acad)'));ok('الأبحاث كلها ماكس وبالسحابة',o.get('blades')==10 and o.get('t5_inf')==1 and o.get('carto')==5 and o.get('quarry')==10 and json.loads(DB['users/'+UIDX]['sahra_city'])['acad']==o,len(o))
  if W=='old':
   # نسخة قديمة: سحابة قديمة بدون علامات وجهاز فيه تقدم أكثر
   c1=ctx();A=op(c1);play(A,500);D=DB['users/'+UIDX];S0=json.loads(D['sahra_city']);S0['troops']['inf']=7;S0['last']=int(time.time()*1000)+5000;DB['users/'+UIDX]={'sahra_civ':D['sahra_civ'],'sahra_city':json.dumps(S0),'_t':5}
   A.reload();A.wait_for_timeout(4000);ok('ما سأل',not A.query_selector('#chsv'));rdy(A,5000);ok('كمل على الأقوى',mem(A)==500,mem(A));tap(A);A.wait_for_timeout(8000);ok('السحابة',cld()==500,cld())
   c3=ctx();DB.clear();N=c3.new_page();N.goto(U+RT);rdy(N,4000);tap(N);N.wait_for_timeout(8000);ok('لاعب جديد ينحفظ',bool(DB.get('users/'+UIDX,{}).get('sahra_city')))
  if W=='big':
   # حفظ كبير وسيرفر يرفض فوق ١ ميجا
   for kb in (150,250,450):
    DB.clear();x=ctx();x.add_init_script("(()=>{const w=()=>{if(!window.firebase||!firebase.firestore)return setTimeout(w,1);const C=firebase.firestore().constructor;const f=window.fetch;window.fetch=async(u,o)=>{if(String(u).includes('8200/set')){const p=JSON.parse(o.body);window.__doc=Object.assign(window.__doc||{},p.p==='users/u1'?p.o:{});if(new Blob([JSON.stringify(window.__doc)]).size>1048576){for(const k in p.o)if(k.startsWith('_b'))delete window.__doc[k];const e=new Error('big');e.code='invalid-argument';throw e}}return f(u,o)}};w()})()")
    A=op(x);tap(A);A.wait_for_timeout(700);A.evaluate("k=>{const s=__ct.S();s.tut='done';s.troops.inf=77;s.__fill='م'.repeat(k*512)}",kb);tap(A);A.wait_for_timeout(11000)
    D=DB.get('users/'+UIDX,{});ok(f'حفظ {kb} كيلو وصل السحابة',cld()==77,cld(),'الحجم',len(json.dumps(D,ensure_ascii=False).encode())//1024,'نسخ',sum(1 for q in range(4) if D.get('_b'+str(q))));x.close()
  print('أخطاء',er)
finally:sv.kill()
