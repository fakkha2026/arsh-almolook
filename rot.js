/* ===== اللعبة دايم بالعرض: لو الجوال بالطول نلف الشاشة كاملة ٩٠ درجة ===== */
(function(){
 const D=document,R=D.documentElement;
 const st=D.createElement('style');
 st.textContent=':root{--vw:1vw;--vh:1vh;--st:env(safe-area-inset-top);--sb:env(safe-area-inset-bottom);--sl:env(safe-area-inset-left);--sr:env(safe-area-inset-right)}'+
  '@supports (height:1dvh){:root{--vh:1dvh}}'+
  'html.rot{overflow:hidden;background:#0a1c2e}'+
  'html.rot body,html.sc body{position:fixed;left:0;top:0;margin:0;width:var(--rw);height:var(--rh);transform-origin:0 0;overflow:hidden}'+
  'html.rot body{transform:translate(var(--rtx),var(--rty)) rotate(90deg) scale(var(--rs))}'+
  'html.sc body{transform:scale(var(--rs))}'+
  'html.rot,html.sc{--vw:calc(var(--rw) / 100);--vh:calc(var(--rh) / 100)}'+
  'html.rot{--st:0px;--sb:0px;--sl:0px;--sr:var(--rsb)}'+
  'html.sc{overflow:hidden;--st:calc(env(safe-area-inset-top) / var(--rs));--sb:calc(env(safe-area-inset-bottom) / var(--rs));--sl:calc(env(safe-area-inset-left) / var(--rs));--sr:calc(env(safe-area-inset-right) / var(--rs))}';
 D.head.appendChild(st);
 /* القيم الأصلية */
 const gIW=Object.getOwnPropertyDescriptor(window,'innerWidth')||Object.getOwnPropertyDescriptor(Window.prototype,'innerWidth');
 const gIH=Object.getOwnPropertyDescriptor(window,'innerHeight')||Object.getOwnPropertyDescriptor(Window.prototype,'innerHeight');
 const nW=()=>gIW.get.call(window),nH=()=>gIH.get.call(window);
 const coarse=window.matchMedia&&matchMedia('(pointer:coarse)').matches;
 let TALL=true/* ١٨ ديسمبر: النسخة الجديدة لكل اللاعبين */;try{localStorage.setItem('tallUI','1')}catch(e){}
 let on=false,rot=false,K=1,W=0,T=0,CW=0,CH=0,SB=0;
 /* نقيس الحواف الآمنة */
 const pr=D.createElement('div');pr.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
 function inset(){if(!pr.isConnected)(D.body||R).appendChild(pr);const c=getComputedStyle(pr);return [parseFloat(c.paddingTop)||0,parseFloat(c.paddingBottom)||0]}
 function calc(){
  const w=nW(),h=nH(),was=on+'|'+rot+'|'+K;rot=coarse&&h>w&&!TALL;
  /* الجوال: نصغّر كل الواجهة شوي مثل رايز */
  K=coarse&&Math.min(w,h)<520?0.82:1;on=rot||K!==1;
  R.classList.toggle('rot',rot);R.classList.toggle('tall',TALL);R.classList.toggle('sc',on&&!rot);
  if(on){const [t,b]=rot?inset():[0,0];W=w;T=t;SB=b;CW=(rot?h-t:w)/K;CH=(rot?w:h)/K;
   R.style.setProperty('--rw',CW+'px');R.style.setProperty('--rh',CH+'px');R.style.setProperty('--rtx',W+'px');R.style.setProperty('--rty',T+'px');R.style.setProperty('--rsb',(SB/K)+'px');R.style.setProperty('--rs',K)}
  media();return was!==on+'|'+rot+'|'+K}
 /* أبعاد الشاشة اللي تشوفها اللعبة */
 Object.defineProperty(window,'innerWidth',{configurable:true,get(){return on?CW:nW()}});
 Object.defineProperty(window,'innerHeight',{configurable:true,get(){return on?CH:nH()}});
 /* إحداثيات اللمس والضغط */
 const fix=(P,a,b)=>{const dx=Object.getOwnPropertyDescriptor(P,a),dy=Object.getOwnPropertyDescriptor(P,b);if(!dx||!dy)return;
  Object.defineProperty(P,a,{configurable:true,get(){const v=dx.get.call(this);return !on?v:rot?(dy.get.call(this)-T)/K:v/K}});
  Object.defineProperty(P,b,{configurable:true,get(){const v=dy.get.call(this);return !on?v:rot?(W-dx.get.call(this))/K:v/K}})};
 fix(MouseEvent.prototype,'clientX','clientY');fix(MouseEvent.prototype,'pageX','pageY');fix(MouseEvent.prototype,'x','y');
 if(window.Touch){fix(Touch.prototype,'clientX','clientY');fix(Touch.prototype,'pageX','pageY')}
 const gbr=Element.prototype.getBoundingClientRect;
 Element.prototype.getBoundingClientRect=function(){const r=gbr.call(this);if(!on)return r;return rot?new DOMRect((r.top-T)/K,(W-r.right)/K,r.height/K,r.width/K):new DOMRect(r.left/K,r.top/K,r.width/K,r.height/K)};
 const efp=Document.prototype.elementFromPoint;
 Document.prototype.elementFromPoint=function(x,y){return !on?efp.call(this,x,y):rot?efp.call(this,W-y*K,x*K+T):efp.call(this,x*K,y*K)};
 /* قوانين @media تنحسب على أبعاد اللعبة بالعرض */
 const Q=new WeakMap();
 function one(q){q=q.trim();if(!q)return true;
  return q.split(/\s+and\s+/).every(p=>{p=p.trim();if(!p.startsWith('('))return p!=='print';
   const m=/^\(\s*([\w-]+)\s*(?::\s*([^)]+))?\)$/.exec(p);if(!m)return true;const f=m[1],v=(m[2]||'').trim(),w=innerWidth,h=innerHeight,n=parseFloat(v);
   const ar=()=>{const [a,b]=v.split('/').map(Number);return a/(b||1)};
   switch(f){case 'max-width':return w<=n;case 'min-width':return w>=n;case 'max-height':return h<=n;case 'min-height':return h>=n;
    case 'orientation':return v==='landscape'?w>=h:h>w;case 'max-aspect-ratio':return w/h<=ar();case 'min-aspect-ratio':return w/h>=ar();
    default:try{return matchMedia(p).matches}catch(e){return true}}})}
 function walk(L){for(const r of L){if(r.media&&r.cssRules&&r.type===4){if(!Q.has(r))Q.set(r,r.media.mediaText);const o=Q.get(r);
   const t=on?(o.split(',').some(one)?'all':'not all'):o;if(r.media.mediaText!==t)r.media.mediaText=t;walk(r.cssRules)}else if(r.cssRules)walk(r.cssRules)}}
 function media(){for(const s of D.styleSheets){let L;try{L=s.cssRules}catch(e){continue}if(L)walk(L)}}
 calc();
 D.addEventListener('DOMContentLoaded',()=>{calc()});
 addEventListener('load',()=>{if(calc())dispatchEvent(new Event('resize'));else media()});
 let rt=0;const re=()=>{clearTimeout(rt);rt=setTimeout(()=>{calc()},60)};
 addEventListener('resize',e=>{if(!e.isTrusted)return;calc();re()},true);
 addEventListener('orientationchange',re);
 /* أي ورقة ستايل تنضاف بعدين */
 new MutationObserver(()=>media()).observe(D.head,{childList:true});
 window.Rot={on:()=>on,rot:()=>rot,k:()=>K};
})();
