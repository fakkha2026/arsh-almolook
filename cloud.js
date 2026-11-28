/* ===== حفظ سحابي لحساب اللاعب (يرجع تقدمك من أي جهاز ومن أي متصفح) ===== */
window.CloudSave=(function(){
 const KEYS=['sahra_civ','sahra_city','sahra_map'],ALL=[...KEYS,'sahra_ch'];
 let col=null,timer=null,busy=false,again=false,started=false;let sent={};
 const ls=(()=>{try{return window.localStorage}catch(e){return null}})();
 const get=k=>{try{return ls?ls.getItem(k):null}catch(e){return null}};
 const raw=Storage.prototype.setItem;
 /* الشخصيات: كل شخصية لها خانة بالسحابة (الأولى بنفس الأسماء القديمة) */
 const meta=()=>{try{const m=JSON.parse(get('sahra_ch')||'null');return m&&m.list?m:{act:0,list:[],t:0}}catch(e){return {act:0,list:[],t:0}}};
 let ACT=meta().act|0;
 const dn=k=>k==='sahra_ch'||!ACT?k:k+'@'+ACT;
 const stash=n=>{const o={};for(const k of KEYS)o[k]=get(k);try{raw.call(ls,'sahra_x'+n,JSON.stringify(o))}catch(e){}};
 const unstash=n=>{let o=null;try{o=JSON.parse(get('sahra_x'+n)||'null')}catch(e){}for(const k of KEYS){try{if(o&&o[k]!=null)raw.call(ls,k,o[k]);else ls.removeItem(k)}catch(e){}}};
 const score=s=>{try{const o=JSON.parse(s||'null');if(!o||!o.blds)return -1;const B=o.blds.filter(b=>b.t!=='palm'&&b.t!=='road'&&!/^d_/.test(b.t));return B.reduce((a,b)=>a+(b.lv||1),0)+(o.wall||0)+B.length}catch(e){return -1}};
 const lastOf=s=>{try{return (JSON.parse(s||'null')||{}).last||0}catch(e){return 0}};
 async function flush(){
  if(!col)return;if(busy){again=true;return}busy=true;
  const A0=ACT;for(const k of ALL){if(ACT!==A0)break;const v=get(k);if(v==null||sent[k]===v)continue;
   /* حماية: لا نكتب فوق حساب أقوى محفوظ في السحابة */
   if(k==='sahra_city'){try{const s=await col.doc(dn(k)).get();const d=s&&s.exists?s.data():null;
    if(d&&typeof d.v==='string'&&score(d.v)>score(v)){for(const kk of KEYS){try{const s2=await col.doc(dn(kk)).get();const d2=s2&&s2.exists?s2.data():null;if(d2&&typeof d2.v==='string'){raw.call(ls,kk,d2.v);sent[kk]=d2.v}}catch(e){}}busy=false;location.reload();return}}
    catch(e){continue}}
   try{await col.doc(dn(k)).set({v,t:Date.now()});sent[k]=v}catch(e){}}
  busy=false;if(again){again=false;flush()}
 }
 let firstAt=0;
 function push(now){if(!col)return;if(!firstAt)firstAt=Date.now();clearTimeout(timer);timer=setTimeout(()=>{firstAt=0;flush()},now||Date.now()-firstAt>8000?0:3000)}
 Storage.prototype.setItem=function(k,v){raw.call(this,k,v);if(this===ls&&ALL.includes(k))push(false)};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')push(true)});
 window.addEventListener('pagehide',()=>push(true));
 const ready=(async()=>{
  try{
   if(!window.claude||!claude.use)return;
   const db=await claude.use('db');
   if(!db)return;
   const c=db.collection('saves');
   const cloud={};
   /* أول شي نعرف أي شخصية شغالة (لو بدّلت من جهاز ثاني) */
   try{const s=await Promise.race([c.doc('sahra_ch').get(),new Promise((_,j)=>setTimeout(()=>j(0),4000))]);const d=s&&s.exists?s.data():null;if(d&&typeof d.v==='string'){const cm=JSON.parse(d.v),lm=meta();
     if(cm&&cm.list&&(cm.t||0)>(lm.t||0)){if((cm.act|0)!==(lm.act|0)){stash(lm.act|0);unstash(cm.act|0)}raw.call(ls,'sahra_ch',d.v);ACT=cm.act|0;if(started){location.reload();return}}if(get('sahra_ch')===d.v)sent['sahra_ch']=d.v}}catch(e){}
   /* نقرأ السحابة، ولو فشلت القراءة نعيد المحاولة وما نكتب شي لين تنجح */
   for(let tr=0;;tr++){let fail=false;for(const k of KEYS){try{const s=await c.doc(dn(k)).get();const d=s&&s.exists?s.data():null;if(d&&typeof d.v==='string')cloud[k]=d.v}catch(e){fail=true}}
    if(!fail)break;await new Promise(r=>setTimeout(r,Math.min(15000,2000*(tr+1))))}
   const loc=get('sahra_city');
   const sc=score(cloud.sahra_city),sl=score(loc);
   const cloudWins=cloud.sahra_city!=null&&(sl<0||sc>sl||(sc===sl&&lastOf(cloud.sahra_city)>lastOf(loc)));
   if(cloudWins){for(const k of KEYS){if(cloud[k]!=null){try{raw.call(ls,k,cloud[k])}catch(e){}sent[k]=cloud[k]}}if(started){location.reload();return}}
   else{for(const k of KEYS)if(cloud[k]!=null)sent[k]=cloud[k]}
   col=c;flush();
  }catch(e){}
 })();
 function wait(ms){return Promise.race([ready,new Promise(r=>setTimeout(r,ms||8000))]).then(()=>{started=true})}
 /* تبديل الشخصية: نحفظ الحالية ونحمّل المطلوبة (أو نبدأ جديدة) ثم نعيد التحميل */
 async function switchTo(n,info){
  clearTimeout(timer);if(col){for(let i=0;i<40&&busy;i++)await new Promise(r=>setTimeout(r,100));await flush()}
  const m=meta();stash(ACT);if(info)m.list[ACT]=Object.assign(m.list[ACT]||{},info);
  if(!m.list[n])m.list[n]={nm:'',civ:'',pw:0,nw:1};
  m.act=n;m.t=Date.now();ACT=n;sent={};unstash(n);raw.call(ls,'sahra_ch',JSON.stringify(m));
  if(col){try{await col.doc('sahra_ch').set({v:get('sahra_ch'),t:Date.now()});sent['sahra_ch']=get('sahra_ch')}catch(e){}}
  location.reload();
 }
 return {wait,push:()=>push(true),switchTo,meta};
})();
