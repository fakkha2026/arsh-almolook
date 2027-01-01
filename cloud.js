/* ===== حفظ سحابي حقيقي (Firebase) — كل لاعب له حساب وخانة خاصة فيه ===== */
window.CloudSave=(function(){
 const KEYS=['sahra_civ','sahra_city','sahra_map'],ALL=[...KEYS,'sahra_ch'];
 let ref=null,timer=null,busy=false,again=false,started=false,cloudCity=null;let sent={};
 const ls=(()=>{try{return window.localStorage}catch(e){return null}})();
 const get=k=>{try{return ls?ls.getItem(k):null}catch(e){return null}};
 const raw=Storage.prototype.setItem;
 const meta=()=>{try{const m=JSON.parse(get('sahra_ch')||'null');return m&&m.list?m:{act:0,list:[],t:0}}catch(e){return {act:0,list:[],t:0}}};
 let ACT=meta().act|0;
 const dn=k=>k==='sahra_ch'||!ACT?k:k+'@'+ACT;
 const stash=n=>{const o={};for(const k of KEYS)o[k]=get(k);try{raw.call(ls,'sahra_x'+n,JSON.stringify(o))}catch(e){}};
 const unstash=n=>{let o=null;try{o=JSON.parse(get('sahra_x'+n)||'null')}catch(e){}for(const k of KEYS){try{if(o&&o[k]!=null)raw.call(ls,k,o[k]);else ls.removeItem(k)}catch(e){}}};
 const score=s=>{try{const o=JSON.parse(s||'null');if(!o||!o.blds)return -1;const B=o.blds.filter(b=>b.t!=='palm'&&b.t!=='road'&&!/^d_/.test(b.t));return B.reduce((a,b)=>a+(b.lv||1),0)+(o.wall||0)+B.length}catch(e){return -1}};
 const lastOf=s=>{try{return (JSON.parse(s||'null')||{}).last||0}catch(e){return 0}};
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 /* ===== ١ يناير: الحفظ لآخر صفحة لمسها اللاعب بس =====
    الصفحة اللي ما أحد يلمسها (تبويب قديم، جهاز ثاني، متصفح داخل تطبيق) ما تكتب شي لا بالجهاز ولا بالسحابة.
    أول لمسة: لو غيرها كتب حفظ أحدث تعيد التحميل وتاخذه، وإلا تصير هي صاحبة الحفظ.
    DEV رقم الجهاز. بالسحابة: _t وقت آخر كتابة، _dt نفسه لو كتبته هالنسخة، _dev الجهاز اللي كتب. sahra_dirty = فيه لعب ما وصل السحابة */
 /* رقم التبويب يبقى نفسه بعد إعادة التحميل */
 const TOK=(()=>{let t=null;try{t=sessionStorage.getItem('sahra_tab')}catch(e){}if(!t){t=Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{raw.call(sessionStorage,'sahra_tab',t)}catch(e){}}return t})();
 const DEV=(()=>{let d=get('sahra_dev');if(!d){d='d'+TOK;try{raw.call(ls,'sahra_dev',d)}catch(e){}}return d})();
 const put=(k,v)=>{try{raw.call(ls,k,v)}catch(e){}},del=k=>{try{ls.removeItem(k)}catch(e){}};
 let act=false,arming=false,frozen=false,syncT=null,lastTouch=0,touchSeq=0,baseL=get('sahra_city');
 const last0=lastOf(baseL),mine=()=>{const o=get('sahra_own');return !o||o===TOK};
 const reload=()=>{frozen=true;location.reload()};
 function touch(){
  if(frozen)return;const t=Date.now(),idle=t-lastTouch;lastTouch=t;touchSeq++;
  if(get('sahra_own')!==TOK){put('sahra_own',TOK);if(get('sahra_city')!==baseL)return reload()}
  if(!started)return;
  if(ref&&(!act||idle>12e3))arm();
  if(act&&!arming)put('sahra_dirty','1')}
 /* نتأكد من السحابة: لو غيرنا كتب بعدنا نعيد التحميل (والمقارنة تصير وقت التحميل) */
 async function arm(){if(arming||!ref||frozen)return;arming=true;
  for(let i=0;!frozen;i++){try{const s=await ref.get({source:'server'}),d=s.exists?s.data():{};
    if((d._t||0)!==(syncT||0)){if(touchSeq-1<=flSeq)del('sahra_dirty');reload();return}
    act=true;chkT=Date.now();put('sahra_dirty','1');break}catch(e){put('sahra_dirty','1');await sleep(Math.min(20000,2000*(i+1)))}}
  arming=false;push(false)}
 for(const e of ['pointerdown','touchstart','keydown'])window.addEventListener(e,touch,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible'||frozen)return;
  if(!mine()&&get('sahra_city')!==baseL)return reload();
  if(ref&&started&&Date.now()-lastTouch>4e3){act=false;arm0()}});
 /* لما يرجع للصفحة: قراءة وحدة، ولو فيه أحدث تاخذه قبل ما يلمس */
 async function arm0(){try{const s=await ref.get({source:'server'}),d=s.exists?s.data():{};if(!act&&!arming&&(d._t||0)!==(syncT||0))reload()}catch(e){}}
 /* نسخ احتياطية بالجهاز: أي حفظ ينشال ينحفظ هنا */
 const BK='sahra_bak',bakL=()=>{try{return JSON.parse(get(BK)||'[]')||[]}catch(e){return []}};
 function bakPut(city,why){if(!city||score(city)<0)return;let L=bakL().filter(b=>b.c!==city);L.unshift({t:Date.now(),c:city,why});L=L.slice(0,4);while(L.length){try{raw.call(ls,BK,JSON.stringify(L));return}catch(e){L.pop()}}}
 const sum=s=>{try{const o=JSON.parse(s),n=x=>Object.values(x||{}).reduce((a,b)=>a+(+b||0),0);return {last:o.last||0,th:Math.max(0,...(o.blds||[]).filter(b=>b.t==='th').map(b=>b.lv)),tr:n(o.troops)+n(o.away),ac:n(o.acad),hx:n(o.hxp)+n(o.hlv),st:n(o.hlv)+(o.heroes||[]).length}}catch(e){return null}};
 const differ=(a,b)=>{const x=sum(a),y=sum(b);if(!x||!y)return false;const d=(p,q)=>Math.abs(p-q)>Math.max(1,Math.max(p,q)*.01);return x.th!==y.th||d(x.tr,y.tr)||d(x.ac,y.ac)||d(x.hx,y.hx)};
 /* حفظين مختلفين والاثنين فيهم لعب: اللعبة تختار من حالها بدون سؤال (طلبه)، والثاني ينحفظ نسخة احتياطية.
    الأحدث لعباً (sahra_tt = آخر تقدم سواه بيده)، إلا لو الثاني متقدم عليه بكل شي */
 const dims=c=>{const o=sum(c)||{};let t=0;try{const w=v=>{if(typeof v==='number')t+=v;else if(v&&typeof v==='object')Object.values(v).forEach(w)};w(JSON.parse(c).tmm)}catch(e){}return [score(c),o.ac||0,o.st||0,(o.hx||0)-(o.st||0),t,o.tr||0]};
 function cloudBest(cl,lo,tc,tl){const C=dims(cl),L=dims(lo),know=tc&&tl;
  const over=(a,b)=>a.every((v,i)=>v>=b[i])&&a.some((v,i)=>v>b[i]&&(i<5||!know));
  if(over(C,L))return true;if(over(L,C))return false;
  return (know?tc:lastOf(cl))>(know?tl:lastOf(lo))}
 const sig=c=>{try{const o=JSON.parse(c);return dims(c).join()+'|'+(o.jobs||[]).length+'|'+Math.round(o.gems||0)+JSON.stringify([o.items,o.hsh,o.gear,o.tmm,o.skin,o.team,o.name])}catch(e){return ''}};
 /* ما يضيع تطوير: لو صار حفظين مختلفين، الفايز ياخذ من الثاني أعلى نجوم ومستوى لكل قائد والأبحاث والمباني */
 const mxo=(a,b)=>{a=a||{};for(const k in b||{}){const v=b[k];if(typeof v==='number'){if(!((+a[k]||0)>=v))a[k]=v}else if(v&&typeof v==='object'&&!Array.isArray(v))a[k]=mxo(a[k],v)}return a};
 function blend(w,l,only){try{const a=JSON.parse(w),b=JSON.parse(l);if(!a.blds||!b.blds||a.civ!==b.civ)return w;const q=JSON.stringify([a.hlv,a.hxp,a.heroes,a.acad,a.blds,a.wall]);
   if(!only&&(sum(w).th<sum(l).th-2))return w;/* بداية جديدة: ما نخلط */
   a.hlv=mxo(a.hlv,b.hlv);a.hxp=mxo(a.hxp,b.hxp);a.acad=mxo(a.acad,b.acad);a.heroes=[...new Set([...(a.heroes||[]),...(b.heroes||[])])];
   if(!only){for(const x of a.blds){const y=b.blds.find(z=>z.id===x.id&&z.t===x.t);if(y&&y.lv>x.lv)x.lv=y.lv}if((b.wall||0)>(a.wall||0))a.wall=b.wall}
   return q===JSON.stringify([a.hlv,a.hxp,a.heroes,a.acad,a.blds,a.wall])?w:JSON.stringify(a)}catch(e){return w}}
 let sg=null,chkT=0,flT=0,hidAt=0;
 async function flush(){
  if(!ref||!act||arming||frozen||!mine())return;if(busy){again=true;return}
  if(get('sahra_dirty')!=='1')return;/* ما فيه لمسة جديدة = ما نكتب */busy=true;const sq=touchSeq;
  const up={};let n=0;
  for(const k of ALL){const v=get(k);if(v==null||sent[k]===v)continue;
   /* حماية: لا نكتب حساب أضعف فوق حساب أقوى محفوظ بالسحابة */
   if(k==='sahra_city'&&cloudCity&&score(cloudCity)>score(v)+5)continue;
   up[dn(k)]=v;n++}
  if(n){up._t=up._dt=Date.now();up._dev=DEV;up._tt=+get('sahra_tt')||0;flT=Date.now();const c=up[dn('sahra_city')];
   /* نسخة احتياطية بالسحابة كل ساعة لعب (٤ نسخ) */
   const hr=Math.floor(up._t/36e5);if(c&&hr!==bkH){/* حد مستند السحابة ١ ميجا: كل ما كبر الحفظ نقلل النسخ */
    const by=new Blob([c]).size,N=bkOff?0:by<110e3?4:by<190e3?2:by<300e3?1:0;for(let q=N;q<4;q++)up['_b'+q]=null;if(N)up['_b'+hr%N]={t:up._t,c,a:ACT}}
   /* قراءة قبل الكتابة: لو غيرنا كتب بعدنا ما نكتب فوقه */
   try{/* وهو طالع من اللعبة وتوّنا متأكدين: نكتب على طول عشان يلحق */const fast=document.visibilityState==='hidden'&&Date.now()-chkT<30e3;let t0=syncT||0;if(!fast){const s0=await ref.get({source:'server'});t0=s0.exists?s0.data()._t||0:0}if(t0!==(syncT||0)){busy=false;if(touchSeq===flSeq)del('sahra_dirty');return reload()}
    await ref.set(up,{merge:true});syncT=up._t;chkT=Date.now();flSeq=sq;if(c)bkH=hr;for(const k of ALL){const v=get(k);if(up[dn(k)]===v)sent[k]=v}if(c)cloudCity=c;if(touchSeq===sq&&Date.now()-lastTouch>10e3)del('sahra_dirty')}catch(e){
     /* انرفض لأنه كبير: نشيل النسخ ونعيد، والحفظ نفسه أهم */
     if(!bkOff&&e&&/invalid-argument|resource-exhausted|too-large/.test(e.code||'')){bkOff=true;bkH=-1;again=true}else act=false}}
  pubPush();
  busy=false;if(again){again=false;flush()}
 }
 let bkH=-1,flSeq=-1,bkOff=false;
 let firstAt=0;
 function push(now){if(!ref)return;if(!firstAt)firstAt=Date.now();clearTimeout(timer);timer=setTimeout(()=>{firstAt=0;flush()},now||Date.now()-firstAt>8000?0:Math.max(1200,4000-(Date.now()-flT)))}
 Storage.prototype.setItem=function(k,v){const g=this===ls&&ALL.includes(k);if(g&&(frozen||!mine()))return;try{raw.call(this,k,v)}catch(e){if(!g)throw e;ls.removeItem(BK);raw.call(this,k,v)}if(g){if(k==='sahra_city'){baseL=v;if(started&&Date.now()-lastTouch<10e3){const g2=sig(v);if(sg!==null&&g2!==sg)put('sahra_tt',String(Date.now()));sg=g2}}if(Date.now()-hidAt<1500)flush();else push(false)}};
 /* الطلوع من اللعبة: نرفع بنفس اللحظة بدون مؤقت (الآيفون يوقف المؤقتات) */
 const out=()=>{hidAt=Date.now();clearTimeout(timer);firstAt=0;flush()};
 document.addEventListener('visibilitychange',()=>{hidAt=document.visibilityState==='hidden'?Date.now():0},true);
 window.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')out()});
 window.addEventListener('pagehide',out);
 let user=null,A=null,DB=null,banInfo=null,cloudBk=[];
 const ADMIN='o5js8T8pWJPMcrik4ny4H00LjZK2';
 const wipe=()=>{try{for(const k of Object.keys(ls))if(/^sahra_(civ|city|map|ch|x\d|dirty|bak|tt)/.test(k))ls.removeItem(k)}catch(e){}};
 const ready=(async()=>{
  try{
   if(!window.firebase||!window.FB_CONFIG)return;
   if(!firebase.apps.length)firebase.initializeApp(FB_CONFIG);
   const auth=firebase.auth(),db=firebase.firestore();
   A=auth;DB=db;
   try{const rr=await auth.getRedirectResult();if(rr&&rr.user&&sessionStorage.getItem('fb_sw')){sessionStorage.removeItem('fb_sw');wipe();}}
   catch(e){if(e&&e.credential&&(e.code==='auth/credential-already-in-use'||e.code==='auth/email-already-in-use')){try{await auth.signInWithCredential(e.credential);wipe()}catch(_){}}}
   user=await new Promise(res=>{const u=auth.onAuthStateChanged(x=>{u();res(x)})});
   for(let tr=0;!user&&tr<20;tr++){try{user=(await auth.signInAnonymously()).user}catch(e){await sleep(Math.min(15000,2000*(tr+1)))}}
   if(!user)return;
   /* الواجهة بالطول: تجربة لحساب المطوّر بس */
   try{const tw=true/* ١٨ ديسمبر: النسخة الجديدة (الطولية) لكل اللاعبين */,th=localStorage.getItem('tallUI')==='1';if(tw!==th){if(tw)localStorage.setItem('tallUI','1');else localStorage.removeItem('tallUI');location.reload();return}}catch(_){}
   const r=db.collection('users').doc(user.uid);
   /* نقل حساب قديم (رابط فيه ?xfer=الرمز) — مرة وحدة */
   let forceLocal=false;
   const xm=/[?&]xfer=([\w-]+)/.exec(location.search);
   if(xm){try{const o=await (await fetch('xfer_'+xm[1]+'.json',{cache:'no-store'})).json();
     for(const k of ALL){if(typeof o[k]==='string')raw.call(ls,k,o[k])}ACT=meta().act|0;forceLocal=true}catch(e){}
    try{history.replaceState(null,'',location.pathname)}catch(e){}}
   /* نقرأ السحابة، ولو فشلت القراءة نعيد المحاولة وما نكتب شي لين تنجح */
   let d=null;
   for(let tr=0;;tr++){try{const s=await r.get();d=s.exists?s.data():{};break}catch(e){await sleep(Math.min(15000,2000*(tr+1)))}}
   /* الشخصيات: لو بدّلت من جهاز ثاني */
   if(!forceLocal&&typeof d.sahra_ch==='string'){try{const cm=JSON.parse(d.sahra_ch),lm=meta();
     if(cm&&cm.list&&(cm.t||0)>(lm.t||0)){if((cm.act|0)!==(lm.act|0)){stash(lm.act|0);unstash(cm.act|0)}raw.call(ls,'sahra_ch',d.sahra_ch);ACT=cm.act|0;baseL=get('sahra_city');if(started){reload();return}}
     if(get('sahra_ch')===d.sahra_ch)sent['sahra_ch']=d.sahra_ch}catch(e){}}
   const cloud={};for(const k of KEYS)if(typeof d[dn(k)]==='string')cloud[k]=d[dn(k)];
   cloudCity=forceLocal?null:(cloud.sahra_city||null);
   const loc=get('sahra_city'),sc=score(cloud.sahra_city),sl=score(loc),cc=cloud.sahra_city,neu=d._dev&&d._dt===d._t;
   let cloudWins=false,pick=false,mix=null;
   if(!forceLocal&&cc!=null&&cc!==loc){
    if(sl<0)cloudWins=true;
    else if(neu&&d._dev===DEV)cloudWins=sc>sl+5;/* آخر من كتب هالجهاز: اللي بالجهاز أحدث أو مثله */
    else if((neu?get('sahra_dirty')==='1':true)&&sig(cc)!==sig(loc)){cloudWins=cloudBest(cc,loc,+d._tt||0,+get('sahra_tt')||0);pick=!cloudWins;const w=cloudWins?cc:loc,m=blend(w,cloudWins?loc:cc);if(m!==w)mix=m}
    else cloudWins=neu||sc>sl||(sc===sl&&lastOf(cc)>last0);
    bakPut(cloudWins?loc:cc,cloudWins?'l':'c')}
   syncT=d._t||0;for(const n of [0,1,2,3])if(d['_b'+n]&&Math.floor(d['_b'+n].t/36e5)>bkH)bkH=Math.floor(d['_b'+n].t/36e5);cloudBk=[0,1,2,3].map(n=>d['_b'+n]).filter(b=>b&&b.c&&(b.a|0)===(ACT|0));
   /* ١ يناير: ترجيع قادة المطوّر وأبحاثه اللي ضاعت الفجر من النسخ الاحتياطية — مرة وحدة */
   if(user.uid===ADMIN&&Date.now()<1799010000000&&!forceLocal&&get('sahra_fixh')!=='1'&&!ACT){const w=mix||(cloudWins?cc:loc);if(w&&score(w)>=0){let m=w;for(const b of [...bakL(),...cloudBk])if(b.t>1798750800000)m=blend(m,b.c,1);try{/* والجيش من أقوى نسخة */const B=[...bakL(),...cloudBk].filter(b=>b.t>1798750800000&&sum(b.c)).sort((x,y)=>sum(y.c).tr-sum(x.c).tr)[0];if(B&&sum(B.c).tr>sum(m).tr){const o=JSON.parse(m),z=JSON.parse(B.c);o.troops=z.troops;o.tiers=z.tiers;o.away=z.away||null;m=JSON.stringify(o)}}catch(e){}if(m!==w)mix=m;put('sahra_fixh','1')}}
   if(mix){bakPut(cloudWins?cc:loc,'m');if(cloudWins)for(const k of KEYS)if(k!=='sahra_city'&&cloud[k]!=null)put(k,cloud[k]);put('sahra_city',mix);put('sahra_tt',String(Date.now()));put('sahra_dirty','1');put('sahra_own',TOK);baseL=mix;cloudCity=null;cloudWins=false;pick=true;if(started){/* اللعبة مفتوحة: نرفع ثم نعيد التحميل عشان يشوفها */try{const t=Date.now();await r.set({[dn('sahra_city')]:mix,_t:t,_dt:t,_dev:DEV,_tt:t},{merge:true})}catch(e){}reload();return}}
   if(cloudWins){del('sahra_dirty');for(const k of KEYS){if(cloud[k]!=null){put(k,cloud[k]);sent[k]=cloud[k]}}put('sahra_tt',String(+d._tt||0));baseL=get('sahra_city');if(started){reload();return}}
   else{if(!forceLocal)for(const k of KEYS)if(cloud[k]!=null&&cloud[k]===get(k))sent[k]=cloud[k];if(loc&&loc!==cc&&!(neu&&d._dev===DEV))put('sahra_dirty','1')}
   if(pick)try{const s1=await r.get({source:'server'});syncT=(s1.exists&&s1.data()._t)||0}catch(e){}/* اختار حفظ جهازه: يمشي فوق السحابة */
   if(!pick&&cc&&get('sahra_city')&&sig(cc)===sig(get('sahra_city')))del('sahra_dirty');if(get('sahra_dirty')!=='1')flSeq=touchSeq;/* متطابقين = ما فيه شي معلق */
   ref=r;if(pick){act=true;put('sahra_own',TOK);touchSeq++;lastTouch=Date.now()}
   if(d&&d.ban&&(d.ban<0||d.ban>Date.now())&&user.uid!==ADMIN){banInfo={until:d.ban,why:d.banR||''};showBan()}
   startLive();
   if(forceLocal){act=true;put('sahra_own',TOK);put('sahra_dirty','1');await flush();if(started)reload()}else if(pick)flush();else if(started&&lastTouch&&Date.now()-lastTouch<60e3)arm();
  }catch(e){}
 })();
 function wait(ms){return Promise.race([ready,new Promise(r=>setTimeout(r,ms||8000))]).then(()=>{started=true;baseL=get('sahra_city');sg=sig(baseL)})}
 /* تبديل الشخصية: نحفظ الحالية ونحمّل المطلوبة (أو نبدأ جديدة) ثم نعيد التحميل */
 async function switchTo(n,info){
  clearTimeout(timer);if(ref){for(let i=0;i<40&&busy;i++)await sleep(100);await flush()}
  if(!mine())return reload();frozen=true;
  const m=meta();stash(ACT);if(info)m.list[ACT]=Object.assign(m.list[ACT]||{},info);
  if(!m.list[n])m.list[n]={nm:'',civ:'',pw:0,nw:1};
  m.act=n;m.t=Date.now();ACT=n;sent={};cloudCity=null;unstash(n);raw.call(ls,'sahra_ch',JSON.stringify(m));
  if(ref){try{await ref.set({sahra_ch:get('sahra_ch'),_t:Date.now()},{merge:true});sent['sahra_ch']=get('sahra_ch')}catch(e){}}
  location.reload();
 }

 /* ===== ربط الحساب: قوقل + إيميل ===== */
 const ERR={'auth/invalid-email':'الإيميل غلط','auth/weak-password':'كلمة السر لازم ٦ حروف أو أكثر','auth/email-already-in-use':'هالإيميل مستخدم بحساب ثاني — استخدم «دخول»','auth/credential-already-in-use':'هالحساب مربوط بحساب ثاني','auth/wrong-password':'كلمة السر غلط','auth/invalid-credential':'الإيميل أو كلمة السر غلط','auth/invalid-login-credentials':'الإيميل أو كلمة السر غلط','auth/user-not-found':'ما فيه حساب بهالإيميل','auth/too-many-requests':'محاولات كثيرة، جرّب بعد شوي','auth/network-request-failed':'ما فيه اتصال بالإنترنت','auth/popup-closed-by-user':'انسكرت نافذة قوقل','auth/unauthorized-domain':'رابط اللعبة مو مسموح في Firebase للحين','auth/provider-already-linked':'الحساب مربوط من قبل'};
 const msg=e=>ERR[e&&e.code]||('صار خطأ: '+((e&&e.code)||e));
 function info(){const u=A&&A.currentUser;if(!u)return {ok:false};const pr=u.providerData.map(p=>p.providerId);
  return {ok:true,uid:u.uid,anon:u.isAnonymous,google:pr.includes('google.com'),email:pr.includes('password')?(u.email||''):'',gmail:(u.providerData.find(p=>p.providerId==='google.com')||{}).email||''}}
 async function save1(){clearTimeout(timer);if(ref){for(let i=0;i<40&&busy;i++)await sleep(100);await flush()}}
 async function afterSwitch(){frozen=true;wipe();location.reload()}
 async function linkGoogle(){const p=new firebase.auth.GoogleAuthProvider();await save1();
  try{await A.currentUser.linkWithPopup(p);return 'تم ربط حسابك بقوقل ✓'}
  catch(e){if(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'){await A.currentUser.linkWithRedirect(p);return ''}
   if(e.code==='auth/credential-already-in-use'&&e.credential){if(!confirm('حساب قوقل هذا مربوط بحساب ثاني باللعبة. تبي تدخل عليه؟ (الحساب الحالي غير المربوط بيضيع)'))return '';await A.signInWithCredential(e.credential);await afterSwitch();return ''}
   throw new Error(msg(e))}}
 async function loginGoogle(){const p=new firebase.auth.GoogleAuthProvider();
  try{await A.signInWithPopup(p);await afterSwitch();return ''}
  catch(e){if(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'){sessionStorage.setItem('fb_sw','1');await A.signInWithRedirect(p);return ''}throw new Error(msg(e))}}
 async function linkEmail(em,pw){await save1();try{await A.currentUser.linkWithCredential(firebase.auth.EmailAuthProvider.credential(em.trim(),pw));return 'تم ربط حسابك بالإيميل ✓'}catch(e){throw new Error(msg(e))}}
 async function loginEmail(em,pw){try{await A.signInWithEmailAndPassword(em.trim(),pw);await afterSwitch();return ''}catch(e){throw new Error(msg(e))}}
 /* تسجيل خروج: يحفظ، يطلع، ويبدأ حساب ضيف جديد (حسابه المربوط يظل محفوظ ويرجع له بالدخول) */
 async function logout(){await save1();frozen=true;try{await A.signOut()}catch(e){}wipe();location.reload()}
 async function resetPw(em){try{await A.sendPasswordResetEmail(em.trim());return 'أرسلنا رابط تغيير كلمة السر لإيميلك ✓'}catch(e){throw new Error(msg(e))}}

 /* ===== المطوّر + الملف العام + الأسماء الفريدة + الإعدادات العامة ===== */
 const isAdm=()=>!!(user&&user.uid===ADMIN);
 const norm=v=>String(v||'').trim().toLowerCase().normalize('NFKC').replace(/[ً-ٰٟـ‌-‏]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[\s\/\.#\[\]]+/g,'');
 /* coll: names (أسماء الحكام) / anames (أسماء التحالفات) / atags (رموز التحالفات) */
 async function isFree(coll,v){const k=norm(v);if(!k)return false;if(!DB||!user)return true;try{const s=await DB.collection(coll).doc(k).get();return !s.exists||s.data().uid===user.uid}catch(e){return true}}
 async function claim(coll,v,old){const k=norm(v);if(!k)return false;if(!DB||!user)return true;
  try{const r=DB.collection(coll).doc(k);const s=await r.get();if(s.exists&&s.data().uid!==user.uid)return false;
   if(!s.exists)await r.set({uid:user.uid,v:String(v).slice(0,24),t:Date.now()});
   if(old!=null&&norm(old)&&norm(old)!==k){try{const o=DB.collection(coll).doc(norm(old)),os=await o.get();if(os.exists&&os.data().uid===user.uid)await o.delete()}catch(e){}}
   return true}catch(e){return true}}
 async function release(coll,v){const k=norm(v);if(!k||!DB||!user)return;try{const o=DB.collection(coll).doc(k),os=await o.get();if(os.exists&&os.data().uid===user.uid)await o.delete()}catch(e){}}
 /* أول ما يدخل: اسمه لازم يكون له، ولو مأخوذ ياخذ اسم تلقائي جديد */
 async function ensureName(nm){for(let tr=0;tr<12;tr++){if(await claim('names',nm))return nm;nm='الحاكم'+(100000000+Math.floor(Math.random()*899999999))}return nm}
 /* الملف العام: يشوفه المطوّر (بحث، إحصائيات، كشف الغش) */
 let pubAt=0,pubLast='';
 function pubPush(force){if(!DB||!user||!window.City||!City.pub)return;const now=Date.now();if(!force&&now-pubAt<60e3)return;
  let o;try{o=City.pub()}catch(e){return}if(!o)return;const js=JSON.stringify(o);if(!force&&js===pubLast)return;pubAt=now;pubLast=js;
  const r=DB.collection('pub').doc(user.uid);
  r.get().then(s=>{const h=(s.exists&&s.data().h)||[];const lh=h[h.length-1];if(!lh||now-lh.t>30*60e3){h.push({t:now,pw:o.pw,gm:o.gm,tr:o.tr,rs:o.rs});while(h.length>48)h.shift()}
   return r.set(Object.assign({},o,{at:now,h,acc:info().anon?0:1},s.exists&&s.data().c?{}:{c:now}),{merge:true})}).catch(()=>{})}
 setInterval(()=>pubPush(),5*60e3);
 /* الإعدادات العامة (صيانة، شريط إعلان، مضاعفة، بريد للكل) + بريد خاص لكل لاعب */
 let CFG={},inQ=[];
 function startLive(){try{
  DB.collection('config').doc('game').onSnapshot(s=>{CFG=s.exists?s.data():{};maint();try{window.City&&City.cfg&&City.cfg(CFG)}catch(e){}},()=>{});
  ref.collection('inbox').onSnapshot(q=>{q.docChanges().forEach(c=>{if(c.type!=='added')return;inQ.push({id:c.doc.id,d:c.doc.data()})});inFlush()},()=>{});
  setTimeout(()=>pubPush(true),4000)}catch(e){}}
 function inFlush(){if(!act||!window.City||!City.inbox||!City.ready||!City.ready())return setTimeout(inFlush,1500);
  while(inQ.length){const x=inQ.shift();let ok=false;try{ok=City.inbox(x.d)}catch(e){}
   if(x.d&&x.d.cmd==='ban'&&!isAdm()){banInfo={until:x.d.until,why:x.d.why||''};showBan()}
   ref.collection('inbox').doc(x.id).delete().catch(()=>{})}
  flush()}
 function overlay(id,html){let e=document.getElementById(id);if(!e){e=document.createElement('div');e.id=id;e.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(10,12,20,.94);color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:600 17px/1.7 system-ui,Tahoma;direction:rtl';document.body.appendChild(e)}e.innerHTML=html;return e}
 function maint(){const m=CFG&&CFG.maint;const e=document.getElementById('mtov');
  if(m&&m.on&&!isAdm()){overlay('mtov',`<div><div style="font-size:54px">🛠️</div><b style="font-size:22px;color:#ffd36b">اللعبة تحت الصيانة</b><p>${String(m.msg||'نرجع لكم بعد شوي إن شاء الله').replace(/[<>&]/g,'')}</p></div>`)}else if(e)e.remove()}
 function showBan(){const b=banInfo;if(!b)return;const u=b.until<0?'دائم':new Date(b.until).toLocaleString('ar-SA');
  overlay('banov',`<div><div style="font-size:54px">⛔</div><b style="font-size:22px;color:#ff7b7b">حسابك محظور</b><p>مدة الحظر: ${u}</p>${b.why?`<p>السبب: ${String(b.why).replace(/[<>&]/g,'')}</p>`:''}</div>`)}
 /* أدوات المطوّر (السيرفر يرفضها لأي حساب غير حسابه) */
 const adm={
  list:async()=>{const q=await DB.collection('pub').get();return q.docs.map(d=>Object.assign({uid:d.id},d.data()))},
  pub:async uid=>{const s=await DB.collection('pub').doc(uid).get();return s.exists?Object.assign({uid},s.data()):null},
  user:async uid=>{const s=await DB.collection('users').doc(uid).get();return s.exists?s.data():null},
  send:(uid,msg)=>DB.collection('users').doc(uid).collection('inbox').add(Object.assign({at:Date.now()},msg)),
  setUser:(uid,patch)=>DB.collection('users').doc(uid).set(patch,{merge:true}),
  wipeUser:async uid=>{await DB.collection('users').doc(uid).set({wiped:Date.now()});},
  delPub:uid=>DB.collection('pub').doc(uid).delete(),
  cfg:patch=>DB.collection('config').doc('game').set(patch,{merge:true}),
  getCfg:()=>CFG,
  log:(a,x)=>DB.collection('logs').add({a,x:x||'',at:Date.now()}).catch(()=>{}),
  logs:async()=>{const q=await DB.collection('logs').orderBy('at','desc').limit(150).get();return q.docs.map(d=>d.data())},
  codes:async()=>{const q=await DB.collection('codes').get();return q.docs.map(d=>Object.assign({k:d.id},d.data())).sort((a,b)=>(b.at||0)-(a.at||0))},
  codeSet:(k,o)=>DB.collection('codes').doc(k).set(Object.assign({n:0,at:Date.now()},o)),
  codeDel:k=>DB.collection('codes').doc(k).delete(),
  freeName:async(v)=>{const k=norm(v);if(k)await DB.collection('names').doc(k).delete()},
  db:()=>DB
 };
 /* أكواد الهدايا: كل لاعب يستخدم الكود مرة وحدة، والسيرفر يتأكد من العدد والانتهاء */
 const codeK=c=>String(c||'').trim().toUpperCase().replace(/[\s\/\.#\[\]]+/g,'').slice(0,24);
 async function redeem(c){const k=codeK(c);if(!k)throw new Error('اكتب الكود');if(!DB||!user)throw new Error('ما فيه اتصال، جرّب بعد شوي');
  const r=DB.collection('codes').doc(k),u=r.collection('by').doc(user.uid);
  try{return await DB.runTransaction(async t=>{const s=await t.get(r);if(!s.exists)throw new Error('❌ الكود غلط');const d=s.data();
   if(d.until&&d.until<Date.now())throw new Error('⌛ الكود منتهي');if(d.max&&(d.n|0)>=d.max)throw new Error('الكود خلص، انستخدم بالكامل');
   const us=await t.get(u);if(us.exists)throw new Error('استخدمت هالكود قبل ✋');
   t.set(u,{at:Date.now()});t.update(r,{n:(d.n|0)+1});return {k,att:d.att||{}}})}
  catch(e){if(e&&e.code)throw new Error(e.code==='permission-denied'?'الكود غلط أو منتهي':'صار خطأ، جرّب مرة ثانية');throw e}}
 /* النسخ الاحتياطية (بالجهاز وبالسحابة) */
 const baks=()=>[...bakL().map(b=>({t:b.t,c:b.c,w:'الجهاز'})),...cloudBk.map(b=>({t:b.t,c:b.c,w:'السحابة'}))].sort((a,b)=>b.t-a.t).map(b=>({...b,...sum(b.c)}));
 async function restore(c){const cur=get('sahra_city');bakPut(cur,'r');frozen=true;put('sahra_own',TOK);put('sahra_city',c);put('sahra_dirty','1');
  if(ref){const t=Date.now();try{await ref.set({[dn('sahra_city')]:c,_t:t,_dt:t,_dev:DEV},{merge:true})}catch(e){}}location.reload()}
 return {baks,restore,redeem,codeK,isAdm,norm,isFree,claim,release,ensureName,pubPush,cfg:()=>CFG,adm,wait,push:()=>push(true),switchTo,meta,uid:()=>user&&user.uid,info,linkGoogle,loginGoogle,linkEmail,loginEmail,resetPw,logout};
})();
