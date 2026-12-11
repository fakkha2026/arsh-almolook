/* ===== كيبورد خاص داخل اللعبة: يطلع بالعرض مع الشاشة لما الجوال بالطول (اللعبة ملفوفة) ===== */
(function(){
 const D=document,R=D.documentElement;
 const L={
  ar:[['ض','ص','ث','ق','ف','غ','ع','ه','خ','ح','ج'],['ش','س','ي','ب','ل','ا','ت','ن','م','ك','ط'],['ذ','ئ','ء','ؤ','ر','ى','ة','و','ز','ظ','د'],['أ','إ','آ','،','؟','.','!']],
  en:[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l'],['z','x','c','v','b','n','m'],[',','.','?','!',"'",'@']],
  num:[['1','2','3','4','5','6','7','8','9','0'],['-','/',':','(',')','"','#','%','+','='],['😂','👍','🔥','❤️','🙏','😅','🤝','👋','💪','🚩'],['،','؟','.','!','*','_']]
 };
 let mode='ar',up=false,cur=null,box=null,rep=0,repT=0;const B={};
 const rotOn=()=>R.classList.contains('rot');
 const st=D.createElement('style');
 st.textContent=
  '.vkb{position:fixed;left:0;right:0;bottom:0;z-index:9999;display:none;flex-direction:column;gap:4px;padding:5px 6px calc(6px + var(--sb,0px));background:linear-gradient(#22324a,#141f31);border-top:2px solid #c9a25a;box-shadow:0 -6px 18px #0008;font-family:Cairo,sans-serif;direction:ltr;user-select:none;-webkit-user-select:none;touch-action:none}'+
  'html.vkbon .vkb{display:flex}'+
  '.vkb .vr{display:flex;gap:5px;justify-content:center}'+
  '.vkb button{flex:1 1 0;min-width:0;max-width:62px;height:36px;border:0;border-radius:7px;background:#f4ead4;color:#3a2408;font:700 19px Cairo,sans-serif;box-shadow:0 2px 0 #8a6a3a;padding:0;-webkit-tap-highlight-color:transparent}'+
  '.vkb button.k2{background:#9fb3cc;color:#14233d;font-size:15px;max-width:96px;flex-grow:1.5}'+
  '.vkb button.sp{max-width:none;flex-grow:6;font-size:14px}'+
  '.vkb button.go{background:linear-gradient(#f2c94c,#c98a12);color:#4a2a00;max-width:110px;flex-grow:2;font-size:15px}'+
  '.vkb button.on{background:#ffd54a}'+
  '.vkb button.dn{transform:translateY(2px);box-shadow:none;filter:brightness(.85)}'+
  'html.vkbon .win{place-items:start center;padding-bottom:calc(var(--kbh,200px) + 4px)}'+
  'html.vkbon .win .abox{height:100%!important;max-height:100%}'+
  'input.vkbf{box-shadow:0 0 0 2px #ffd54a}'+
  '.vkb .vtx{display:flex;align-items:center;gap:2px;direction:rtl;height:38px;padding:0 14px;border-radius:19px;border:2px solid #c9a25a;background:#f4ead4;color:#3a2408;font:700 16px Cairo,sans-serif;overflow:hidden;white-space:nowrap}'+
  '.vkb .vtt{overflow:hidden;text-overflow:clip;direction:rtl;unicode-bidi:plaintext;display:flex;justify-content:flex-end;min-width:0}'+
  '.vkb .vtt.ph{color:#8a6a3a;font-weight:600}'+
  '.vkb .vcar{flex:none;width:2px;height:22px;background:#3a2408;animation:vcb 1s steps(1) infinite}'+
  '@keyframes vcb{50%{opacity:0}}';
 D.head.appendChild(st);
 function build(){if(box)return;box=D.createElement('div');box.className='vkb';box.setAttribute('role','group');box.setAttribute('aria-label','لوحة المفاتيح');
  (D.body||R).appendChild(box);
  box.addEventListener('pointerdown',e=>{const b=e.target.closest('button');e.preventDefault();if(!b)return;b.classList.add('dn');press(b.dataset.k);
   if(b.dataset.k==='bs'){clearTimeout(repT);repT=setTimeout(function r(){press('bs');repT=setTimeout(r,70)},380)}});
  const off=e=>{clearTimeout(repT);box.querySelectorAll('.dn').forEach(b=>b.classList.remove('dn'))};
  box.addEventListener('pointerup',off);box.addEventListener('pointercancel',off);box.addEventListener('pointerleave',off)}
 function draw(){build();const rows=L[mode].map(r=>r.map(c=>{const t=mode==='en'&&up?c.toUpperCase():c;return `<button data-k="c:${t}">${t}</button>`}));
  if(mode==='en')rows[2].unshift(`<button class="k2 ${up?'on':''}" data-k="sh" aria-label="حروف كبيرة">⇧</button>`);
  rows[2].push('<button class="k2" data-k="bs" aria-label="مسح">⌫</button>');
  const last=`<button class="k2" data-k="hide" aria-label="إخفاء">⌄</button><button class="k2" data-k="m:${mode==='num'?'ar':'num'}">${mode==='num'?'أبج':'123 😀'}</button><button class="k2" data-k="m:${mode==='en'?'ar':'en'}">${mode==='en'?'عربي':'EN'}</button><button class="sp" data-k="c: ">${mode==='en'?'space':'مسافة'}</button><button class="go" data-k="ent">${B[cur]&&B[cur].lab||'إرسال'}</button>`;
  box.innerHTML='<div class="vtx"><span class="vtt"></span><i class="vcar"></i></div>'+rows.map(r=>`<div class="vr" ${mode==='ar'?'dir="rtl"':''}>${r.join('')}</div>`).join('')+`<div class="vr">${last}</div>`;
  show();R.style.setProperty('--kbh',box.offsetHeight+'px')}
 /* نعرض اللي تكتبه فوق الكيبورد عشان تشوفه */
 function show(){if(!box)return;const t=box.querySelector('.vtt'),i=el();if(!t)return;const v=i?i.value:'';t.classList.toggle('ph',!v);const A=[...v];t.textContent=v?(A.length>55?'…'+A.slice(-55).join(''):v):((i&&i.placeholder)||'');const x=box.querySelector('.vtx');if(x)x.scrollLeft=0}
 const el=()=>cur&&D.getElementById(cur);
 function press(k){const i=el();if(!i){close();return}
  if(k.startsWith('c:')){const c=k.slice(2),mx=+i.getAttribute('maxlength')||1e4;if([...i.value].length<mx){i.value+=c;i.dispatchEvent(new Event('input',{bubbles:true}))}if(up&&mode==='en'){up=false;draw()}}
  else if(k==='bs'){const a=[...i.value];a.pop();i.value=a.join('');i.dispatchEvent(new Event('input',{bubbles:true}))}
  else if(k==='sh'){up=!up;draw()}
  else if(k.startsWith('m:')){mode=k.slice(2);up=false;draw()}
  else if(k==='hide')close();
  else if(k==='ent'){const f=B[cur]&&B[cur].enter;if(f)f(i)}
  mark()}
 function mark(){show();D.querySelectorAll('input.vkbf').forEach(x=>{if(x.id!==cur)x.classList.remove('vkbf')});const i=el();if(i)i.classList.add('vkbf')}
 function open(id){cur=id;draw();R.classList.add('vkbon');mark();setTimeout(()=>{D.querySelectorAll('.chlist').forEach(x=>x.scrollTop=x.scrollHeight)},60)}
 function close(){R.classList.remove('vkbon');clearTimeout(repT);D.querySelectorAll('input.vkbf').forEach(x=>x.classList.remove('vkbf'));cur=null}
 /* نجهّز الخانة: لو اللعبة ملفوفة نمنع كيبورد الجوال ونفتح كيبوردنا */
 function prep(i){if(!i)return;const r=rotOn();if(r){i.setAttribute('readonly','');i.setAttribute('inputmode','none')}else{i.removeAttribute('readonly');i.removeAttribute('inputmode')}
  if(!i._vkb){i._vkb=1;const go=e=>{if(!rotOn())return;e.preventDefault();i.blur();open(i.id)};i.addEventListener('pointerdown',go);i.addEventListener('focus',e=>{if(rotOn()){i.blur();open(i.id)}})}
  if(cur===i.id)i.classList.add('vkbf')}
 /* bind(id, enter, label): enter تنادى لما يضغط زر الإرسال */
 function bind(id,enter,lab){B[id]={enter,lab};prep(D.getElementById(id))}
 addEventListener('resize',()=>{setTimeout(()=>{for(const id in B)prep(D.getElementById(id));if(!rotOn())close();else if(cur)draw()},120)});
 /* لو الخانة انشالت (سكّر النافذة) يختفي الكيبورد */
 setInterval(()=>{if(cur){const i=el();if(!i||!i.offsetParent)close()}},400);
 window.VKB={bind,open,close,isOpen:()=>!!cur};
})();
