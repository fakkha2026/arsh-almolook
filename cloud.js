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
 let user=null;
 const ready=(async()=>{
  try{
   if(!window.firebase||!window.FB_CONFIG)return;
   if(!firebase.apps.length)firebase.initializeApp(FB_CONFIG);
   const auth=firebase.auth(),db=firebase.firestore();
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
 return {wait,push:()=>push(true),switchTo,meta,uid:()=>user&&user.uid};
})();
