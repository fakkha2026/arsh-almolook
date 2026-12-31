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
 /* ٣١ ديسمبر: صفحة وحدة بس تحفظ. آخر صفحة انفتحت (بالجهاز: sahra_own، وبين الأجهزة: _own بالسحابة) هي اللي تكتب، والقديمة ما تكتب فوقها وتعيد التحميل لما يرجع لها.
    قبل كذا صفحة قديمة مفتوحة كانت تكتب حفظها القديم فوق التقدم الجديد (رابط التطوير واللاعبين نفس المكان) */
 const TOK=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 let frozen=false,held=false,lost=false,hidAt=0,chkAt=Date.now();
 try{raw.call(ls,'sahra_own',TOK)}catch(e){}
 const last0=(()=>{try{return (JSON.parse(get('sahra_city')||'null')||{}).last||0}catch(e){return 0}})();
 const mine=()=>{const o=get('sahra_own');return !o||o===TOK};
 const reload=()=>{frozen=true;location.reload()};
 function lose(cl){if(lost)return;lost=true;frozen=true;clearTimeout(timer);if(cl)try{raw.call(ls,'sahra_cl','1')}catch(e){}
  if(document.visibilityState==='visible'){const e=overlay('ownov','<div><div style="font-size:54px">📱</div><b style="font-size:22px;color:#ffd36b">اللعبة مفتوحة بمكان ثاني</b><p>تقدمك محفوظ هناك.</p><button style="font:700 18px Tahoma;padding:10px 26px;border:0;border-radius:12px;background:#ffd36b;color:#2a1d00">كمّل هنا</button></div>');e.querySelector('button').onclick=()=>location.reload()}}
 async function ownChk(){chkAt=Date.now();if(!ref||lost)return true;
  for(let i=0;i<4;i++){try{const d=(await ref.get({source:'server'})).data()||{};if(d._own&&d._own!==TOK){lose(1);if(document.visibilityState==='visible'&&i<9&&held)location.reload();return false}return true}catch(e){await sleep(2000*(i+1))}}
  return true}
 window.addEventListener('storage',e=>{if(e.key==='sahra_own'&&!mine())lose()});
 document.addEventListener('visibilitychange',async()=>{
  if(document.visibilityState==='hidden'){hidAt=Date.now();return}
  if(lost||!mine())return reload();
  if(ref&&hidAt&&Date.now()-hidAt>20e3){held=true;const ok=await ownChk();held=false;if(ok&&!lost)push(false)}});
 setInterval(()=>{if(document.visibilityState==='visible'&&!held&&Date.now()-chkAt>180e3)ownChk()},30e3);
 async function flush(){
  if(!ref||held||lost||frozen||!mine())return;if(busy){again=true;return}busy=true;
  const up={};let n=0;
  for(const k of ALL){const v=get(k);if(v==null||sent[k]===v)continue;
   /* حماية: لا نكتب حساب أضعف فوق حساب أقوى محفوظ بالسحابة */
   if(k==='sahra_city'&&cloudCity&&score(cloudCity)>score(v)+5)continue;
   up[dn(k)]=v;n++}
  if(n){up._t=Date.now();try{await ref.set(up,{merge:true});for(const k of ALL){const v=get(k);if(up[dn(k)]===v)sent[k]=v}if(up[dn('sahra_city')])cloudCity=up[dn('sahra_city')]}catch(e){}}
  pubPush();
  busy=false;if(again){again=false;flush()}
 }
 let firstAt=0;
 function push(now){if(!ref)return;if(!firstAt)firstAt=Date.now();clearTimeout(timer);timer=setTimeout(()=>{firstAt=0;flush()},now||Date.now()-firstAt>8000?0:3000)}
 Storage.prototype.setItem=function(k,v){if(this===ls&&ALL.includes(k)&&(frozen||lost||!mine()))return;raw.call(this,k,v);if(this===ls&&ALL.includes(k))push(false)};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')push(true)});
 window.addEventListener('pagehide',()=>push(true));
 let user=null,A=null,DB=null,banInfo=null;
 const ADMIN='o5js8T8pWJPMcrik4ny4H00LjZK2';
 const wipe=()=>{try{for(const k of Object.keys(ls))if(/^sahra_(civ|city|map|ch|x\d)/.test(k))ls.removeItem(k)}catch(e){}};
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
     if(cm&&cm.list&&(cm.t||0)>(lm.t||0)){if((cm.act|0)!==(lm.act|0)){stash(lm.act|0);unstash(cm.act|0)}raw.call(ls,'sahra_ch',d.sahra_ch);ACT=cm.act|0;if(started){reload();return}}
     if(get('sahra_ch')===d.sahra_ch)sent['sahra_ch']=d.sahra_ch}catch(e){}}
   const cloud={};for(const k of KEYS)if(typeof d[dn(k)]==='string')cloud[k]=d[dn(k)];
   cloudCity=forceLocal?null:(cloud.sahra_city||null);
   const loc=get('sahra_city'),sc=score(cloud.sahra_city),sl=score(loc);
   const cloudWins=!forceLocal&&cloud.sahra_city!=null&&(sl<0||sc>sl||(sc===sl&&lastOf(cloud.sahra_city)>last0)||get('sahra_cl')==='1');try{ls.removeItem('sahra_cl')}catch(e){}
   if(d.sahra_city!=null||loc!=null){try{await r.set({_own:TOK},{merge:true})}catch(e){}}
   if(cloudWins){for(const k of KEYS){if(cloud[k]!=null){try{raw.call(ls,k,cloud[k])}catch(e){}sent[k]=cloud[k]}}if(started){reload();return}}
   else if(!forceLocal){for(const k of KEYS)if(cloud[k]!=null&&cloud[k]===get(k))sent[k]=cloud[k]}
   ref=r;
   if(d&&d.ban&&(d.ban<0||d.ban>Date.now())&&user.uid!==ADMIN){banInfo={until:d.ban,why:d.banR||''};showBan()}
   startLive();
   if(forceLocal){await flush();if(started)location.reload()}else flush();
  }catch(e){}
 })();
 function wait(ms){return Promise.race([ready,new Promise(r=>setTimeout(r,ms||8000))]).then(()=>{started=true})}
 /* تبديل الشخصية: نحفظ الحالية ونحمّل المطلوبة (أو نبدأ جديدة) ثم نعيد التحميل */
 async function switchTo(n,info){
  clearTimeout(timer);if(ref){for(let i=0;i<40&&busy;i++)await sleep(100);await flush()}
  if(lost||!mine())return reload();frozen=true;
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
 function inFlush(){if(!window.City||!City.inbox||!City.ready||!City.ready())return setTimeout(inFlush,1500);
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
 return {redeem,codeK,isAdm,norm,isFree,claim,release,ensureName,pubPush,cfg:()=>CFG,adm,wait,push:()=>push(true),switchTo,meta,uid:()=>user&&user.uid,info,linkGoogle,loginGoogle,linkEmail,loginEmail,resetPw,logout};
})();
