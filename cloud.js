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
 async function flush(){
  if(!ref)return;if(busy){again=true;return}busy=true;
  const up={};let n=0;
  for(const k of ALL){const v=get(k);if(v==null||sent[k]===v)continue;
   /* حماية: لا نكتب حساب أضعف فوق حساب أقوى محفوظ بالسحابة */
   if(k==='sahra_city'&&cloudCity&&score(cloudCity)>score(v)+5)continue;
   up[dn(k)]=v;n++}
  if(n){up._t=Date.now();try{await ref.set(up,{merge:true});for(const k of ALL){const v=get(k);if(up[dn(k)]===v)sent[k]=v}if(up[dn('sahra_city')])cloudCity=up[dn('sahra_city')]}catch(e){}}
  busy=false;if(again){again=false;flush()}
 }
 let firstAt=0;
 function push(now){if(!ref)return;if(!firstAt)firstAt=Date.now();clearTimeout(timer);timer=setTimeout(()=>{firstAt=0;flush()},now||Date.now()-firstAt>8000?0:3000)}
 Storage.prototype.setItem=function(k,v){raw.call(this,k,v);if(this===ls&&ALL.includes(k))push(false)};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')push(true)});
 window.addEventListener('pagehide',()=>push(true));
 let user=null,A=null;
 const wipe=()=>{try{for(const k of Object.keys(ls))if(/^sahra_(civ|city|map|ch|x\d)/.test(k))ls.removeItem(k)}catch(e){}};
 const ready=(async()=>{
  try{
   if(!window.firebase||!window.FB_CONFIG)return;
   if(!firebase.apps.length)firebase.initializeApp(FB_CONFIG);
   const auth=firebase.auth(),db=firebase.firestore();
   A=auth;
   try{const rr=await auth.getRedirectResult();if(rr&&rr.user&&sessionStorage.getItem('fb_sw')){sessionStorage.removeItem('fb_sw');wipe();}}
   catch(e){if(e&&e.credential&&(e.code==='auth/credential-already-in-use'||e.code==='auth/email-already-in-use')){try{await auth.signInWithCredential(e.credential);wipe()}catch(_){}}}
   user=await new Promise(res=>{const u=auth.onAuthStateChanged(x=>{u();res(x)})});
   for(let tr=0;!user&&tr<20;tr++){try{user=(await auth.signInAnonymously()).user}catch(e){await sleep(Math.min(15000,2000*(tr+1)))}}
   if(!user)return;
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
     if(cm&&cm.list&&(cm.t||0)>(lm.t||0)){if((cm.act|0)!==(lm.act|0)){stash(lm.act|0);unstash(cm.act|0)}raw.call(ls,'sahra_ch',d.sahra_ch);ACT=cm.act|0;if(started){location.reload();return}}
     if(get('sahra_ch')===d.sahra_ch)sent['sahra_ch']=d.sahra_ch}catch(e){}}
   const cloud={};for(const k of KEYS)if(typeof d[dn(k)]==='string')cloud[k]=d[dn(k)];
   cloudCity=forceLocal?null:(cloud.sahra_city||null);
   const loc=get('sahra_city'),sc=score(cloud.sahra_city),sl=score(loc);
   const cloudWins=!forceLocal&&cloud.sahra_city!=null&&(sl<0||sc>sl||(sc===sl&&lastOf(cloud.sahra_city)>lastOf(loc)));
   if(cloudWins){for(const k of KEYS){if(cloud[k]!=null){try{raw.call(ls,k,cloud[k])}catch(e){}sent[k]=cloud[k]}}if(started){location.reload();return}}
   else if(!forceLocal){for(const k of KEYS)if(cloud[k]!=null&&cloud[k]===get(k))sent[k]=cloud[k]}
   ref=r;
   if(forceLocal){await flush();if(started)location.reload()}else flush();
  }catch(e){}
 })();
 function wait(ms){return Promise.race([ready,new Promise(r=>setTimeout(r,ms||8000))]).then(()=>{started=true})}
 /* تبديل الشخصية: نحفظ الحالية ونحمّل المطلوبة (أو نبدأ جديدة) ثم نعيد التحميل */
 async function switchTo(n,info){
  clearTimeout(timer);if(ref){for(let i=0;i<40&&busy;i++)await sleep(100);await flush()}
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
 async function afterSwitch(){wipe();location.reload()}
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
 async function resetPw(em){try{await A.sendPasswordResetEmail(em.trim());return 'أرسلنا رابط تغيير كلمة السر لإيميلك ✓'}catch(e){throw new Error(msg(e))}}
 return {wait,push:()=>push(true),switchTo,meta,uid:()=>user&&user.uid,info,linkGoogle,loginGoogle,linkEmail,loginEmail,resetPw};
})();
