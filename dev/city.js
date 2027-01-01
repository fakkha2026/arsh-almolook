/* ===== مدينة عرش الملوك ===== */
{
const ART={blds:{d_flowers:{src:'d_flowers.webp?v=2',ar:269/383,k:1.05},d_lamp:{src:'d_lamp.webp?v=2',ar:383/144,k:1.0},d_bench:{src:'d_bench.webp',ar:351/400,k:1.05},d_banner:{src:'d_banner.webp',ar:400/149,k:1.0},d_well:{src:'d_well.webp',ar:400/341,k:1.05},d_cart:{src:'d_cart.webp',ar:343/400,k:1.1},d_tree:{src:'d_tree.webp',ar:400/338,k:1.15},d_fence:{src:'d_fence.webp',ar:335/400,k:1.05},d_barrels:{src:'d_barrels.webp',ar:336/400,k:1.05},d_stall:{src:'d_stall.webp',ar:400/377,k:1.05},d_flags:{src:'d_flags.webp',ar:697/800,k:1.1},th:{src:'b_th.webp',ar:571/640,k:1.02},bar:{src:'b_bar.webp',ar:500/560,k:1.02},farm:{src:'b_farm.webp',ar:399/640,k:1.02},saw:{src:'b_saw.webp',ar:452/640,k:1.02},hos:{src:'b_hos.webp',ar:455/640,k:1.02},tav:{src:'b_tav.webp',ar:586/640,k:1.02},palm:{src:'tr_palm.webp',ar:360/186,k:1.2}}}; /* صور المباني من تصميمك: ART.blds.th='th.webp' مثلاً */
const N=180,N0=66,TW=64,TH=37,M=1700;
const OX=N*TW/2+M,OY=M,WW=N*TW+2*M,WH=N*TH+2*M;
const X=(i,j)=>OX+(i-j)*TW/2,Y=(i,j)=>OY+(i+j)*TH/2;
const $=id=>document.getElementById(id);
const fmtR=n=>{n=Math.floor(n||0);if(n<1e3)return String(n);const U=['K','M','B','T','Qa','Qi','Sx'];let i=-1;while(n>=1000&&i<U.length-1){n/=1000;i++}const v=n<10?Math.floor(n*10)/10:Math.floor(n);return String(v)+U[i]};
const fmt=n=>{n=Math.floor(n);if(n>=1e9){const U=['B','T','Qa','Qi','Sx'];let i=0;n/=1e9;while(n>=1000&&i<U.length-1){n/=1000;i++}return n.toFixed(1)+U[i]}return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n/1e3).toFixed(1)+'K':n.toLocaleString('en')};
const tfmt=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return [h,m,x].map(v=>String(v).padStart(2,'0')).join(':')};

const IC={
 food:'<img class="ic" src="i_food.webp" alt="">',
 wood:'<img class="ic" src="i_wood.webp" alt="">',
 stone:'<img class="ic" src="i_stone.webp" alt="">',
 gold:'<img class="ic" src="i_gold.webp" alt="">',
 gem:'<img class="ic" src="i_gem.webp?v=2" alt="">',
 sword:'<svg viewBox="0 0 24 24"><path d="M4 20L18 6l2-2-2 6L6 22z" fill="#888"/><path d="M3 17l4 4M5 15l4 4" stroke="#666" stroke-width="2"/></svg>',
 info:'<img class="ic" src="i_info.webp" alt="">',
 up:'<img class="ic" src="i_up.webp" alt="">',
 fast:'<img class="ic" src="i_fast.webp" alt="">',
 train:'<img class="ic" src="i_train.webp" alt="">',
 heal:'<svg viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="6" fill="#fff"/><path d="M16 9v14M9 16h14" stroke="#e3263b" stroke-width="5"/></svg>',
 hammer:'<svg viewBox="0 0 40 40"><path d="M8 34l16-16" stroke="#7a4a1c" stroke-width="5" stroke-linecap="round"/><path d="M18 8l8-4 10 10-4 8-6-6-4 2-6-6z" fill="#e8eef4" stroke="#8aa0b4" stroke-width="1.5"/></svg>',
 eco:'<img class="ic" src="tb_eco.webp" alt="">',
 mil:'<img class="ic" src="tb_mil.webp" alt="">',
 dec:'<img class="ic" src="tb_dec.webp" alt="">'
};

/* ٢٩ ديسمبر ٧:٣٩ م (قراره): السور ما يتطور لحاله، صموده ودفاعه يزيدون مع مستوى قاعة المدينة. S.wall القديم باقي بالحساب وما يستخدم */
/* ٨:٠٠ م (قراره): السور زينة فقط، ما يدخل بالقوة ولا له صمود. دفاع المدينة من مستوى القاعة */
const cityDef=l=>[['زيادة دفاع المدينة',l+'٪']];
/* المباني */
const T={
 th:{nm:'قاعة المدينة',ds:'قلب مدينتك. ترقيتها تفتح مباني جديدة وترفع حد مستوى باقي المباني وتقوّي دفاع المدينة.',n:29,cat:null,w:'#efe2c4',h:58,r:56,pw:7,base:{food:1500,wood:1500},
  stats:l=>[['سعة الجيش',2000+1000*(l-1)],['قائمة إرسال الجيوش',1+Math.floor(l/5)],...cityDef(l)]},
 wall:{nm:'سور المدينة',ds:'يحمي مدينتك من الهجمات. كل مستوى يزيد صموده ودفاعه.',pw:5,base:{food:1200,wood:1500},
  stats:l=>cityDef(l)},
 bar:{nm:'الثكنات',ds:'هنا تدرّب المشاة، أساس أي جيش.',n:19,cat:'mil',max:()=>1,unit:'inf',w:'#e7d3a8',h:30,r:30,pw:3,base:{food:600,wood:600},
  stats:l=>[['عدد الدفعة (I إلى V)','١٠٠٠٠ ← ٢٠٠٠'],['سرعة التدريب','+'+2*(l-1)+'%']]},
 arc:{nm:'ميدان الرماة',ds:'تدريب الرماة بدقة.',n:19,cat:'mil',req:2,max:()=>1,unit:'arc',w:'#dcc79c',h:24,r:34,pw:3,base:{food:700,wood:900},
  stats:l=>[['عدد الدفعة (I إلى V)','١٠٠٠٠ ← ٢٠٠٠'],['سرعة التدريب','+'+2*(l-1)+'%']]},
 sta:{nm:'الإسطبل',ds:'تدريب الفرسان الشجعان.',n:19,cat:'mil',req:3,max:()=>1,unit:'cav',w:'#cdb58a',h:26,r:28,pw:3,base:{food:900,wood:900},
  stats:l=>[['عدد الدفعة (I إلى V)','١٠٠٠٠ ← ٢٠٠٠'],['سرعة التدريب','+'+2*(l-1)+'%']]},
 sie:{nm:'ورشة المجانيق',ds:'تصنيع المجانيق اللي تهدم الأسوار.',n:19,cat:'mil',req:4,max:()=>1,unit:'sie',w:'#bfa47a',h:26,r:26,pw:3,base:{food:1000,wood:1400},
  stats:l=>[['عدد الدفعة (I إلى V)','١٠٠٠٠ ← ٢٠٠٠'],['سرعة التدريب','+'+2*(l-1)+'%']]},
 tav:{nm:'الحانة',ds:'فيها قادة يبحثون عن حاكم يخدمونه. افتح الصناديق تحصل على قادة وجوائز.',n:19,cat:'mil',max:()=>1,w:'#d8b98a',h:28,r:26,pw:2,base:{food:300,wood:400},
  stats:l=>[['فرصة قائد نادر','+'+(l-1)+'%']]},
 hos:{nm:'المستشفى',ds:'يعالج الجنود الجرحى بعد المعارك.',n:19,cat:'mil',max:()=>1,w:'#f3ead6',h:30,r:26,pw:3,base:{food:500,wood:700},
  stats:l=>[['سعة الجرحى',4000*l]]},
 farm:{nm:'المزرعة',ds:'توفّر الطعام للمدينة.',n:15.5,cat:'eco',max:t=>Math.min(4,2+Math.floor(t/4)),prod:'food',pw:2,base:{food:200,wood:250},
  rate:l=>800+400*(l-1),stats:l=>[['إنتاج الطعام بالساعة',800+400*(l-1)]]},
 saw:{nm:'المنشرة',ds:'تنتج الخشب من الأشجار.',n:15.25,cat:'eco',max:t=>Math.min(4,2+Math.floor(t/4)),prod:'wood',w:'#cfa36a',h:22,r:22,pw:2,base:{food:250,wood:200},
  rate:l=>800+400*(l-1),stats:l=>[['إنتاج الخشب بالساعة',800+400*(l-1)]]},
 aca:{nm:'الأكاديمية',ds:'هنا تبحث العلوم الاقتصادية والعسكرية: تطوّر مدينتك وتفتح جنود أقوى.',n:18,cat:'eco',req:3,max:()=>1,w:'#e6dcc6',h:32,r:26,pw:3,base:{food:800,wood:800},
  stats:l=>[['سرعة البحث','+'+(l-1)+'%']]},
 sto:{nm:'المستودع',ds:'يحمي جزء من مواردك إذا انهجمت مدينتك.',n:16.5,cat:'eco',req:2,max:()=>1,w:'#d8c08e',h:28,r:24,pw:2,base:{food:500,wood:500},
  stats:l=>[['يحمي من كل مورد',10000*l*l]]},
 trade:{nm:'مركز التجارة',ds:'ترسل منه موارد لأعضاء تحالفك. كل ما طوّرته زادت سعة الإرسال ونقصت الضريبة.',n:15.5,cat:'eco',req:5,max:()=>1,w:'#e2c896',h:28,r:24,pw:3,base:{food:600,wood:600},
  stats:l=>[['سعة الإرسال',supCap(l)],['الضريبة',trTax(l)+'%']]},
 qua:{nm:'المحجر',ds:'يستخرج الحجر من الأرض.',n:15.25,cat:'eco',req:6,max:()=>2,prod:'stone',w:'#b9b2a6',h:18,r:0,pw:2,base:{food:2000,wood:2000},
  rate:l=>600+300*(l-1),stats:l=>[['إنتاج الحجر بالساعة',600+300*(l-1)]]},
 gold:{nm:'منجم الذهب',ds:'يستخرج الذهب لعمل عملات قيّمة.',n:15.25,cat:'eco',req:10,max:()=>2,prod:'gold',w:'#a99a7d',h:20,r:0,pw:2,base:{food:5000,wood:5000},
  rate:l=>300+150*(l-1),stats:l=>[['إنتاج الذهب بالساعة',300+150*(l-1)]]},
 d_flowers:{nm:'حوض ورد',ds:'حوض ورد ملوّن بإطار حجر يحلّي الساحات.',n:2,cat:'dec',max:()=>30,deco:1,base:{wood:200,stone:100}},
 d_lamp:{nm:'فانوس شارع',ds:'فانوس حديد يضوي شوارع مدينتك.',n:1,cat:'dec',max:()=>30,deco:1,base:{stone:150}},
 d_bench:{nm:'كرسي حديقة',ds:'كرسي خشب يرتاح عليه أهل مدينتك.',n:2,cat:'dec',max:()=>30,deco:1,base:{wood:200}},
 d_banner:{nm:'راية المدينة',ds:'راية زرقاء ترفرف فوق مدينتك.',n:1,cat:'dec',max:()=>30,deco:1,base:{wood:150}},
 d_well:{nm:'بئر ماء',ds:'بئر حجر بسقف خشب ودلو.',n:2,cat:'dec',max:()=>30,deco:1,base:{wood:200,stone:200}},
 d_cart:{nm:'عربة قش',ds:'عربة خشب محمّلة قش.',n:2,cat:'dec',max:()=>30,deco:1,base:{wood:250}},
 d_tree:{nm:'شجرة كبيرة',ds:'شجرة خضرا كثيفة تعطي ظل.',n:2,cat:'dec',max:()=>30,deco:1,base:{wood:100}},
 d_fence:{nm:'سياج خشب',ds:'قطعة سياج خشب تحوّط فيها.',n:1,cat:'dec',max:()=>30,deco:1,base:{wood:80}},
 d_barrels:{nm:'براميل وصناديق',ds:'كومة براميل وصناديق خشب.',n:2,cat:'dec',max:()=>30,deco:1,base:{wood:200}},
 d_stall:{nm:'خيمة سوق',ds:'كشك سوق بسقف مخطط وفواكه.',n:2,cat:'dec',max:()=>30,deco:1,base:{wood:250,food:200}},
 d_flags:{nm:'صف أعلام المملكة',ds:'خمس سواري بأعلام زرقاء عليها التاج، تعطي مدخل ملكي.',n:4,cat:'dec',max:()=>30,deco:1,base:{wood:400,stone:200}},
 f_tile:{nm:'ممر حجري مزخرف',ds:'بلاط حجر بنقوش إسلامية. بعد ما تحط القطعة تطلع لك الجاية جنبها، تكمّل فيها الممر.',n:2,cat:'dec',max:()=>400,deco:1,flr:'fl_tile.webp',base:{stone:60}},
 f_sand:{nm:'طريق رملي',ds:'رمل مدكوك بآثار أقدام. بعد ما تحط القطعة تطلع لك الجاية جنبها، تكمّل فيها الطريق.',n:2,cat:'dec',max:()=>400,deco:1,flr:'fl_sand.webp',base:{food:40}},
 fount:{nm:'نافورة',ds:'زينة فخمة بوسط الساحات. ترقّيها ويتغير شكلها.',up:1,n:10,cat:'dec',req:2,max:()=>1,deco:1,base:{food:300,wood:300}},
 statue:{nm:'تمثال المدينة',ds:'تمثال يزيّن مدينتك. ترقّيه ويتغير شكله من حجر لبرونز لذهب.',up:1,n:11,cat:'dec',req:3,max:()=>2,deco:1,base:{wood:800}}
};
const UNITS={
 inf:{nm:'المشاة',ds:'وحدة قتال قريبة، تتحمّل الضرب وتحمي الصفوف.',pw:1,cost:{food:50,wood:50},t:.15},
 arc:{nm:'الرماة',ds:'يضربون من بعيد ويوجعون المشاة.',pw:1,cost:{food:50,wood:60},t:.18},
 cav:{nm:'الفرسان',ds:'سريعين ويخترقون صفوف الرماة.',pw:2,cost:{food:80,wood:60},t:.25},
 sie:{nm:'المجانيق',ds:'تهدم الأسوار والمباني من بعيد.',pw:3,cost:{food:80,wood:120},t:.4}
};

/* ٢٩ ديسمبر (قراره): أماكن ثابتة لكل مبنى بدون سور — ورا الأكاديمية والتجارة والحانة، قدام القلعة والنوافير، يسار الموارد، يمين الجيش. [i,j] لكل خانة */
/* ٢٩ ديسمبر ٥:٣٣ ص (طلبه): أرض فاضية عشب بس لين نرتبها من جديد. الرسم بس مخفي، والمباني ومستوياتها محفوظة بـ S.blds. ترجع بـ CLR=0 */
const CLR=0;
/* ٢٩ ديسمبر ٥:٤٤ ص: أماكن المباني على أرض تصميمه (ct_ard): كل مبنى على أرضيته الحجر. الأرقام من tools/ard_almadina */
const SLT={th:[[57.75,56]],aca:[[136.75,82]],trade:[[137.5,100.25]],tav:[[116.25,26.5]],statue:[[92.25,91],[93.75,53]],fount:[[55,92.75]],farm:[[3.75,85.5],[4,103.75],[4.5,122.5],[5,141.5]],saw:[[82,124.25],[80.75,142],[40.5,122.5],[25,122.5]],qua:[[100.75,122.25],[100,141.5]],gold:[[40.75,140],[25.25,140.25]],sto:[[56.75,134.25]],bar:[[89.75,3.25]],arc:[[136.75,49.5]],sta:[[112.75,4]],sie:[[137.5,26.5]],hos:[[135.75,5.5]]};
/* الخانات الفاضية لنوع k، والمستوى اللي تنفتح فيه الخانة رقم x */
const sltFree=k=>SLT[k].filter(([i,j])=>!S.blds.some(b=>b.t===k&&b.i===i&&b.j===j));
const sltReq=(k,x)=>{const d=T[k];for(let l=1;l<=30;l++)if((d.req||1)<=l&&(!d.max||d.max(l)>x))return l;return 30};
/* يرتّب مباني اللاعب على أماكنها (المستويات والتطوير ما تتغير)، والزينة اللي تتعارض تتنقل، والبلاط اللي تحت المباني ينشال وترجع موارده */
function fixSlots(){for(const k in SLT){const L=S.blds.filter(b=>b.t===k),ok=b=>SLT[k].some(([i,j])=>b.i===i&&b.j===j),seen=new Set(),mv=[];
  for(const b of L){const q=b.i+','+b.j;if(ok(b)&&!seen.has(q))seen.add(q);else mv.push(b)}
  const F=SLT[k].filter(([i,j])=>!seen.has(i+','+j));for(const b of mv){const f=F.shift();if(f){b.i=f[0];b.j=f[1]}}}
 S.blds=S.blds.filter(b=>{const d=T[b.t];if(!d.flr||!onSlot(b))return true;for(const q in d.base)S.res[q]=(S.res[q]||0)+d.base[q];return false})}
function onSlot(b){const n=T[b.t].n;for(const k in SLT){const m=T[k].n;for(const [i,j] of SLT[k])if(b.i<i+m&&i<b.i+n&&b.j<j+m&&j<b.j+n)return true}return false}

let S,civ,root,vp,world,cam={x:0,y:0,s:1},sel=null,place=null,dirty=false,loop=null;

const KEY='sahra_city';
function save(){try{try{if(S&&S.st&&S.st._gl!=null){const g=Math.round(S.gems||0);if(g>S.st._gl)S.st.gg=(S.st.gg|0)+(g-S.st._gl);S.st._gl=g}}catch(e){}S.last=Date.now();try{if(window.WMap&&WMap.dp)S.dfp=WMap.dp()}catch(e){}localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function fresh(){
 let id=1;const b=(t,i,j,lv=1)=>({id:id++,t,i,j,lv});
 return {v:2,shield:Date.now()+3*864e5,shieldInit:1,thBig:6,grid:66,civ:civ.id,res:{food:50000,wood:50000,stone:0,gold:0},gems:300,troops:{inf:0,arc:0,cav:0,sie:0},nid:20,
  wall:1,blds:[b('th',25,25),b('bar',32,36),b('farm',25,38),b('saw',37,31),b('hos',27,33)],jobs:[],last:Date.now()};
}
const th=()=>S.blds.find(b=>b.t==='th').lv;
const lvOf=b=>b==='wall'?S.wall:b.lv;
/* أقصى تكلفة (آخر تطوير ٢٩←٣٠) لكل مبنى بالمليون، وأقصى وقت بالأيام — والمستويات اللي قبلها تتدرج لها */
const UPTOP={th:[50,5],wall:[40,4],aca:[35,4],bar:[25,3],arc:[25,3],sta:[25,3],sie:[25,3],hos:[20,2.5],trade:[20,2.5],sto:[15,2],tav:[12,2],farm:[10,1.5],saw:[10,1.5],qua:[10,1.5],gold:[10,1.5]};
const upTop=t=>UPTOP[t]||[10,1.5],UPX=28;
const costUp=(t,l)=>{const o={},x=Math.min(l-1,UPX),B=T[t].base,mb=Math.max(...Object.values(B)),a=(Math.log(upTop(t)[0]*1e6/mb)+.003647*UPX*UPX)/UPX,k=Math.exp(a*x-.003647*x*x);for(const r in B)o[r]=Math.round(B[r]*k/10)*10;return o};
const timeUp=(t,l)=>{const x=Math.min(l-1,UPX),t0=t==='th'?3:2,c=(Math.log(upTop(t)[1]*86400/t0)+.011*UPX*UPX)/UPX;return Math.round(t0*Math.exp(c*x-.011*x*x))};
/* ٣١ ديسمبر (قراره: نفس رايز): سعر الوقت بالجواهر [دقايق، جواهر]، وبين النقطتين يتدرج. نفسه بـ«فوري» وبتسريعات المتجر */
const GTM=[[0,0],[1,3],[15,40],[60,120],[180,300],[480,600],[900,1000],[1440,1500],[4320,4400],[10080,10000],[43200,40000]];
const gemsFor=s=>{const m=Math.max(0,s/60);let i=1;while(i<GTM.length-1&&m>GTM[i][0])i++;const [a,x]=GTM[i-1],[b,y]=GTM[i];return Math.max(1,Math.ceil(x+(y-x)*(m-a)/(b-a)-1e-6))};
const can=c=>Object.entries(c).every(([r,v])=>S.res[r]>=v);
const pay=c=>{if(devOn())return;for(const r in c)S.res[r]-=c[r]};
/* مستويات الجنود I-V: كل مستوى يفتح بمستوى مبنى التدريب، أقوى وأغلى */
/* ٢٠ ديسمبر: عدد الدفعة حسب مستوى القوات (بطلبه): I ١٠ آلاف، II ٨٠٠٠، III ٦٠٠٠، IV ٤٠٠٠، V ٢٠٠٠ — وتزيد مع أبحاث سعة التدريب والتعزيز *//* ٢ يناير (قراره: نفس رايز بساعات أقل شوي): وقت تدريب ٢٠٠٠ جندي بمبنى مستوى ٣٠ بدون أبحاث، بالدقايق: ساعتين ونص، ٥، ١٠، ١٣، ٢٠ ساعة — ينقسم على الجندي الواحد، لكل الأنواع */const TRT=[150,300,600,780,1200].map(m=>m*60/(2000*.42));const TCAP=[10000,8000,6000,4000,2000];const TIER=[{r:'I',lv:1,f:1},{r:'II',lv:5,f:1.5},{r:'III',lv:10,f:2.2},{r:'IV',lv:17,f:3.2},{r:'V',lv:25,f:4.5}];
function syncTiers(){S.tiers=S.tiers||{};for(const u in S.troops){const a=S.tiers[u]=S.tiers[u]||[0,0,0,0,0],tot=S.troops[u]|0,sum=a.reduce((x,y)=>x+y,0);if(sum===tot)continue;
 if(!tot)continue;if(!sum){a.fill(0);a[0]=tot;continue}const k=tot/sum;let acc=0;for(let i=0;i<5;i++){a[i]=Math.floor(a[i]*k);acc+=a[i]}let r=tot-acc;for(let i=4;i>=0&&r>0;i--)if(a[i]||i===0){a[i]+=r;r=0}}}
function tierF(u){syncTiers();const a=(S.tiers||{})[u];if(!a)return 1;const s=a.reduce((x,y)=>x+y,0);return s?a.reduce((x,c,i)=>x+c*TIER[i].f,0)/s:1}
const power=()=>{let p=(typeof alyPow==='function'?alyPow():0);for(const b of S.blds)p+=(T[b.t].pw||0)*b.lv;for(const u in S.troops)p+=S.troops[u]*UNITS[u].pw*tierF(u);return Math.round(p+tmPow())};
const jobOf=key=>S.jobs.find(j=>j.key===key);
const builders=()=>S.jobs.filter(j=>j.kind==='build').length;

/* ===== الرسم ===== */
function prism(cx,cy,a,b,h,wall,roof,r){
 const L=`${cx-a},${cy} ${cx},${cy+b} ${cx},${cy+b-h} ${cx-a},${cy-h}`,R=`${cx},${cy+b} ${cx+a},${cy} ${cx+a},${cy-h} ${cx},${cy+b-h}`;
 let s=`<polygon points="${L}" fill="${wall}" style="filter:brightness(.78)"/><polygon points="${R}" fill="${wall}"/>`;
 if(r){const ap=`${cx},${cy-h-r}`;s+=`<polygon points="${cx-a},${cy-h} ${cx},${cy-b-h} ${ap}" fill="${roof}" style="filter:brightness(.7)"/><polygon points="${cx},${cy-b-h} ${cx+a},${cy-h} ${ap}" fill="${roof}" style="filter:brightness(.85)"/><polygon points="${cx-a},${cy-h} ${cx},${cy+b-h} ${ap}" fill="${roof}" style="filter:brightness(.8)"/><polygon points="${cx},${cy+b-h} ${cx+a},${cy-h} ${ap}" fill="${roof}"/>`}
 else s+=`<polygon points="${cx-a},${cy-h} ${cx},${cy-b-h} ${cx+a},${cy-h} ${cx},${cy+b-h}" fill="${wall}" style="filter:brightness(1.08)"/>`;
 return s;
}
function door(cx,cy,b,h){return `<path d="M${cx+6} ${cy+b-4}v-${Math.min(h*.55,22)}l10 -5v${Math.min(h*.55,22)}z" fill="#5b3a1e" opacity=".85"/>`}
const STG={trade:[653,478,599],aca:[652,708,793],bar:[562,602,699],farm:[569,601,613],saw:[528,586,645],hos:[529,562,619],tav:[537,663,667],gold:[567,588,621],qua:[527,594,681],sto:[586,614,612],sie:[558,611,651],sta:[565,609,637],arc:[586,624,680],fount:[517,516,679],st_vk:[580,756,731],st_mn:[609,681,687],st_es:[717,801,733],st_ar:[768,860,791],st_fr:[672,827,728]};
let palmV=0;
/* نوافير القاعة الفرنسية: ماء يتحرك فوق صورة القاعة */
const FTN={'b_th_fr3.webp':[[50.9,58.5,1],[32.8,64.5,.55],[68.5,63.2,.55],[49.1,76.5,.55]]};
/* أعلى مستوى لقاعة المدينة (وباقي المباني تتبعها) */
const MAXLV=30;

/* ===== أعلام ترفرف: أعلام تصاميمه مقصوصة (fl_*.webp) فوق نسخة من الصورة بدون أعلام (*_nf.webp) ===== */
const FLG={"gt_trade3.webp": {"nf": "gt_trade3_nf.webp", "f": [], "a": "", "aw": 0, "ah": 0}, "mk_fr4b.webp": {"nf": "fr4b_nf.webp", "f": [[[0, 0, 22, 49], 0.4311, 0.6846, 0.0244, 0.0599, "t"], [[24, 0, 22, 49], 0.5456, 0.6846, 0.0244, 0.0599, "t"], [[48, 0, 18, 49], 0.3333, 0.7457, 0.02, 0.0599, "t"], [[68, 0, 18, 48], 0.6478, 0.7469, 0.02, 0.0587, "t"]], "a": "fl_fr4b.webp", "aw": 88, "ah": 49}, "th_u3.webp": {"nf": "thu3_nf.webp", "f": [[[0, 0, 108, 59], 0.5389, 0.3484, 0.12, 0.0764, "l"], [[110, 0, 51, 73], 0.6267, 0.3316, 0.0567, 0.0946, "t"], [[163, 0, 35, 82], 0.3511, 0.614, 0.0389, 0.1062, "t"], [[200, 0, 82, 64], 0.3844, 0.6541, 0.0911, 0.0829, "l"], [[284, 0, 37, 104], 0.5122, 0.6166, 0.0411, 0.1347, "t"], [[323, 0, 36, 114], 0.6967, 0.4948, 0.04, 0.1477, "t"], [[361, 0, 79, 64], 0.7311, 0.4961, 0.0878, 0.0829, "l"]], "a": "fl_thu3.webp", "aw": 442, "ah": 114}, "al_fort.webp?v=2": {"nf": "alfort_nf.webp?v=2", "a": "fl_alfort.webp?v=2", "aw": 315, "ah": 65, "f": [[[0, 0, 121, 65], 0.4994, 0.0303, 0.1343, 0.0702, "l"], [[123, 0, 62, 29], 0.0837, 0.3399, 0.0692, 0.0309, "l"], [[187, 0, 61, 28], 0.9227, 0.332, 0.068, 0.0303, "l"], [[250, 0, 63, 31], 0.4744, 0.5522, 0.0703, 0.0331, "l"]]}, "mk_ar1.webp": {"nf": "mk_ar1.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[107, 286, 162, 95], 0.5629, 0.0038, 0.2314, 0.0895, "l"]]}, "mk_ar2.webp": {"nf": "mk_ar2.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[755, 386, 96, 54], 0.1986, 0.1933, 0.1371, 0.0583, "l"], [[510, 386, 88, 58], 0.4786, 0.5799, 0.1257, 0.0626, "l"]]}, "mk_ar3.webp": {"nf": "mk_ar3.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[750, 0, 33, 103], 0.2314, 0.3786, 0.0471, 0.1331, "t"], [[785, 0, 33, 102], 0.7714, 0.2726, 0.0471, 0.1318, "t"], [[168, 0, 48, 178], 0.8, 0.4793, 0.0686, 0.23, "t"], [[218, 0, 44, 158], 0.53, 0.6473, 0.0629, 0.2041, "t"]]}, "mk_ar4b.webp": {"nf": "mk_ar4b.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[0, 386, 19, 73], 0.2733, 0.1825, 0.0211, 0.0938, "t"], [[21, 386, 19, 72], 0.1933, 0.2751, 0.0211, 0.0925, "t"], [[402, 461, 13, 45], 0.71, 0.2134, 0.0144, 0.0578, "t"], [[567, 461, 14, 25], 0.79, 0.2841, 0.0156, 0.0321, "t"], [[670, 286, 21, 84], 0.1267, 0.4769, 0.0233, 0.108, "t"], [[620, 286, 21, 86], 0.2622, 0.5514, 0.0233, 0.1105, "t"], [[759, 286, 15, 80], 0.7189, 0.5591, 0.0167, 0.1028, "t"], [[860, 286, 16, 76], 0.8522, 0.4871, 0.0178, 0.0977, "t"]]}, "mk_es1.webp": {"nf": "mk_es1.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[820, 0, 133, 102], 0.4843, 0.0265, 0.19, 0.0931, "l"]]}, "mk_es2.webp": {"nf": "mk_es2.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[895, 386, 65, 51], 0.2229, 0.1432, 0.0929, 0.0584, "l"], [[182, 461, 63, 50], 0.6329, 0.0172, 0.09, 0.0573, "l"], [[417, 461, 59, 44], 0.9157, 0.4135, 0.0843, 0.0504, "l"], [[247, 461, 64, 50], 0.4871, 0.6151, 0.0914, 0.0573, "l"]]}, "mk_es3.webp": {"nf": "mk_es3.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[271, 286, 117, 94], 0.43, 0.0173, 0.1671, 0.1087, "l"]]}, "mk_es4b.webp": {"nf": "mk_es4b.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[414, 386, 8, 63], 0.2767, 0.2156, 0.0089, 0.0794, "t"], [[95, 386, 12, 68], 0.1989, 0.3052, 0.0133, 0.0858, "t"], [[109, 386, 19, 68], 0.7044, 0.2131, 0.0211, 0.0858, "t"], [[878, 286, 19, 76], 0.7822, 0.2951, 0.0211, 0.0958, "t"], [[966, 286, 10, 75], 0.1311, 0.4943, 0.0111, 0.0946, "t"], [[449, 286, 11, 89], 0.2678, 0.5687, 0.0122, 0.1122, "t"], [[32, 286, 25, 97], 0.7122, 0.5586, 0.0278, 0.1223, "t"], [[390, 286, 28, 90], 0.8456, 0.4855, 0.0311, 0.1135, "t"]]}, "mk_fr1.webp": {"nf": "mk_fr1.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[380, 0, 56, 143], 0.5386, 0.7454, 0.08, 0.1138, "t"]]}, "mk_fr2.webp": {"nf": "mk_fr2.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[233, 386, 124, 65], 0.3871, 0.0177, 0.1771, 0.0721, "l"], [[649, 386, 104, 55], 0.1086, 0.2106, 0.1486, 0.061, "l"], [[0, 461, 93, 51], 0.68, 0.2118, 0.1329, 0.0565, "l"], [[313, 461, 87, 47], 0.8671, 0.3803, 0.1243, 0.0521, "l"], [[478, 461, 87, 42], 0.4429, 0.5177, 0.1243, 0.0466, "l"], [[95, 461, 21, 51], 0.4957, 0.3126, 0.03, 0.0565, "t"], [[874, 386, 19, 53], 0.3329, 0.4601, 0.0271, 0.0588, "t"], [[853, 386, 19, 54], 0.5886, 0.7993, 0.0271, 0.0599, "t"], [[118, 461, 18, 51], 0.7443, 0.7328, 0.0257, 0.0565, "t"]]}, "mk_fr3.webp": {"nf": "mk_fr3.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[686, 0, 31, 113], 0.1757, 0.684, 0.0443, 0.1223, "t"], [[438, 0, 40, 125], 0.3057, 0.7532, 0.0571, 0.1353, "t"], [[480, 0, 40, 124], 0.6729, 0.7576, 0.0571, 0.1342, "t"], [[719, 0, 29, 108], 0.8086, 0.684, 0.0414, 0.1169, "t"], [[424, 386, 19, 60], 0.5871, 0.4221, 0.0271, 0.0649, "t"]]}, "mk_mn1.webp": {"nf": "mk_mn1.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[264, 0, 114, 144], 0.5271, 0.0701, 0.1629, 0.171, "l"]]}, "mk_mn2.webp": {"nf": "mk_mn2.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[536, 286, 82, 87], 0.4729, 0.0155, 0.1171, 0.1229, "l"], [[445, 386, 63, 60], 0.1514, 0.1766, 0.09, 0.0847, "l"], [[162, 386, 69, 66], 0.8557, 0.1229, 0.0986, 0.0932, "l"], [[600, 386, 47, 56], 0.4871, 0.4336, 0.0671, 0.0791, "l"], [[138, 461, 42, 51], 0.6729, 0.3559, 0.06, 0.072, "l"]]}, "mk_mn3.webp": {"nf": "mk_mn3.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[522, 0, 162, 116], 0.4943, 0.0448, 0.2314, 0.1404, "l"]]}, "mk_mn4b.webp": {"nf": "mk_mn4b.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[693, 286, 37, 83], 0.2544, 0.0511, 0.0411, 0.1116, "t"], [[490, 286, 44, 88], 0.6956, 0.0511, 0.0489, 0.1183, "t"], [[59, 286, 46, 97], 0.1067, 0.2594, 0.0511, 0.1304, "t"], [[955, 0, 45, 99], 0.8422, 0.2594, 0.05, 0.1331, "t"], [[899, 286, 32, 76], 0.3867, 0.3065, 0.0356, 0.1022, "t"], [[933, 286, 31, 76], 0.5733, 0.3065, 0.0344, 0.1022, "t"], [[978, 286, 21, 74], 0.1256, 0.4677, 0.0233, 0.0995, "t"], [[359, 386, 19, 64], 0.2644, 0.5551, 0.0211, 0.086, "t"], [[74, 386, 19, 69], 0.7144, 0.5484, 0.0211, 0.0927, "t"], [[1001, 286, 22, 74], 0.8478, 0.4677, 0.0244, 0.0995, "t"]]}, "mk_vk2.webp": {"nf": "mk_vk2.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[380, 386, 32, 64], 0.8571, 0.3712, 0.0457, 0.0921, "t"], [[130, 386, 30, 68], 0.8714, 0.5209, 0.0429, 0.0978, "t"], [[42, 386, 30, 72], 0.0229, 0.5295, 0.0429, 0.1036, "t"]]}, "mk_vk3.webp": {"nf": "mk_vk3.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[776, 286, 30, 79], 0.0314, 0.5568, 0.0429, 0.0944, "t"], [[0, 286, 30, 98], 0.9314, 0.5615, 0.0429, 0.1171, "t"], [[808, 286, 26, 78], 0.4357, 0.779, 0.0371, 0.0932, "t"], [[420, 286, 27, 90], 0.5229, 0.7646, 0.0386, 0.1075, "t"]]}, "mk_vk4b.webp": {"nf": "mk_vk4b.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[732, 286, 25, 82], 0.0978, 0.5066, 0.0278, 0.0903, "t"], [[462, 286, 26, 89], 0.8944, 0.5099, 0.0289, 0.098, "t"], [[836, 286, 22, 77], 0.3856, 0.5452, 0.0244, 0.0848, "t"], [[643, 286, 25, 85], 0.6089, 0.5452, 0.0278, 0.0936, "t"]]}, "al_flagb.webp": {"nf": "al_flagb.webp", "a": "fl_mk.webp", "aw": 1024, "ah": 512, "f": [[[0, 0, 166, 284], 0.1224, 0.075, 0.8469, 0.4437, "t"]]}};
const flIm={};const flI=f=>flIm[f]||(flIm[f]=Object.assign(new Image(),{src:f}));
/* للخريطة (كانفس): موجة قماش — المعلّق من فوق يتمايل، والمربوط من جنب يرفرف */
function flagCanvas(c,src,x,y,w,h,t){const D=FLG[src];if(!D)return false;const b=flI(D.nf),im=flI(D.a);if(!b.complete||!b.naturalWidth)return false;c.drawImage(b,x,y,w,h);if(!im.complete||!im.naturalWidth)return true;
 D.f.forEach(([[sx,sy,iw,ih],fx,fy,fw,fh,an],i)=>{const X0=x+fx*w,Y0=y+fy*h,W=fw*w,H=fh*h,ph=i*1.9,N=14;
  if(an==='t'){const A=W*.14;for(let r=0;r<N;r++){const q=r/N,dx=A*Math.sin(t*3.2+ph-q*3)*q;c.drawImage(im,sx,sy+q*ih,iw,ih/N+.5,X0+dx,Y0+q*H,W,H/N+.5)}}
  else{const A=H*.16;for(let k=0;k<N;k++){const q=k/N,dy=A*Math.sin(t*4.5+ph-q*4)*q;c.drawImage(im,sx+q*iw,sy,iw/N+.5,ih,X0+q*W,Y0+dy,W/N+.5,H)}}});return true}
window.flagCanvas=flagCanvas;
/* أعلام مظاهر القلاع: ترسم فوق المظهر (الشاشة والخريطة) من skinFx */
const FLS={"sk_lion.webp": {"nf": "sk_lion.webp", "a": "fl_skl.webp", "aw": 198, "ah": 55, "f": [[[0, 0, 12, 52], 0.6033, 0.2923, 0.0133, 0.0753, "t"], [[14, 0, 12, 55], 0.2567, 0.4689, 0.0133, 0.0796, "t"], [[28, 0, 12, 52], 0.7311, 0.4732, 0.0133, 0.0753, "t"], [[42, 0, 14, 53], 0.0956, 0.5485, 0.0156, 0.0767, "t"], [[58, 0, 11, 48], 0.8922, 0.5528, 0.0122, 0.0695, "t"], [[71, 0, 14, 53], 0.38, 0.5745, 0.0156, 0.0767, "t"], [[87, 0, 13, 51], 0.6056, 0.5774, 0.0144, 0.0738, "t"], [[102, 0, 17, 52], 0.4211, 0.602, 0.0189, 0.0753, "t"], [[121, 0, 16, 53], 0.5622, 0.6006, 0.0178, 0.0767, "t"], [[139, 0, 13, 49], 0.2533, 0.6845, 0.0144, 0.0709, "t"], [[154, 0, 11, 45], 0.7344, 0.6889, 0.0122, 0.0651, "t"], [[167, 0, 14, 43], 0.3111, 0.7757, 0.0156, 0.0622, "t"], [[183, 0, 13, 42], 0.6744, 0.7771, 0.0144, 0.0608, "t"]]},"sk_conq.webp": {"nf": "sk_conq.webp", "a": "fl_skq.webp", "aw": 237, "ah": 65, "f": [[[0, 0, 15, 62], 0.5585, 0.3422, 0.0187, 0.0689, "t"], [[17, 0, 15, 61], 0.6368, 0.4244, 0.0187, 0.0678, "t"], [[34, 0, 15, 61], 0.5373, 0.4744, 0.0187, 0.0678, "t"], [[51, 0, 14, 53], 0.7525, 0.5378, 0.0174, 0.0589, "t"], [[67, 0, 14, 61], 0.6928, 0.5444, 0.0174, 0.0678, "t"], [[83, 0, 14, 53], 0.7139, 0.5567, 0.0174, 0.0589, "t"], [[99, 0, 15, 62], 0.5597, 0.6056, 0.0187, 0.0689, "t"], [[116, 0, 15, 48], 0.5211, 0.6489, 0.0187, 0.0533, "t"], [[133, 0, 20, 65], 0.1779, 0.6633, 0.0249, 0.0722, "t"], [[155, 0, 14, 57], 0.8047, 0.6667, 0.0174, 0.0633, "t"], [[171, 0, 17, 61], 0.296, 0.7344, 0.0211, 0.0678, "t"], [[190, 0, 14, 55], 0.5373, 0.7967, 0.0174, 0.0611, "t"], [[206, 0, 13, 47], 0.4838, 0.6678, 0.0162, 0.0522, "t"], [[221, 0, 14, 56], 0.8396, 0.6489, 0.0174, 0.0622, "t"]]},"sk_storm.webp": {"nf": "sk_storm.webp", "a": "fl_sks.webp", "aw": 358, "ah": 69, "f": [[[0, 0, 18, 59], 0.5033, 0.2778, 0.02, 0.0656, "t"], [[20, 0, 21, 47], 0.6759, 0.4367, 0.0234, 0.0522, "t"], [[43, 0, 23, 69], 0.1269, 0.51, 0.0256, 0.0767, "t"], [[68, 0, 20, 60], 0.8519, 0.5122, 0.0223, 0.0667, "t"], [[90, 0, 19, 45], 0.5145, 0.5356, 0.0212, 0.05, "t"], [[111, 0, 22, 54], 0.7673, 0.5767, 0.0245, 0.06, "t"], [[135, 0, 17, 34], 0.6592, 0.6256, 0.0189, 0.0378, "t"], [[154, 0, 25, 57], 0.5601, 0.7, 0.0278, 0.0633, "t"], [[181, 0, 24, 63], 0.2071, 0.5689, 0.0267, 0.07, "t"], [[207, 0, 24, 49], 0.2951, 0.4311, 0.0267, 0.0544, "t"], [[233, 0, 26, 64], 0.4065, 0.6922, 0.029, 0.0711, "t"], [[261, 0, 25, 61], 0.451, 0.7078, 0.0278, 0.0678, "t"], [[288, 0, 22, 59], 0.5167, 0.7133, 0.0245, 0.0656, "t"], [[312, 0, 21, 45], 0.4699, 0.5333, 0.0234, 0.05, "t"], [[335, 0, 21, 64], 0.6927, 0.5833, 0.0234, 0.0711, "t"]]}, "sk_falcon.webp": {"nf": "sk_falcon.webp", "a": "fl_skf.webp", "aw": 468, "ah": 125, "f": [[[0, 0, 40, 49], 0.6177, 0.2867, 0.0466, 0.0544, "l"], [[42, 0, 35, 30], 0.2191, 0.3278, 0.0408, 0.0333, "l"], [[79, 0, 37, 28], 0.7809, 0.3278, 0.0431, 0.0311, "l"], [[118, 0, 20, 30], 0.69, 0.3667, 0.0233, 0.0333, "t"], [[140, 0, 39, 95], 0.2506, 0.4344, 0.0455, 0.1056, "t"], [[181, 0, 14, 56], 0.4604, 0.4489, 0.0163, 0.0622, "t"], [[197, 0, 14, 62], 0.5035, 0.4489, 0.0163, 0.0689, "t"], [[213, 0, 9, 51], 0.5653, 0.5211, 0.0105, 0.0567, "t"], [[224, 0, 36, 113], 0.5326, 0.5867, 0.042, 0.1256, "t"], [[262, 0, 41, 109], 0.4161, 0.5878, 0.0478, 0.1211, "t"], [[305, 0, 9, 30], 0.7564, 0.6667, 0.0105, 0.0333, "t"], [[316, 0, 52, 119], 0.1282, 0.4267, 0.0606, 0.1322, "t"], [[370, 0, 56, 125], 0.8124, 0.4233, 0.0653, 0.1389, "t"], [[428, 0, 38, 35], 0.3159, 0.3778, 0.0443, 0.0389, "l"]]}};
function skinFlags(c,id,x,y,w,h,t){const D=FLS['sk_'+id+'.webp'];if(!D)return;const im=flI(D.a);if(!im.complete||!im.naturalWidth)return;
 D.f.forEach(([[sx,sy,iw,ih],fx,fy,fw,fh,an],i)=>{const X0=x+fx*w,Y0=y+fy*h,W=fw*w,H=fh*h,ph=i*1.9,N=14;
  if(an==='t'){const A=W*.14;for(let r=0;r<N;r++){const q=r/N,dx=A*Math.sin(t*3.2+ph-q*3)*q;c.drawImage(im,sx,sy+q*ih,iw,ih/N+.5,X0+dx,Y0+q*H,W,H/N+.5)}}
  else{const A=H*.16;for(let k=0;k<N;k++){const q=k/N,dy=A*Math.sin(t*4.5+ph-q*4)*q;c.drawImage(im,sx+q*iw,sy,iw/N+.5,ih,X0+q*W,Y0+dy,W/N+.5,H)}}})}
/* للمدينة (صور): نفس الشي بحركة CSS */
/* للمدينة: صور حركة جاهزة (٨ صور لكل علم) تتبدّل بالتوقيت — بدون حركة CSS عشان ما يثقل الجوال */
const FWW={"a": "fw_wr3.webp", "aw": 1208, "ah": 1103, "f": [["b", 0, 132, 84, 0.34575, -0.00679, 0.07233, 0.05188], ["b", 84, 131, 84, 0.62575, -0.00679, 0.07178, 0.05188], ["b", 168, 133, 86, 0.92822, 0.20445, 0.07288, 0.05312], ["b", 254, 133, 86, 0.04274, 0.20506, 0.07288, 0.05312], ["b", 340, 135, 87, 0.9326, 0.47128, 0.07397, 0.05374], ["b", 427, 139, 102, 0.03945, 0.46881, 0.07616, 0.063], ["f", 529, 123, 96, 0.79562, 0.43113, 0.0674, 0.0593], ["f", 625, 151, 93, 0.63781, 0.55466, 0.08274, 0.05744], ["f", 718, 141, 87, 0.31123, 0.71155, 0.07726, 0.05374], ["f", 805, 46, 147, 0.81315, 0.68931, 0.02521, 0.0908], ["f", 952, 47, 151, 0.65699, 0.81038, 0.02575, 0.09327]]};
const FWD={'gt_trade3.webp':{"a": "fw_trade3.webp?v=1", "aw": 696, "ah": 319, "f": [[0, 72, 66, 0.1225, 0.217, 0.09, 0.1102], [66, 58, 89, 0.4575, 0.2304, 0.0725, 0.1486], [155, 45, 31, 0.6662, 0.1102, 0.0562, 0.0518], [186, 87, 68, 0.7412, 0.0684, 0.1088, 0.1135], [254, 73, 65, 0.88, 0.1786, 0.0912, 0.1085]]},'th_u3.webp':{"a": "fw_thu3.webp", "aw": 1040, "ah": 690, "f": [[0, 130, 81, 0.5267, 0.3342, 0.1444, 0.1049], [81, 69, 91, 0.6167, 0.3199, 0.0767, 0.1179], [172, 49, 96, 0.3433, 0.6049, 0.0544, 0.1244], [268, 106, 88, 0.3711, 0.6386, 0.1178, 0.114], [356, 51, 118, 0.5044, 0.6075, 0.0567, 0.1528], [474, 50, 128, 0.6889, 0.4857, 0.0556, 0.1658], [602, 103, 88, 0.7178, 0.4806, 0.1144, 0.114]]}};
function flagHtml(src,iw,left,ih){const D=FLG[src],F=FWD[src];if(!D||!F)return null;return `<div class="flw" style="width:${iw}px;height:${ih}px;left:${left}px"><img src="${D.nf}" alt="">${F.f.map(([oy,cw,ch,fx,fy,fw,fh],i)=>{const k=fw*iw/cw;return `<div class="fg" data-cw="${cw*k}" data-i="${i}" style="left:${fx*100}%;top:${fy*100}%;width:${cw*k}px;height:${ch*k}px;background:url(${F.a}) 0px ${-oy*k}px/${F.aw*k}px ${F.ah*k}px no-repeat"></div>`}).join('')}</div>`}
setInterval(()=>{if(document.hidden||(typeof cityVis==='function'&&root&&!cityVis()))return;const el=document.querySelectorAll('.flw .fg');if(!el.length)return;const f=Math.floor(performance.now()/130);el.forEach(e=>{const n=(f+(+e.dataset.i)*3)%8,y=e.style.backgroundPositionY;e.style.backgroundPosition=`${-n*e.dataset.cw}px ${y}`})},130);
const THC={1:[1.08,1013/1200],2:[1.08,1026/1200],3:[1.08,1026/1200]};
function art(t,lv,civRoof,bb){
 const d=T[t],n=d.n||2,W=n*TW,F=n*TH,top=140,H=top+F,cx=W/2,cy=top+F/2,a=W/2,b=F/2;
 if(d.flr){const H2=4+F,cy2=4+F/2,C=4,k=C/512,m=v=>((v%C)+C)%C,bi=bb?m(bb.i):0,bj=bb?m(bb.j):0,ox=W/2-(bi-bj)*TW/2,oy=4-(bi+bj)*TH/2,id='fp'+(bb?bb.id:'x')+t;
  return {W,H:H2,svg:`<svg width="${W}" height="${H2}" viewBox="0 0 ${W} ${H2}" style="position:absolute;left:0;top:0;overflow:visible"><defs><pattern id="${id}" patternUnits="userSpaceOnUse" width="512" height="512" patternTransform="matrix(${TW/2*k} ${TH/2*k} ${-TW/2*k} ${TH/2*k} ${ox} ${oy})"><image href="${d.flr}" width="512" height="512"/></pattern></defs><polygon points="${-.5},${cy2} ${W/2},${cy2-F/2-.5} ${W+.5},${cy2} ${W/2},${cy2+F/2+.5}" fill="url(#${id})"/></svg>`}}
 if(t==='road'){const H2=4+F,cy2=4+F/2;return {W,H:H2,svg:`<svg width="${W}" height="${H2}" viewBox="0 0 ${W} ${H2}" style="position:absolute;left:0;top:0;overflow:visible"><defs><pattern id="rdp" patternUnits="userSpaceOnUse" width="170" height="170"><image href="road2.webp" width="170" height="170"/></pattern></defs><polygon points="${-1},${cy2} ${W/2},${cy2-F/2-1} ${W+1},${cy2} ${W/2},${cy2+F/2+1}" fill="url(#rdp)"/></svg>`}}
 if(t==='th'&&false&&skinOn()){const sk=skinOn(),iw=W*1.05,ih=iw*sk.ar;return {W,H:Math.max(ih,F),img:1,src:sk.src,iw,ih,svg:`<img src="${sk.src}" alt="" style="width:${iw}px;left:${(W-iw)/2}px">`}}
 /* ٢٩ ديسمبر ١١:١٨ م: القلعة نفسها بأسقف بنفسجية (tools/qasr) بالمراحل الثلاث */
 if(t==='th'&&THC[lv>=20?3:lv>=10?2:1]){const st=lv>=20?3:lv>=10?2:1,src=NSRC(`th_p${st}.webp`),iw=W*THC[st][0],ih=iw*THC[st][1];return {W,H:Math.max(ih,F),img:1,src,iw,ih,svg:`<img src="${src}" alt="" style="width:${iw}px;left:${(W-iw)/2}px">`}}
 if(t==='th'){const st=lv>=20?3:lv>=10?2:1,ar=[245/265,769/900,772/900][st-1],src=st===1&&!CNT()?'th_u1c.webp':NSRC(`th_u${st}.webp`),iw=W*1.08,ih=iw*ar;return {W,H:Math.max(ih,F),img:1,src,iw,ih,svg:flagHtml(src,iw,(W-iw)/2,ih)||`<img src="${src}" alt="" style="width:${iw}px;left:${(W-iw)/2}px">`}}
 if(t==='th_old'){const st=lv>=20?3:lv>=10?2:1,CT={fr:[807,788,709],vk:[710,822,827],mn:[538,571,595],es:[722,796,802],ar:[561,631,715]}[civ.id],A=CT?{src:`b_th_${civ.id}${st}.webp`,ar:CT[st-1]/800,k:1.02}:{src:`b_th${st}.webp`,ar:[574,622,665][st-1]/640,k:1.02},iw=W*A.k,ih=iw*A.ar;return {W,H:Math.max(ih,F),img:1,src:A.src,iw,ih,svg:`<img src="${A.src}" alt="" style="width:${iw}px;left:${(W-iw)/2}px">${FTN[A.src]?`<div class="ftw" style="width:${iw}px;height:${ih}px;left:${(W-iw)/2}px">${FTN[A.src].map(([x,y,k])=>`<i class="ftn" style="left:${x}%;top:${y}%;--k:${k}"></i>`).join('')}</div>`:''}`}}
 const sk=t==='statue'?'st_'+civ.id:t;if(STG[sk]){const st=lv>=20?3:lv>=10?2:1,ar=STG[sk][st-1]/800,iw=W*1.02,ih=iw*ar,bs=NSRC(`${sk==='trade'?'gt_':'g_'}${sk}${st}.webp`);return {W,H:Math.max(ih,F),img:1,src:bs,iw,ih,svg:flagHtml(bs,iw,(W-iw)/2,ih)||`<img src="${bs}" alt="" style="width:${iw}px;left:${(W-iw)/2}px">`}}
 if(t==='palm'){const PV=[[287,520],[311,520],[360,443]],v=PV[palmV],iw=W*(palmV===2?1.7:1.45),ih=iw*v[1]/v[0];return {W,H:Math.max(ih,F),img:1,src:`palm${palmV+1}.webp`,iw,ih,svg:`<img src="palm${palmV+1}.webp" alt="" style="width:${iw}px;left:${(W-iw)/2}px">`}}
 if(ART.blds[t]){const A=ART.blds[t],iw=W*(A.k||1),ih=iw*A.ar,as=/^d_/.test(A.src)?NSRC(A.src):A.src;return {W,H:Math.max(ih,F),img:1,src:as,iw,ih,svg:`<img src="${as}" alt="" style="width:${iw}px;left:${(W-iw)/2}px">`}}
 let s=`<polygon points="${cx-a*.96},${cy} ${cx},${cy-b*.96} ${cx+a*.96},${cy} ${cx},${cy+b*.96}" fill="#c8a978" opacity=".9"/>`;
 const R=civRoof;
 if(t==='farm'){
  s+=`<polygon points="${cx-a*.9},${cy} ${cx},${cy-b*.9} ${cx+a*.9},${cy} ${cx},${cy+b*.9}" fill="#8a5a2b"/>`;
  for(let k=1;k<6;k++){const f=k/6;s+=`<path d="M${cx-a*.9+a*.9*f} ${cy-b*.9*f} l${a*.9} ${b*.9}" stroke="#5fb03a" stroke-width="5" stroke-dasharray="6 5"/>`}
  s+=prism(cx-a*.45,cy-b*.45,a*.22,b*.22,18,'#e7d3a8',R,18);
 }else if(t==='palm'){
  s+=`<path d="M${cx} ${cy}c-2-20 2-40 6-58" stroke="#8a5a2b" stroke-width="6" fill="none"/>`+[[-30,-6],[30,-4],[-22,10],[24,12],[0,-20]].map(([x,y])=>`<path d="M${cx+6} ${cy-58}q${x/2} ${y-14} ${x} ${y+8}" stroke="#3d9a2e" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
 }else if(t==='fount'){
  s+=`<ellipse cx="${cx}" cy="${cy}" rx="${a*.7}" ry="${b*.7}" fill="#d9d2c2"/><ellipse cx="${cx}" cy="${cy-4}" rx="${a*.58}" ry="${b*.58}" fill="#4fb6e8"/><rect x="${cx-5}" y="${cy-40}" width="10" height="36" fill="#e9e3d4"/><ellipse cx="${cx}" cy="${cy-40}" rx="16" ry="6" fill="#d9d2c2"/><path d="M${cx} ${cy-44}q-14-14-22 6M${cx} ${cy-44}q14-14 22 6" stroke="#9fe0ff" stroke-width="3" fill="none"/>`;
 }else if(t==='statue'){
  s+=prism(cx,cy,a*.5,b*.5,26,'#d9d2c2','',0)+`<path d="M${cx-8} ${cy-26}v-30h16v30z" fill="#c9a24a"/><circle cx="${cx}" cy="${cy-64}" r="9" fill="#c9a24a"/><path d="M${cx+8} ${cy-50}l12-26" stroke="#c9a24a" stroke-width="4"/>`;
 }else if(t==='qua'||t==='gold'){
  s+=prism(cx,cy,a*.75,b*.75,10,'#a89f90','',0)+`<path d="M${cx-30} ${cy-8}l14-24 16 10 12-16 18 26z" fill="${t==='gold'?'#d9b13b':'#9aa3ad'}"/>`;
 }else{
  s+=prism(cx,cy,a*.72,b*.72,d.h,d.w,R,d.r)+door(cx,cy,b*.72,d.h);
  if(t==='th'){s+=prism(cx-a*.42,cy-b*.1,a*.2,b*.2,d.h+26,d.w,R,30)+prism(cx+a*.42,cy-b*.1,a*.2,b*.2,d.h+26,d.w,R,30)+`<path d="M${cx} ${cy-d.h-d.r}v-34" stroke="#5a3d1e" stroke-width="3"/><path d="M${cx} ${cy-d.h-d.r-34}h26l-6 7 6 7h-26z" fill="${civ.c}"/>`}
  if(t==='hos')s+=`<g transform="translate(${cx+a*.36} ${cy-d.h*.55})"><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#fff"/><path d="M0-6v12M-6 0h12" stroke="#e3263b" stroke-width="4"/></g>`;
  if(t==='bar'||t==='arc'||t==='sta'||t==='sie'){const ic={bar:'⚔',arc:'🏹',sta:'🐎',sie:'⚙'}[t];s+=`<g transform="translate(${cx-a*.36} ${cy-d.h*.5})"><rect x="-11" y="-11" width="22" height="22" rx="4" fill="${civ.c}" stroke="#ffd54a" stroke-width="2"/><text y="6" text-anchor="middle" font-size="14" fill="#fff">${ic}</text></g>`}
 }
 if(lv===0)s+=`<g stroke="#8a5a2b" stroke-width="3" opacity=".9"><path d="M${cx-a*.6} ${cy}v-${50}M${cx+a*.6} ${cy}v-50M${cx} ${cy+b*.6}v-50M${cx-a*.6} ${cy-50}L${cx} ${cy+b*.6-50}L${cx+a*.6} ${cy-50}"/></g>`;
 return {W,H,svg:`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${s}</svg>`};
}
function bigArt(t,lv){if(t==='th'){const st=lv>=20?3:lv>=10?2:1;if(THC[st])return `<img src="th_p${st}.webp" alt="">`}if(ART.blds[t])return `<img src="${ART.blds[t].src}" alt="">`;if(t==='palm')return `<img src="palm1.webp" alt="">`;if(T[t]&&T[t].flr)return `<img src="${T[t].flr}" alt="" style="clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);transform:scaleY(.58);width:120px;height:120px;max-width:none">`;if(t==='road')return `<img src="road2.webp" alt="" style="clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);transform:scaleY(.58);width:120px;height:120px;max-width:none">`;{const a=art(t,lv||1,civ.roof);if(a.img)return `<img src="${a.src}" alt="">`}const a=art(t,lv||1,civ.roof);return a.svg.replace(/width="\d+" height="\d+"/,'')}

let GTEX=null;
function groundTex(){
 if(GTEX)return GTEX;
 const q=4,cw=Math.ceil(WW/q),ch=Math.ceil(WH/q),c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d');
 let seed=3;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const bg=g.createLinearGradient(0,0,cw,ch);bg.addColorStop(0,'#82c240');bg.addColorStop(1,'#74b53a');g.fillStyle=bg;g.fillRect(0,0,cw,ch);
 const blob=(x,y,R,rgb,a,hard)=>{g.save();g.translate(x,y);g.scale(1,.58);const rg=g.createRadialGradient(0,0,0,0,0,R);rg.addColorStop(0,`rgba(${rgb},${a})`);rg.addColorStop(hard?.55:.5,`rgba(${rgb},${hard?a:a*.5})`);rg.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=rg;g.beginPath();g.arc(0,0,R,0,7);g.fill();g.restore()};
 /* تدرّج ألوان العشب الكبير */
 for(let k=0;k<70;k++)blob(r()*cw,r()*ch,70+r()*150,r()<.55?'168,210,78':'92,156,48',.32);
 /* بقع عشب أصغر */
 for(let k=0;k<180;k++)blob(r()*cw,r()*ch,14+r()*34,r()<.6?'176,216,90':'96,160,52',.22);
 /* بقع تراب ناعمة */
 for(let k=0;k<30;k++){const x=r()*cw,y=r()*ch,R=12+r()*24;
  for(let m=0;m<7;m++)blob(x+(r()-.5)*R*1.8,y+(r()-.5)*R,R*(.45+r()*.5),'196,162,98',.8,1);
  for(let m=0;m<4;m++)blob(x+(r()-.5)*R,y+(r()-.5)*R*.5,R*(.3+r()*.3),'214,184,124',.6,1);
  blob(x,y,R*2.2,'150,190,70',.18);}
 GTEX=c.toDataURL('image/jpeg',.92);return GTEX;
}
/* ١٤ ديسمبر: المدينة بالطول (المطوّر) بنفس شكل الخريطة الليلية — أرض عشب بثلج خفيف + إضاءة ليل كحلية + أشجار وشجيرات ثلجية */
const CTL=()=>document.documentElement.classList.contains('tall');
/* ١٦ ديسمبر: الليل والنهار مع وقت جوال اللاعب — ليل كامل ٦:٣٠ المغرب←٤:٣٠ الفجر، غروب ٥:٣٠←٦:٣٠ وشروق ٤:٣٠←٥:٣٠ (للتجربة: ?night=1 أو ?night=0) */
window.NIGHTK=()=>{const q=new URLSearchParams(location.search).get('night');if(q==='1')return 1;if(q==='0')return 0;const d=new Date(),h=d.getHours()+d.getMinutes()/60;if(h>=18.5||h<4.5)return 1;if(h>=17.5)return h-17.5;if(h<5.5)return 5.5-h;return 0};
const CNT=()=>CTL()&&NIGHTK()>=.5;
let CNT0=null;setInterval(()=>{const n=CNT();if(CNT0!==null&&n!==CNT0&&CTL()){NGC=null;try{render()}catch(e){}}CNT0=n},60000);
/* نسخ الليل من تصاميمه (n_ قبل اسم الصورة) */
const NSRC=src=>CNT()?'n_'+src.replace(/\?v=\d+/,''):src;
const STR={0:['sn_t1.webp',314/520,1.3,.92],1:['sn_t2.webp',330/520,1.15,.92],2:['sn_t3.webp',323/520,1,.92],7:['sn_b1.webp',301/287,.5,.92],8:['sn_b2.webp',325/273,.48,.92],9:['sn_r3.webp',223/153,.4,.92]};
/* أرض الليل مثل الخريطة: ثلج خفيف كبير + بقع ثلج كثيف متفرقة تندمج بنعومة */
/* ١٤ ديسمبر: الأرض الليلية ترسم مرة وحدة على كانفس بربع الدقة (أخف بواجد من SVG مع قناع) */
let NGC=null;
function nightCanvas(){if(NGC)return NGC;const q=5,cw=Math.ceil(WW/q),ch=Math.ceil(WH/q),c=document.createElement('canvas');c.width=cw;c.height=ch;
 c.style.cssText=`position:absolute;left:0;top:0;width:${WW}px;height:${WH}px;pointer-events:none`;NGC=c;
 const a=new Image(),b=new Image();let n=0;const go=()=>{if(++n<2)return;const g=c.getContext('2d'),T=1250/q;/* ٢١ ديسمبر: أرض المدينة نفس عشب الخريطة */
  const pat=(im)=>{const p=g.createPattern(im,'repeat');p.setTransform(new DOMMatrix([T/im.width,0,0,T/im.height,0,0]));return p};
  g.fillStyle=pat(a);g.fillRect(0,0,cw,ch);
  const t=document.createElement('canvas');t.width=cw;t.height=ch;const x=t.getContext('2d');x.fillStyle=(()=>{const p=x.createPattern(b,'repeat');p.setTransform(new DOMMatrix([T/b.width,0,0,T/b.height,0,0]));return p})();x.fillRect(0,0,cw,ch);
  x.globalCompositeOperation='destination-in';const m=document.createElement('canvas');m.width=cw;m.height=ch;const mx=m.getContext('2d');
  let seed=21;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let k=0;k<9;k++){const cx=cw*(.08+r()*.84),cy=ch*(.08+r()*.84),R=(1500+r()*1300)/q;for(let j=0;j<4;j++){const ox=cx+(r()-.5)*R*.9,oy=cy+(r()-.5)*R*.6,rr=R*(.55+r()*.45);
   mx.save();mx.translate(ox,oy);mx.scale(1,.62);const gr=mx.createRadialGradient(0,0,0,0,0,rr);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.85)');gr.addColorStop(1,'rgba(0,0,0,0)');mx.fillStyle=gr;mx.beginPath();mx.arc(0,0,rr,0,7);mx.fill();mx.restore()}}
  x.drawImage(m,0,0);g.drawImage(t,0,0);
  const v=g.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.42,cw/2,ch/2,Math.max(cw,ch)*.7);v.addColorStop(0,'rgba(10,21,48,0)');v.addColorStop(1,'rgba(10,21,48,.35)');g.fillStyle=v;g.fillRect(0,0,cw,ch)};
 a.onload=b.onload=go;a.src=b.src='ct_grass_n.webp?v=1';return c}
function nightGround(){const T=3000;let seed=21;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;let bl='';
 for(let k=0;k<9;k++){const cx=WW*(.08+r()*.84),cy=WH*(.08+r()*.84),R=1500+r()*1300;for(let j=0;j<4;j++){const ox=cx+(r()-.5)*R*.9,oy=cy+(r()-.5)*R*.6,rr=R*(.55+r()*.45);bl+=`<ellipse cx="${ox|0}" cy="${oy|0}" rx="${rr|0}" ry="${(rr*.62)|0}" fill="url(#hvg)"/>`}}
 return `<defs><pattern id="gtx" patternUnits="userSpaceOnUse" width="${T}" height="${T}"><image href="gc_night.webp?v=2" width="${T}" height="${T}"/></pattern><pattern id="gtx2" patternUnits="userSpaceOnUse" width="${T}" height="${T}"><image href="gc_night_hv.webp?v=2" width="${T}" height="${T}"/></pattern>
 <radialGradient id="hvg"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".55" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <mask id="hvm" maskUnits="userSpaceOnUse" x="0" y="0" width="${WW}" height="${WH}">${bl}</mask></defs>
 <rect width="${WW}" height="${WH}" fill="#334f50"/><rect width="${WW}" height="${WH}" fill="url(#gtx)"/><rect width="${WW}" height="${WH}" fill="url(#gtx2)" mask="url(#hvm)"/>`}
function ground(){
 if(CNT())return '<div id="ngslot"></div>';
 const P=(i,j)=>`${X(i,j)},${Y(i,j)}`;
 let s=`<svg width="${WW}" height="${WH}" viewBox="0 0 ${WW} ${WH}">
 <defs><radialGradient id="vig" cx="50%" cy="50%" r="70%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="${CNT()?'#0a1530':'#2c4a12'}" stop-opacity="${CNT()?.35:.18}"/></radialGradient></defs>
 ${CNT()?nightGround():`<defs><pattern id="gtx" patternUnits="userSpaceOnUse" width="1250" height="1250"><image href="ct_grass.webp?v=1" width="1250" height="1250"/></pattern></defs><rect width="${WW}" height="${WH}" fill="#8ea74a"/><rect width="${WW}" height="${WH}" fill="url(#gtx)"/>`}
 <rect width="${WW}" height="${WH}" fill="url(#vig)"/>
 <defs><pattern id="rds" patternUnits="userSpaceOnUse" width="150" height="150" patternTransform="scale(1 ${TH/TW*2}) rotate(45)"><image href="road2.webp" width="150" height="150"/></pattern>
 <filter id="rbl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>
 <mask id="rmk" maskUnits="userSpaceOnUse" x="0" y="0" width="${WW}" height="${WH}"><path d="M${X(N+40,GJ)} ${Y(N+40,GJ)}L${X(13,13)} ${Y(13,13)}L${X(13,4)} ${Y(13,4)}M${X(13,13)} ${Y(13,13)}L${X(4,13)} ${Y(4,13)}" stroke="#fff" stroke-width="46" stroke-linecap="round" stroke-linejoin="round" fill="none" filter="url(#rbl)"/></mask></defs>
 `;
 s+='</svg>';
 return s;
}
function decals(){
 let seed=11;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;let o='';
 for(let k=0;k<260;k++){const i=r()*(N+60)-30,j=r()*(N+60)-30,x=X(i,j),y=Y(i,j);if(x<0||y<0||x>WW||y>WH)continue;
  if(r()<.82){r();continue;const c=r()<.5?'#7fa83a':'#9cbf45';o+=`<path d="M${x-6} ${y}q2-9 4-14M${x} ${y}q0-10 1-17M${x+5} ${y}q-1-8 3-13" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>`}
  else{let f='';for(let q=0;q<9;q++){const a=r()*6.28,d=r()*16;f+=`<circle cx="${x+Math.cos(a)*d*1.4}" cy="${y+Math.sin(a)*d*.7}" r="2.2" fill="#fff"/>`}o+=`<g opacity=".9">${f}</g>`}}
 return o;
}
function wallPath(pts){
 const d=pts.map(([i,j],k)=>(k?'L':'M')+X(i,j)+' '+Y(i,j)).join('');
 return `<path d="${d}" stroke="transparent" stroke-width="44" fill="none" style="pointer-events:stroke;cursor:pointer" data-wall="1"/>`;
}
const WI={r:{src:'w2_r.webp',w:75,h:175.5,ay:174.5},l:{src:'w2_l.webp',w:75,h:175.5,ay:130.5},t:{src:'w2_t.webp',w:190,h:209.4},g:{src:'w2_g.webp',w:362.2,h:376,ayL:340.5}};
const GJ=N/2,GH_=362.2/2/32;
const WOFF=10,SL=TH/TW;
function edge(A,B,kind,skip){
 const I=WI[kind],x0=X(...A),y0=Y(...A),x1=X(...B),dir=x1>x0?1:-1,span=Math.abs(x1-x0),step=I.w*.94,n=Math.max(1,Math.round(span/step));
 const up=kind==='r';let out=[];
 for(let k=0;k<n;k++){
  const x=dir>0?x0+k*step:x0-(k+1)*step;const lx=dir>0?x:x;const yy=y0+(lx-x0)*(Y(...B)-y0)/(x1-x0);
  if(skip&&skip(lx+I.w/2))continue;
  out.push(`<img src="${I.src}" alt="" style="left:${lx}px;top:${yy-I.ay+WOFF}px;width:${I.w}px;height:${I.h}px">`);
 }
 /* الأبعد أول */
 const backFirst=up?(dir>0?out.reverse():out):(dir>0?out:out.reverse());
 return backFirst.join('');
}
function towerAt(i,j){const I=WI.t,x=X(i,j),y=Y(i,j);return `<img src="${I.src}" alt="" style="left:${x-I.w/2}px;top:${y+I.w*SL*.42-I.h+WOFF}px;width:${I.w}px;height:${I.h}px">`}
const GROVES=[];
const inGrove=(i,j)=>GROVES.some(([a0,a1,b0,b1])=>i>=a0&&i<=a1&&j>=b0&&j<=b1);
const TREES=[['t3_big.webp',566/600,1.4],['t3_tall.webp',193/600,1.6],['t3_mul.webp',471/600,1.4],['rk_col.webp',244/380,1.25],['rk_flat.webp',300/208,.72],['rk_small.webp',300/252,.62],['tr_pine.webp',173/360,1.5],['bush1.webp',256/220,.55],['bush2.webp',281/220,.55],['bush3.webp',220/220,.5],['lake2.webp',740/460,1],['tr_bi1.webp',420/868,2.5],['tr_bi2.webp',420/715,2.2],['tr_bi3.webp',420/757,2.3]];
function trees(front){
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,L=[];
 const ok=(i,j)=>{const x=X(i,j),y=Y(i,j);if(x<40||x>WW-40||y<120||y>WH-10)return false;
  if(i>-1.2&&i<N+.6&&j>-1.2&&j<N+.6)return false;if(Math.abs(j-GJ)<2.6&&i>N-2)return false;if(Math.hypot(i-N,j-GJ)<7)return false;if(Math.hypot(i-VI,j-VJ)<7.5)return false;return true};
 const RP=[[-251,-673],[252,-673],[809,-313],[814,154],[332,514],[-320,514],[-813,154],[-808,-291]],inP=(px,py)=>{let c=false;for(let a=0,b=RP.length-1;a<RP.length;b=a++){const [xa,ya]=RP[a],[xb,yb]=RP[b];if((ya>py)!==(yb>py)&&px<(xb-xa)*(py-ya)/(yb-ya)+xa)c=!c}return c},nearWall=(i,j,t)=>i>-9&&j>-9&&i<N+5&&j<N+5;
 const add=(i,j,t,sz)=>{/* ١٣ ديسمبر بطلبه: نشيل البحيرات والصخور والصنوبر المتفرق عشان تصير الأرض أنعم */if(t===10||t===6||(t>=3&&t<=5))return;/* ١٤ ديسمبر بطلبه: بالطول (الليل) نقلل الشجر — نخلي تقريباً الثلث */if(CTL()&&(Math.abs(Math.sin(i*12.9898+j*78.233)*43758.5453)%1)>.16)return;if(!ok(i,j)||nearWall(i,j,t))return;if((i>N-1||j>N-1)!==front)return;L.push([i,j,t,sz])};
 /* ١٧ ديسمبر بطلبه: شلنا النباتات والشجر القديم كلها، وبداله ١٠ أشجار جديدة (بتولا) بأماكن عشوائية حول السور */
 const C=N/2,PT=[];for(let t=0;PT.length<10&&t<400;t++){const a=rnd()*6.283,r=N*(.62+rnd()*.2),i=C+Math.cos(a)*r,j=C+Math.sin(a)*r,ty=11+Math.floor(rnd()*3),sz=.9+rnd()*.3;if(!ok(i,j)||nearWall(i,j)||PT.some(o=>Math.hypot(o[0]-i,o[1]-j)<9))continue;PT.push([i,j,ty,sz])}for(const o of PT)if((o[0]>N-1||o[1]>N-1)===front)L.push(o)
 L.sort((a,b)=>(a[2]===10?-1e4:0)-(b[2]===10?-1e4:0)||(a[0]+a[1])-(b[0]+b[1]));
 return `<div class="walls">${L.map(([i,j,t,sz],q)=>{if(CTL()&&STR[t]){const [s0,ar,k,an]=STR[t],src=(CNT()?'n_':'')+s0,h=96*k*sz,w=h*ar,x=X(i,j),y=Y(i,j);return `<img src="${src}" alt="" style="left:${x-w/2}px;top:${y-h*an}px;width:${w}px;height:${h}px${q%2?';transform:scaleX(-1)':''}">`}
  const [src,ar,k]=TREES[t],h=96*k*sz,w=h*ar,x=X(i,j),y=Y(i,j);
  if(t>=11)return `<div style="position:absolute;left:${x-w*.5}px;top:${y-w*.12}px;width:${w}px;height:${w*.34}px;border-radius:50%;background:radial-gradient(#0006,#0000 70%)"></div><img src="${src}" alt="" style="left:${x-w/2}px;top:${y-h+6}px;width:${w}px;height:${h}px${CNT()?';filter:brightness(.55) saturate(.65) hue-rotate(15deg)':''}${q%2?';transform:scaleX(-1)':''}">`;
  if(t===10)return `<img src="${src}" alt="" style="left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px">`;if(t>=7)return `<img src="${src}" alt="" style="left:${x-w/2}px;top:${y-h+6}px;width:${w}px;height:${h}px">`;
  return `<div style="position:absolute;left:${x-w*.45}px;top:${y-6}px;width:${w*.9}px;height:${w*.32}px;border-radius:50%;background:radial-gradient(#0005,#0000 70%)"></div><img src="${src}" alt="" style="left:${x-w/2}px;top:${y-h+4}px;width:${w}px;height:${h}px">`}).join('')}</div>`;
}
/* أرض المدينة من تصميمه: صورتين جنب بعض فوق العشب (٤ وحدات عالم لكل بكسل من الأصل) */
function ardImg(){const n=CNT()?'ct_ard_n_':'ct_ard_',x=OX+(30-1288)*4,y=Y(N/2,N/2)+(230-745)*4;return [1,2].map(k=>`<img class="ardi" src="${n}${k}.webp?v=7" alt="" style="left:${x+(k-1)*5040}px;top:${y}px;width:${5040+(k===1?2:0)}px;height:4400px">`).join('')}
/* ٢٩ ديسمبر ٤:٢٧ م: سور المدينة من تصميمه (sr_*)، القص من tools/sur/taqsees.py. الأرقام بكسلات صورته ٢٥٧٦×١٤٤٩ */
const SRK=4.4255,srX=x=>OX-5692+x*SRK,srY=y=>Y(N/2,N/2)-3216+y*SRK,SRB={t:[760,140,1814,292],l:[60,140,762,1262],r:[1812,140,2520,1262],b:[760,1010,1814,1262]};
const SRW=[[205,612],[712,310],[1864,310],[2371,612],[2371,690],[1580,1136],[996,1136],[205,690]];
/* هل الخانة داخل السور؟ (عشان العمال ما يطلعون برا) */
const inSur=(i,j)=>{const x=1288+((i-j)*TW/2-8)/SRK,y=724.5+((i+j-N)*TH/2+10)/SRK;let c=false;for(let a=0,b=SRW.length-1;a<SRW.length;b=a++){const [xa,ya]=SRW[a],[xb,yb]=SRW[b];if((ya>y)!==(yb>y)&&x<(xb-xa)*(y-ya)/(yb-ya)+xa)c=!c}return c};
function surImg(){const n=CNT()?'sr_n_':'sr_';return Object.entries(SRB).map(([k,[a,b,c,d]])=>`<img class="ardi" src="${n}${k}.webp?v=1" alt="" style="left:${srX(a)}px;top:${srY(b)}px;width:${(c-a)*SRK}px;height:${(d-b)*SRK}px">`).join('')}
function domePlate(){return dome().replace(/<div class="dome"[^]*?<\/div>\s*/,'')}
function dome(){
 const cx=X(N/2,N/2),cy=Y(N/2,N/2)-40,R=N*TW*.62,bx=OX,by=Y(N/2,N/2)+800;
 return `<div class="dome" style="left:${cx-R}px;top:${cy-R}px;width:${2*R}px;height:${2*R}px"><i style="top:38%"></i><i style="top:62%"></i></div>
 <div class="cplate" style="left:${bx}px;top:${by-20}px"><b>${dnm(S.name)}</b><span>${th()}</span></div>`;
}
/* السور الثماني: زوايا المربع مقصوصة، فوق وتحت قطعة السور بالعرض (من تصميمك)، ويمين ويسار أبراج */
const CUT=4,HW={src:'w3_h.webp',ar:900/409};
function hwall(A,B){const x0=X(...A),x1=X(...B),y=Y(...A),w=(x1-x0)*1.12,h=w/HW.ar;return `<img src="${HW.src}" alt="" style="left:${(x0+x1)/2-w/2}px;top:${y-h*.93+WOFF+6}px;width:${w}px;height:${h}px">`}
/* السور الجاهز من تصميمك: ٣ مراحل، كل مرحلة نص ورا المباني ونص قدّامها */
const WR={1:{w:1778,h:1470,hl:168,ht:270},2:{w:1792,h:1585,hl:177,ht:384},3:{w:1825,h:1619,hl:173,ht:418}},WS=1.78*N/N0;
/* السور الكريمي (تصميمك: جدار واطي بشرفات وشريط ذهبي، بدون أبراج ولا بوابة): ورا المباني وقدّامها، أبعاده بالعالم من نص المدينة */
const SQ={"b": {"x": -2286.3, "y": -1860.4, "w": 4566.9, "h": 1705.0}, "f": {"x": -2847.9, "y": -575.3, "w": 5684.5, "h": 2209.0}, "g": {"x": 1280.0, "y": 790.0}, "bot": 2850, "top": -2950, "W": 7804.2},SQM=2;
const ALLOW0='000000000000000000000000000000000000000000000000000000000000000000000000000000001111000000000000000000000000000000000000000000000000000000000000111111111111111111111100000000000000000000000000000000000000000001111111111111111111111111111100000000000000000000000000000000000011111111111111111111111111111110000000000000000000000000000000000111111111111111111111111111111111100000000000000000000000000000001111111111111111111111111111111111110000000000000000000000000000011111111111111111111111111111111111111000000000000000000000000000111111111111111111111111111111111111111100000000000000000000000001111111111111111111111111111111111111111110000000000000000000000011111111111111111111111111111111111111111111000000000000000000000111111111111111111111111111111111111111111111100000000000000000001111111111111111111111111111111111111111111111111000000000000000001111111111111111111111111111111111111111111111111100000000000000011111111111111111111111111111111111111111111111111100000000000000011111111111111111111111111111111111111111111111111110000000000000011111111111111111111111111111111111111111111111111111100000000000011111111111111111111111111111111111111111111111111111110000000000011111111111111111111111111111111111111111111111111111110000000000011111111111111111111111111111111111111111111111111111110000000000001111111111111111111111111111111111111111111111111111110000000000001111111111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111111111100000000001111111111111111111111111111111111111111111111111111111100000000001111111111111111111111111111111111111111111111111111111100000000001111111111111111111111111111111111111111111111111111111100000000001111111111111111111111111111111111111111111111111111111100000000000111111111111111111111111111111111111111111111111111111100000000000111111111111111111111111111111111111111111111111111111100000000000111111111111111111111111111111111111111111111111111111100000000000111111111111111111111111111111111111111111111111111111110000000000111111111111111111111111111111111111111111111111111111110000000000111111111111111111111111111111111111111111111111111111110000000000111111111111111111111111111111111111111111111111111111000000000000011111111111111111111111111111111111111111111111111111000000000000001111111111111111111111111111111111111111111111111111100000000000000111111111111111111111111111111111111111111111111111100000000000000011111111111111111111111111111111111111111111111111100000000000000001111111111111111111111111111111111111111111111111100000000000000000111111111111111111111111111111111111111111111111100000000000000000011111111111111111111111111111111111111111111111100000000000000000001111111111111111111111111111111111111111111111000000000000000000001111111111111111111111111111111111111111111110000000000000000000000111111111111111111111111111111111111111111100000000000000000000000011111111111111111111111111111111111111110000000000000000000000000001111111100011111111111111111111111111100000000000000000000000000000111111100000000000000001111111111111100000000000000000000000000000011111110000000000000000001111111111000000000000000000000000000000000000000000000000000000000111111110000000000000000000000000000000000000000000000000000000000111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',ALLOW=(()=>{let o='';const k=N0/N;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const a=Math.round((i+.5-N/2)*k+N0/2-.5),b=Math.round((j+.5-N/2)*k+N0/2-.5);o+=a>=0&&b>=0&&a<N0&&b<N0?ALLOW0[a*N0+b]:'0'}return o})(),okT=(i,j)=>i>=0&&j>=0&&i<N&&j<N&&inSur(i+.5,j+.5);
const wStage=()=>S.wall>=20?3:S.wall>=10?2:1;
const WSQ={"fr1":{"b":[-2194.1,-1924.3,4379.7,1676.4],"f":[-2843.7,-636.5,5684.5,2320.3]},"fr2":{"b":[-2191.3,-1961.2,4388.2,1719.0],"f":[-2843.7,-619.5,5687.4,2303.3]},"fr3":{"b":[-2177.1,-2043.4,4351.3,1792.7],"f":[-2843.7,-662.0,5684.5,2345.9]},"es1":{"b":[-2137.4,-1966.8,4269.1,1719.0],"f":[-2843.7,-701.7,5684.5,2382.7]},"es2":{"b":[-2123.2,-1969.7,4243.5,1721.8],"f":[-2843.7,-724.4,5684.5,2408.3]},"es3":{"b":[-2123.2,-2051.9,4240.7,1801.2],"f":[-2843.7,-815.2,5684.5,2499.0]},"mn1":{"b":[-2216.8,-1961.2,4416.6,1710.5],"f":[-2846.5,-681.9,5687.4,2374.2]},"mn2":{"b":[-2185.6,-2148.4,4365.5,2039.5],"f":[-2846.5,-690.4,5798.0,2374.2]},"mn3":{"b":[-2174.2,-2173.9,4334.3,2127.4],"f":[-2843.7,-767.0,5798.0,2456.5]},"ar1":{"b":[-2143.0,-1983.9,4283.2,1704.8],"f":[-2843.7,-718.7,5684.5,2396.9]},"ar2":{"b":[-2134.5,-1969.7,4263.4,1693.4],"f":[-2843.7,-704.6,5684.5,2391.2]},"ar3":{"b":[-2137.4,-2069.0,4266.2,1792.7],"f":[-2846.5,-803.8,5687.4,2490.5]},"vk1":{"b":[-2171.4,-1981.0,4340.0,1710.5],"f":[-2843.7,-707.4,5684.5,2385.6]},"vk2":{"b":[-2157.2,-1989.5,4311.6,1702.0],"f":[-2843.7,-718.7,5684.5,2399.7]},"vk3":{"b":[-2123.2,-2103.0,4243.5,1818.3],"f":[-2843.7,-854.9,5684.5,2538.7]}};
/* سور كل حضارة على ٣ مراحل (١–٩، ١٠–١٩، ٢٠–٣٠) */
const wKey=()=>{const c=civ&&WSQ[civ.id+'1']?civ.id:'ar';return c+wStage()},wSrc=(k,p)=>NSRC(`w_${k}_${p}.webp?v=1`);
let wLast='';
function ringStyle(k,p){const R=WSQ[k][p];return `left:${OX+R[0]}px;top:${Y(N/2,N/2)+R[1]}px;width:${R[2]}px;height:${R[3]}px`}
function ringImg(part){const k=wKey();wLast=k;return `<img id="wr_${part}" src="${wSrc(k,part)}" alt="" style="${ringStyle(k,part)}">`}
function ringSync(){const k=wKey();if(k===wLast)return;wLast=k;for(const p of ['b','f']){const e=document.getElementById('wr_'+p);if(e){e.src=wSrc(k,p);e.style.cssText=ringStyle(k,p)}}}
function ringHit(){const m=SQM,d=[[m,m],[N-m,m],[N-m,N-m],[m,N-m]].map(([a,b],k)=>(k?'L':'M')+X(a,b)+' '+Y(a,b)).join('')+'Z';return `<path d="${d}" stroke="transparent" stroke-width="90" fill="none" style="pointer-events:stroke;cursor:pointer" data-wall="1"/>`}
function wallsBack(){return `<div class="walls">${ringImg('b')}</div>`}
function front(){const c=CUT;
 return `<div class="walls" style="z-index:8000">${ringImg('f')}</div>
 <svg width="${WW}" height="${WH}" viewBox="0 0 ${WW} ${WH}" style="pointer-events:none;z-index:8001">${ringHit()}</svg>`;
}


/* ===== المستشفى: علاج الجرحى ===== */
const hosCap=()=>{const h=S.blds.find(b=>b.t==='hos');return h?Math.round(4000*h.lv*(1+bon('hos'))):0};
/* ===== المستشفى: شفاء الوحدات (نفس رايز) ===== */
const U4N=[['inf','المشاة'],['arc','الرماة'],['cav','الفرسان'],['sie','المجانيق']],RMN=['I','II','III','IV','V'];
const uTop=u=>{const a=(S.tiers&&S.tiers[u])||[0,0,0,0,1];let t=0;a.forEach((c,i)=>{if(c>0)t=i});return t};
const uImg=(u,t)=>`p_${u}${t?t+1:''}.webp`;
/* ٢ يناير (قراره: مثل رايز): وقت علاج الجندي بالثواني حسب مستواه (I فوري)، والتكلفة ٤٠٪ من تكلفة تدريبه. مستويات الجرحى تنحفظ بـS.woundT وترجع نفسها */
const HLT=[0,1,2,3,4],HLC=.4;
function wSpl(a,n){const s=(a||[]).reduce((x,y)=>x+(y||0),0),o=[0,0,0,0,0];if(!(n>0))return o;if(!s){o[0]=n;return o}let c=0;for(let i=0;i<5;i++){o[i]=Math.floor((a[i]||0)*n/s);c+=o[i]}for(let i=4;i>=0&&c<n;i--)if(a[i]>0){o[i]+=n-c;c=n}return o}
function wTr(u){S.woundT=S.woundT||{};const n=(S.wounded||{})[u]|0,a=S.woundT[u],s=a?a.reduce((x,y)=>x+y,0):0;if(a&&s===n)return a;const b=(S.tiers||{})[u]||[],w=(S.awayT||{})[u]||[];return S.woundT[u]=wSpl(s?a:[0,1,2,3,4].map(i=>(b[i]||0)+(w[i]||0)),n)}
function wAdd(u,n,a){if(!(n>0))return;const w=wTr(u),p=wSpl(a,n);for(let i=0;i<5;i++)w[i]+=p[i];S.wounded[u]=(S.wounded[u]||0)+n}
function hRet(T,TT){syncTiers();S.tiers=S.tiers||{};for(const u in T){const a=S.tiers[u]=S.tiers[u]||[0,0,0,0,0];if(!S.troops[u])a.fill(0);S.troops[u]=(S.troops[u]||0)+T[u];const p=TT&&TT[u];if(p)for(let i=0;i<5;i++)a[i]+=p[i]}syncTiers()}
let HSEL=null;
function healWin(keep,stay){
 const b=S.blds.find(x=>x.t==='hos');if(!b)return;const run=jobOf('h:'+b.id);
 if(run)return speedWin(run,()=>jobOf('h:'+b.id)?closeWin():healWin(0,1));/* تبقى مفتوحة بعد العلاج (طلبه) */
 const W=S.wounded||{},tot=woundTot();if(!tot){if(stay)return win('المستشفى','<p class="desc" style="text-align:center;padding:60px 0;font-size:17px">ما عندك جنود جرحى</p>');return G.toast('ما عندك جنود جرحى')}
 if(!keep||!HSEL){HSEL={};for(const [u] of U4N)HSEL[u]=W[u]|0}
 for(const [u] of U4N)HSEL[u]=Math.max(0,Math.min(W[u]|0,HSEL[u]|0));
 const sel=U4N.reduce((a,[u])=>a+HSEL[u],0),HM=U4N.map(([u])=>[u,wSpl(wTr(u),HSEL[u])]),hS=f=>HM.reduce((a,[u,m])=>a+m.reduce((x,n,i)=>x+n*f(u,i),0),0),c={food:Math.round(hS((u,i)=>UNITS[u].cost.food*TIER[i].f*HLC)),wood:Math.round(hS((u,i)=>UNITS[u].cost.wood*TIER[i].f*HLC))},t=sel?Math.max(3,hS((u,i)=>HLT[i])*(1-bon('heal'))):0,g=gemsFor(t)+upMissG(c),cap=hosCap(),pc=Math.min(100,100*tot/Math.max(1,cap));
 const Wn=$('cwin'),sc=keep&&Wn.querySelector('.ain')?Wn.querySelector('.ain').scrollTop:0;
 Wn.innerHTML=`<div class="abox hosbox" role="dialog" aria-label="المستشفى"><div class="ahead"><span class="gsp"></span><b>المستشفى</b><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="hoshd"><div class="hosic">⛑️</div><div class="hosc"><span>سعة المستشفى</span><div class="spbar hcap"><i style="width:${pc}%"></i><span>${fmt(tot)} / ${fmt(cap)}</span></div><small>${tot>=cap?'⚠️ المستشفى ممتلئ — الجرحى الزايدين يموتون':'عالج جرحاك قبل المعركة الجاية'}</small></div></div>
 <div class="ain">${U4N.filter(([u])=>W[u]>0).map(([u,nm])=>{const tt=wTr(u).reduce((m,c,i)=>c>0?i:m,0),n=W[u],v=HSEL[u];return `<div class="hrw"><div class="gui"><img src="${uImg(u,tt)}" alt="${nm}"><em>${RMN[tt]}</em></div>
  <div class="hrm"><div class="hrt"><b>${nm}</b><span>${fmt(v)} / ${fmt(n)}</span></div><input type="range" min="0" max="${n}" value="${v}" data-hr="${u}" aria-label="عدد ${nm}">
  <div class="hrb"><button data-hd="${u}" data-v="-1" aria-label="أقل">－</button><button data-hd="${u}" data-v="0">0</button><button data-hd="${u}" data-v="1" aria-label="أكثر">＋</button><button data-hd="${u}" data-v="max">الكل</button></div></div></div>`}).join('')}</div>
 <div class="hosft"><div class="hsel"><button class="abt gr2" data-ha="all">اختيار الكل</button><button class="abt gr2" data-ha="none">مسح</button><span>المختار: <b>${fmt(sel)}</b></span></div>
  <div class="hcost">${costHtml(c)}<span>⌛ ${tfmt(t)}</span></div>
  <div class="hbtns"><button class="abt big gem" id="hNow" ${sel?'':'disabled'}>علاج فوري ${IC.gem}${fmt(g)}</button><button class="abt big" id="hGo" ${sel&&can(c)?'':'disabled'}>علاج</button></div></div></div>`;
 Wn.classList.add('on');Wn.querySelector('.ax').onclick=closeWin;const ai=Wn.querySelector('.ain');if(ai)ai.scrollTop=sc;
 Wn.querySelectorAll('[data-hr]').forEach(r=>{r.oninput=()=>{HSEL[r.dataset.hr]=+r.value;const row=r.closest('.hrw');row.querySelector('.hrt span').textContent=fmt(+r.value)+' / '+fmt(W[r.dataset.hr])};r.onchange=()=>healWin(1)});
 Wn.querySelectorAll('[data-hd]').forEach(x=>x.onclick=()=>{const u=x.dataset.hd,v=x.dataset.v,n=W[u]|0,st=Math.max(1,Math.round(n/20));HSEL[u]=v==='max'?n:v==='0'?0:HSEL[u]+(+v)*st;healWin(1)});
 Wn.querySelectorAll('[data-ha]').forEach(x=>x.onclick=()=>{for(const [u] of U4N)HSEL[u]=x.dataset.ha==='all'?(W[u]|0):0;healWin(1)});
 const TT={},take=()=>{const T={};for(const [u] of U4N){const n=Math.min(W[u]|0,HSEL[u]|0);if(n>0){const a=wTr(u),p=TT[u]=wSpl(a,n);for(let i=0;i<5;i++)a[i]-=p[i];T[u]=n;W[u]-=n}}return T};
 $('hGo').onclick=()=>{if(!sel)return;if(!can(c))return G.toast('مواردك ما تكفي');pay(c);const T=take();S.jobs.push({key:'h:'+b.id,kind:'heal',bid:b.id,T,TT,end:Date.now()+t*1000,dur:t});HSEL=null;refresh();G.toast(`بدأ علاج ${fmt(sel)} جندي`);healWin(0,1)};
 $('hNow').onclick=()=>{if(!sel)return;if(S.gems<g)return G.toast('ما عندك جواهر كافية');S.gems-=g;payInst(c);hRet(take(),TT);stA('heal',sel);HSEL=null;G.toast(`تعالج ${fmt(sel)} جندي ورجعوا للجيش`);refresh();healWin(0,1)};
}
/* ===== تفاصيل القوات ===== */
let trTab='all';
function troopWin(tab){if(tab)trTab=tab;syncTiers();const W=$('cwin'),away=S.away||{};
 const city={},map={};for(const [u] of U4N){const a=(S.tiers&&S.tiers[u])||[0,0,0,0,S.troops[u]|0];city[u]=a.slice();map[u]=[0,0,0,0,0];map[u][uTop(u)]=away[u]|0}
 const pick=trTab==='city'?city:trTab==='map'?map:Object.fromEntries(U4N.map(([u])=>[u,city[u].map((c,i)=>c+map[u][i])]));
 const cells=[];for(let t=4;t>=0;t--)for(const [u,nm] of U4N){const n=pick[u][t];if(n>0)cells.push(`<div class="gu"><div class="gui"><img src="${uImg(u,t)}" alt="${nm}"><em>${RMN[t]}</em></div><b>${fmt(n)}</b><small>${nm}</small></div>`)}
 const tot=U4N.reduce((a,[u])=>a+(S.troops[u]|0)+(away[u]|0),0);let tpw=0;for(const [u] of U4N)tpw+=((S.troops[u]|0)+(away[u]|0))*UNITS[u].pw*tierF(u);
 const mq=typeof MARCHES!=='undefined'?MARCHES.length:0,Wd=S.wounded||{},wt=woundTot();
 W.innerHTML=`<div class="abox gbox" role="dialog" aria-label="تفاصيل القوات"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>تفاصيل القوات</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">
 <div class="grib"><div><span>عدد الوحدات</span><b>${fmt(tot)}</b></div><div><span>قوة القوات</span><b>${fmt(Math.round(tpw))}</b></div><div><span>المسيرات</span><b>${mq}/4</b></div><div><span>سعة المستشفى</span><b>${fmt(wt)}/${fmt(hosCap())}</b></div></div>
 <div class="gsec"><div class="gtabs2">${[['all','كل الوحدات'],['city','في المدينة'],['map','على الخريطة']].map(([k,t])=>`<button class="${trTab===k?'on':''}" data-tt="${k}">${t}</button>`).join('')}</div><div class="gunits">${cells.join('')||'<p class="anote">ما فيه وحدات هنا</p>'}</div></div>
 <div class="gsec"><h5>الجرحى في المستشفى</h5>${wt?`<div class="gunits">${U4N.filter(([u])=>Wd[u]>0).map(([u,nm])=>`<div class="gu"><div class="gui hurt"><img src="${uImg(u,uTop(u))}" alt="${nm}"><em>⛑</em></div><b>${fmt(Wd[u])}</b><small>${nm}</small></div>`).join('')}</div><button class="abt big" data-tt="heal" style="width:100%;margin-top:10px">روح للمستشفى</button>`:'<p class="anote">ما عندك جرحى 👍</p>'}</div>
 </div></div>`;
 W.classList.add('on');W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>govWin();
 W.querySelectorAll('[data-tt]').forEach(x=>x.onclick=()=>{if(x.dataset.tt==='heal'){closeWin();return healWin()}troopWin(x.dataset.tt)})}
/* الجيش يطلع من المدينة ويرجع لها */
/* الجيوش الطالعة تنجمع في away (أكثر من قائد)، ولو انقفلت اللعبة وهم برا يرجعون كلهم */
/* ٢١ ديسمبر: الجيش يطلع بمستوياته (I–V) اللي اخترتها، ويرجع لنفس المستويات */
let PREFT=null;
function sendOut(T){S.away=S.away||{};syncTiers();S.awayT=S.awayT||{};
 for(const u in T){const n=Math.min(T[u]|0,S.troops[u]|0);if(n<=0)continue;const a=S.tiers[u]=S.tiers[u]||[0,0,0,0,0],aw=S.awayT[u]=S.awayT[u]||[0,0,0,0,0],P=PREFT&&PREFT[u];let left=n;const take=[0,0,0,0,0];
  if(P){for(let i=4;i>=0&&left>0;i--){const v=Math.min(P[i]|0,a[i],left);take[i]=v;P[i]-=v;left-=v}}
  if(left>0){const sum=a.reduce((x,y,i)=>x+y-take[i],0)||1;let acc=0;const add=[0,0,0,0,0];for(let i=0;i<5;i++){add[i]=Math.floor((a[i]-take[i])*left/sum);acc+=add[i]}for(let i=4;i>=0&&acc<left;i--){const r=Math.min(left-acc,a[i]-take[i]-add[i]);if(r>0){add[i]+=r;acc+=r}}for(let i=0;i<5;i++)take[i]+=add[i]}
  for(let i=0;i<5;i++){a[i]-=take[i];aw[i]+=take[i]}S.troops[u]=Math.max(0,(S.troops[u]||0)-n);S.away[u]=(S.away[u]||0)+n}
 save()}
/* يرجّع n من جنود u من awayT للمستويات (back=true يرجعون للمدينة، false ينشالون بس) */
function awayBack(u,n,back){S.awayT=S.awayT||{};const aw=S.awayT[u];if(!aw||n<=0)return;const sum=aw.reduce((x,y)=>x+y,0);if(!sum)return;n=Math.min(n,sum);const a=S.tiers[u]=S.tiers[u]||[0,0,0,0,0];
 const mv=[0,0,0,0,0];let acc=0;for(let i=0;i<5;i++){mv[i]=Math.floor(aw[i]*n/sum);acc+=mv[i]}for(let i=4;i>=0&&acc<n;i--){const r=Math.min(n-acc,aw[i]-mv[i]);if(r>0){mv[i]+=r;acc+=r}}
 for(let i=0;i<5;i++){aw[i]-=mv[i];if(back)a[i]+=mv[i]}}
function stA(k,n){S.st=S.st||{};S.st[k]=(S.st[k]||0)+(n==null?1:n)}
function returnHome(r){
 const cap=hosCap();let room=Math.max(0,cap-woundTot());const dead={};
 /* قتلى قليلين + جرحى للمستشفى، والجرحى الزايدين عن سعته يموتون */
 for(const u in r.sent){const d0=Math.min(r.sent[u],(r.died&&r.died[u])||0),w=Math.min(r.sent[u]-d0,r.wounded[u]||0),ok=r.sent[u]-w-d0;syncTiers();const aw0=((S.awayT||{})[u]||(S.tiers||{})[u]||[]).slice();awayBack(u,ok,true);awayBack(u,r.sent[u]-ok,false);S.troops[u]=(S.troops[u]||0)+ok;const inH=Math.min(w,room);room-=inH;wAdd(u,inH,aw0);dead[u]=d0+w-inH;if(S.away&&S.away[u])S.away[u]=Math.max(0,S.away[u]-r.sent[u])}
 for(const k in r.loot)S.res[k]=(S.res[k]||0)+r.loot[k];
 if(r.kind==='gat')qAdd('gat');else if(r.win&&!r.pal)qAdd('atk');
 try{if(r.kind==='gat')evAdd('gat',Object.values(r.loot||{}).reduce((a,b)=>a+(b||0),0)/1000);else if(r.win&&!r.kind&&!r.def&&!r.ral&&!r.pal)evAdd('barb',Math.max(1,r.lv|0))}catch(e){}
 if(r.kind==='bld'){if(S.away&&!Object.values(S.away).some(v=>v>0))S.away=null;hud();save();return dead}
 if(r.kind!=='gat'){if(!r.rein)stA(r.win?'win':'lose');if(r.kind==='city'||r.def)stA('kp',Math.round((r.kills||0)*20));/* ٢٦ ديسمبر: بطلبه — نقاط القتل من قلاع اللاعبين والقلاع الآلية بس، مو البرابرة */stA('dead',Object.values(dead).reduce((a,b)=>a+b,0))}
 if(S.away&&!Object.values(S.away).some(v=>v>0))S.away=null;S.reports.unshift({...r,dead,at:Date.now(),read:false});S.reports=S.reports.slice(0,30);hud();save();
 return dead;
}
/* ===== البناء ===== */
function render(){
 world.innerHTML=ground()+ardImg()+(CLR?'':surImg())+'<div id="blds"></div><div id="wks"></div>'+(CLR?'':domePlate())+'<div id="ov"></div>';
 if(CNT()){const sl=document.getElementById('ngslot');if(sl)sl.replaceWith(nightCanvas())}
 drawBlds();
}
function bEl(b,ghost){
 palmV=(b.id||0)%3; const d=T[b.t],n=d.n,a=art(b.t,b.lv,civ.roof,b),bx=X(b.i+n,b.j+n),by=Y(b.i+n,b.j+n);
 const e=document.createElement('div');e.className='bld'+(ghost?' gh':'')+(n>=8?' big':'');e.dataset.id=b.id;
 e.style.cssText=`left:${bx-a.W/2}px;top:${by-a.H}px;width:${a.W}px;height:${a.H}px;z-index:${(b.t==='road'||d.flr)&&!ghost?1:(ghost?Math.round((b.i+b.j+2*n)*10)+5000:(ZB[b.id]||Math.round((b.i+b.j+2*n)*10)))}`;
 const F=n*TH,cx=a.W/2,cy=a.H-F/2,ha=a.W/2*.92,hb=F/2*.92,hh=(d.h||24)+(d.r||10)+(b.t==='th'?40:0);
 const poly=`${cx-ha}px ${cy}px,${cx}px ${cy+hb}px,${cx+ha}px ${cy}px,${cx+ha}px ${cy-hh}px,${cx}px ${cy-hb-hh}px,${cx-ha}px ${cy-hh}px`;
 e.innerHTML=a.svg+`<div class="hit" style="left:0;top:0;width:${a.W}px;height:${a.H}px;clip-path:polygon(${poly})" data-b="${b.id}"></div>`;
 return e;
}
/* سقالات البناء: تطلع جنب المبنى وهو ينبني أو يترقى */
const SCF=[[420,402],[391,520],[324,520]];
function scafSync(){if(CLR)return;const L=$('blds');if(!L)return;const want=new Set();
 for(const b of S.blds){if(T[b.t].deco||b.t==='road'||!jobOf('b:'+b.id))continue;want.add('scf'+b.id);
  let e=document.getElementById('scf'+b.id);const n=T[b.t].n,k=n<=3?0:n<=5?1:2,[iw,ih]=SCF[k],w=k===0?n*TW*.55:k===1?n*TW*.5:n*TW*.3,h=w*ih/iw;
  if(!e){e=document.createElement('img');e.id='scf'+b.id;e.className='scf';e.src=`scf${k+1}.webp`;L.appendChild(e)}
  const gi=b.i+n*.18,gj=b.j+n-.15,x=X(gi,gj),y=Y(gi,gj);
  e.style.cssText=`position:absolute;pointer-events:none;left:${x-w*.5}px;top:${y-h*.97}px;width:${w}px;height:${h}px;z-index:${Math.round((b.i+b.j+2*n)*10)+1};filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))`}
 L.querySelectorAll('.scf').forEach(e=>{if(!want.has(e.id))e.remove()})}
/* مؤثرات اكتمال التطوير (كلها من تصميمه): وهج، لمعات، غبار، المبنى ينط، ورقم القوة يطير */
function upFx(b,dp){try{const L=$('blds');if(!L||!b)return;
 /* المؤثرات تنرسم فوق الشاشة (برا عالم المدينة الكبير) عشان ما تثقّل ذاكرة الجوال */
 const e=b!=='wall'&&L.querySelector(`.bld[data-id="${b.id}"]`);let r=e?e.getBoundingClientRect():null;
 if(!r||!r.width){const v=$('cvp')||document.body,q=v.getBoundingClientRect();r={left:q.left+q.width*.35,top:q.top+q.height*.3,width:q.width*.3,height:q.height*.3}}
 const hh=Math.max(90,Math.min(240,r.height*.8)),cx=r.left+r.width/2,cy=r.top+r.height*.45;
 /* نطة المبنى انشالت: تحريك مبنى داخل المدينة الكبيرة يثقّل ذاكرة الآيفون */
 let h='<img class="ug" src="fx_up_glow.webp" alt="">';
 for(let i=0;i<5;i++){const a=Math.random()*6.283,rr=.25+Math.random()*.45;h+=`<img class="us" src="fx_up_star.webp" alt="" style="left:${(Math.cos(a)*rr*hh).toFixed(0)}px;top:${(Math.sin(a)*rr*hh*.75).toFixed(0)}px;animation-delay:${(.1+i*.11).toFixed(2)}s;--s:${(.55+Math.random()*.6).toFixed(2)}">`}
 if(dp>0)h+=`<div class="upw" style="top:${(-hh*.6).toFixed(0)}px"><img class="pl" src="ui_pw_plate.webp" alt=""><span><img src="ic_power.webp" alt="">+${fmt(Math.round(dp))}</span></div>`;
 const box=document.createElement('div');box.className='upfx';box.style.cssText=`position:fixed;left:${cx.toFixed(0)}px;top:${cy.toFixed(0)}px;--h:${hh.toFixed(0)}px`;box.innerHTML=h;document.body.appendChild(box);setTimeout(()=>box.remove(),2600)}catch(er){}}
/* الطرق والممرات: ترسم مرة وحدة على صورة (كانفس) بدل نقشات SVG — النقشات تثقّل ذاكرة الآيفون وقت التكبير */
const flrIm={};const flrI=src=>flrIm[src]||(flrIm[src]=Object.assign(new Image(),{src,onload:()=>{try{drawBlds()}catch(e){}}}));
function flrCanvas(FL){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(const b of FL){const n=T[b.t].n;for(const [i,j] of [[b.i,b.j],[b.i+n,b.j],[b.i+n,b.j+n],[b.i,b.j+n]]){const x=X(i,j),y=Y(i,j);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}}
 x0=Math.floor(x0-2);y0=Math.floor(y0-2);x1=Math.ceil(x1+2);y1=Math.ceil(y1+2);const w=x1-x0,h=y1-y0,q=Math.min(1.5,Math.sqrt(3.5e6/(w*h)));
 const c=document.createElement('canvas');c.className='flrs';c.width=Math.max(1,Math.round(w*q));c.height=Math.max(1,Math.round(h*q));c.style.cssText=`position:absolute;left:${x0}px;top:${y0}px;width:${w}px;height:${h}px;z-index:1;pointer-events:none`;
 const g=c.getContext('2d'),C=4,k=C/512,P={};
 for(const b of FL){const n=T[b.t].n,src=T[b.t].flr,im=flrI(src);if(!im.complete||!im.naturalWidth)continue;
  if(!P[src]){P[src]=g.createPattern(im,'repeat');P[src].setTransform&&P[src].setTransform(new DOMMatrix([TW/2*k*q,TH/2*k*q,-TW/2*k*q,TH/2*k*q,(X(0,0)-x0)*q,(Y(0,0)-y0)*q]))}
  g.fillStyle=P[src];g.beginPath();[[b.i,b.j],[b.i+n,b.j],[b.i+n,b.j+n],[b.i,b.j+n]].forEach(([i,j],z)=>{const x=(X(i,j)-x0)*q,y=(Y(i,j)-y0)*q;z?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fill();g.strokeStyle=P[src];g.lineWidth=.8;g.stroke()}
 const s=sel&&sel!=='wall'&&FL.find(b=>b.id===sel.id);
 if(s){const n=T[s.t].n;g.strokeStyle='#ffe066';g.lineWidth=3*q;g.beginPath();[[s.i,s.j],[s.i+n,s.j],[s.i+n,s.j+n],[s.i,s.j+n]].forEach(([i,j],z)=>{const x=(X(i,j)-x0)*q,y=(Y(i,j)-y0)*q;z?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.stroke()}
 return c}
/* الضغط على قطعة طريق (ما لها عنصر خاص): نحسب الخانة */
function flrAt(e){return null;const w=toWorld(e.clientX,e.clientY),t=tileAt(w.x,w.y);for(let k=S.blds.length-1;k>=0;k--){const b=S.blds[k],d=T[b.t];if(!d.flr)continue;if(t.i>=b.i&&t.i<b.i+d.n&&t.j>=b.j&&t.j<b.j+d.n)return b}return null}
/* ترتيب الرسم: الشي اللي قدّام مبنى كبير (زي الفانوس جنب القاعة) لازم ينرسم فوقه حتى لو رقمه أصغر */
let ZB={};
function zOrder(){const L=S.blds.filter(b=>!T[b.t].flr&&b.t!=='road'),z={};
 for(const b of L)z[b.id]=Math.round((b.i+b.j+2*T[b.t].n)*10);
 const fr=(A,B)=>{const nA=T[A.t].n,nB=T[B.t].n;return (A.i>=B.i+nB||A.j>=B.j+nB)&&!(B.i>=A.i+nA||B.j>=A.j+nA)};
 for(let p=0;p<4;p++){let ch=0;for(const A of L)for(const B of L){if(A===B||z[A.id]>z[B.id])continue;
  const nA=T[A.t].n,nB=T[B.t].n;if(A.i-A.j>B.i-B.j+nB+nA||B.i-B.j>A.i-A.j+nA+nB)continue;
  if(fr(A,B)){z[A.id]=z[B.id]+1;ch=1}}if(!ch)break}
 ZB=z}
/* ٣٠ ديسمبر: مدينتي تحترق — شعلات من فيديوه فوق القلعة وكم مبنى (تنطفي مع S.bu) */
let FRT=0;function cityFire(){const w=document.getElementById('blds'),B=(S&&S.bu||0)>Date.now()&&w&&!CLR;let L=document.getElementById('cfire');if(!B){if(L)L.remove();return}
 if(!L||L.parentNode!==w.parentNode){if(L)L.remove();L=document.createElement('div');L.id='cfire';L.style.cssText='position:absolute;left:0;top:0;pointer-events:none;z-index:7000';w.parentNode.appendChild(L);
  const T0=S.blds.filter(b=>b.t==='th'),O=S.blds.filter(b=>/^(aca|trade|tav|sto|bar|farm|hos)$/.test(b.t)&&b.lv>0).slice(0,5),h=[];
  const add=(b,dx,dy,k)=>{const n=T[b.t].n,wd=n*TW*k;h.push([X(b.i+n/2,b.j+n/2)+dx*n*TW-wd/2,Y(b.i+n/2,b.j+n/2)+dy*n*TW-wd*247/212,wd])};
  for(const b of T0){add(b,-.2,-.02,.2);add(b,.2,-.04,.17);add(b,0,.05,.22);add(b,.04,-.2,.16)}for(const b of O){add(b,-.12,.03,.3);add(b,.15,.06,.24)}
  L.innerHTML=h.map(([x,y,wd])=>`<i style="position:absolute;left:${x}px;top:${y}px;width:${wd}px;height:${wd*247/212}px;background:url(fx_hareeq.webp?v=1) 0 0/600% 600%"></i>`).join('')}
 const t=performance.now()/1000;[...L.children].forEach((e,i)=>{const f=Math.floor(t*21+i*11)%36;e.style.backgroundPosition=`${f%6*20}% ${Math.floor(f/6)*20}%`})}
setInterval(()=>{try{const L=document.getElementById('cfire');if(S&&((S.bu||0)>Date.now()||L)&&!document.hidden&&(!L||!((S.bu||0)>Date.now())||cityVis()))cityFire()}catch(e){}},50);
function drawBlds(){if(CLR){const L=$('blds'),O=$('ov');if(L)L.innerHTML='';if(O)O.innerHTML='';return}ringSync();zOrder();
 const L=$('blds');if(!L)return;L.innerHTML='';
 const FL=[];
 for(const b of S.blds){if(T[b.t].deco&&(!SLT[b.t]||!SLT[b.t].some(([i,j])=>b.i===i&&b.j===j)))continue;/* الزينة الحرة القديمة مخفية: المدينة بأماكن ثابتة من تصميمه، والزينة محفوظة بالحساب */if(place&&place.mv===b)continue;if(T[b.t].flr){FL.push(b);continue}const e=bEl(b);if(sel&&sel!=='wall'&&sel.id===b.id)e.classList.add('sel');L.appendChild(e)}
 if(FL.length)L.appendChild(flrCanvas(FL));
 drawSlots(L);
 if(place){const e=bEl(place.b,1);e.id='ghost';if(!fits(place.b,place.mv))e.classList.add('bad');L.appendChild(e)}
 scafSync();overlay();
}
/* علامات البناء على الأماكن الفاضية: مفتوحة = مطرقة، مقفولة = قفل ومستوى القاعة المطلوب */
function drawSlots(L){let h='';const t=th();for(const k in SLT){const n=T[k].n,have=S.blds.filter(b=>b.t===k).length;
  sltFree(k).forEach(([i,j],x)=>{if(place&&place.b.t===k&&place.b.i===i&&place.b.j===j)return;const rq=sltReq(k,have+x),lk=rq>t,w=n*TW,g=n*TH,sz=Math.max(190,Math.min(330,w*.3));
   h+=`<div class="slt${lk?' lk':''}" data-sl="${k}" data-i="${i}" data-j="${j}" data-rq="${rq}" role="button" aria-label="${T[k].nm}" style="left:${X(i,j)-w/2}px;top:${Y(i,j)}px;width:${w}px;height:${g}px;z-index:${Math.round((i+j+n)*10)}">${T[k].deco?"":`<img class="slp" src="ct_pad2.webp" alt="" style="${CNT()?"filter:brightness(.55) saturate(.8) hue-rotate(12deg)":""}">`}<svg viewBox="0 0 ${w} ${g}" width="${w}" height="${g}"><polygon points="${w/2},${g*.06} ${w*.94},${g/2} ${w/2},${g*.94} ${w*.06},${g/2}"/></svg><i class="slh"></i><img src="${lk?'ic_lock.webp':'bt_build.webp'}" alt="" style="width:${lk?sz*.62:sz}px"><b>${T[k].nm}${lk?`<small>قاعة مستوى ${rq}</small>`:''}</b></div>`})}
 L.insertAdjacentHTML('beforeend',h)}
function anchor(b){
 if(b==='wall')return {x:srX(1288),y:srY(1170),top:srY(1085)};
 const n=T[b.t].n,a=art(b.t,b.lv,civ.roof);return {x:X(b.i+n,b.j+n),y:Y(b.i+n,b.j+n),top:Y(b.i+n,b.j+n)-a.H+(a.img?20:70)};
}
const ready=b=>{const d=T[b.t];return d.prod&&b.lv>0&&(b.st||0)>=Math.max(50,d.rate(b.lv)*.05)};
const woundTot=()=>Object.values(S.wounded||{}).reduce((a,b)=>a+(b||0),0);
const bubKey=()=>woundTot()+'|'+S.blds.map(b=>(ready(b)?'r':'')+(T[b.t].unit&&!jobOf('t:'+b.id)?'z':'')+(jobOf('b:'+b.id)?'j':'')).join(',');
function collect(id){const b=S.blds.find(x=>x.id===id);if(!b||!ready(b))return;const r=T[b.t].prod,n=Math.floor(b.st);S.res[r]+=n;qAdd('col');b.st=0;
 const A=anchor(b),f=document.createElement('div');f.className='plus';f.style.cssText=`left:${A.x}px;top:${A.top-10}px`;f.innerHTML=`${IC[r]}<b>+${fmt(n)}</b>`;$('ov').appendChild(f);setTimeout(()=>{f.remove();overlay()},900);hud();save()}
function overlay(){if(CLR)return;
 const O=$('ov');if(!O)return;let h='';
 for(const j of S.jobs){
  const b=j.bid==='wall'?'wall':S.blds.find(x=>x.id===j.bid);if(!b)continue;const A=anchor(b),left=Math.max(0,(j.end-Date.now())/1000),p=1-left/j.dur;
  const hb=alyCanHelp(j)?`<button class="hlpb" data-help="${j.key}" aria-label="اطلب مساعدة التحالف" style="transform:translateX(-50%) scale(${Math.min(1/cam.s,3)})"><img src="al_hand.webp" alt=""><b>مساعدة</b></button>`:'';
  h+=`<div class="job" style="left:${A.x}px;top:${A.top-40}px">${hb}<div class="jt">${j.kind==='train'?'تدريب':j.kind==='heal'?'علاج':j.kind==='res'?'بحث':'بناء'} ${tfmt(left)}${j.hlp?` · 🤝${j.hlp.n}/${j.hlp.max}`:''}</div><div class="jb"><i style="width:${Math.min(100,p*100)}%"></i></div></div>`;
 }
 const hJ=h;h='';
 /* فقاعات فوق المباني: مورد جاهز للجمع، ومبنى تدريب نايم */
 if(!place&&!sel){const sc=Math.min(1/cam.s,3);for(const b of S.blds){const d=T[b.t];if(jobOf('b:'+b.id)||(sel&&sel!=='wall'&&sel.id===b.id))continue;const A=anchor(b);
  if(ready(b))h+=`<div class="bw" style="left:${A.x}px;top:${A.top+4}px;transform:translate(-50%,-100%) scale(${sc})"><button class="bub" data-col="${b.id}" aria-label="اجمع">${IC[d.prod]}</button></div>`;
  else if(b.t==='hos'&&woundTot()>0&&!jobOf('h:'+b.id))h+=`<div class="bw" style="left:${A.x}px;top:${A.top+4}px;transform:translate(-50%,-100%) scale(${sc})"><button class="bub" data-heal="${b.id}" aria-label="علاج الجرحى">${IC.heal}</button></div>`;
  else if(d.unit&&b.lv>0&&!jobOf('t:'+b.id))h+=`<div class="bw" style="left:${A.x}px;top:${A.top+10}px;transform:translate(-50%,-100%) scale(${sc})"><div class="zz">Z<small>z</small></div><button class="tagb" data-rec="${b.id}">تجنيد</button></div>`;}}
 const hB=h;h='';
 if(sel&&!place){
  const A=anchor(sel),lv=sel==='wall'?S.wall:sel.lv,nm=sel==='wall'?T.wall.nm:T[sel.t].nm,k=sel==='wall'?'wall':sel.t,job=jobOf(sel==='wall'?'b:wall':'b:'+sel.id),tj=sel!=='wall'&&jobOf('t:'+sel.id);
  const sc=Math.min(1/cam.s,3);
  h+=`<div class="ribbonb" style="left:${A.x}px;top:${A.top-(S.jobs.length?50:10)}px;transform:translate(-50%,-100%) scale(${sc});transform-origin:50% 100%"><b>${nm}</b>${T[k].deco&&!T[k].up?'':`<small>مستوى ${lv}${lv>=MAXLV?' · أعلى مستوى':''}</small>`}</div>`;
  let btn=`<button class="hex" data-a="info" aria-label="معلومات">${IC.info}</button>`;
  if(job)btn+=`<button class="hex y" data-a="speed" aria-label="تسريع">${IC.fast}</button>`;
  else if(!T[k].deco||T[k].up)btn+=`<button class="hex g" data-a="up" aria-label="ترقية">${IC.up}</button>`;
  if(T[k].unit&&!job)btn+=`<button class="hex" data-a="${tj?'tspeed':'train'}" aria-label="تدريب">${tj?IC.fast:IC.train}</button>`;
  if(k==='aca'&&!job&&sel.lv>0)btn+=`<button class="hex y" data-a="acad" aria-label="الأبحاث"><span style="font-size:30px;line-height:1">📜</span></button>`;
  if(k==='tav'&&!job)btn+=`<button class="hex y" data-a="chest" aria-label="الصناديق"><img src="chest_k.webp" alt="" style="width:40px"></button>`;
   if(sel!=='wall'&&!place&&!SLT[k])btn+=`<button class="hex" data-a="move" aria-label="نقل"><img class="ic" src="i_move.webp" alt=""></button>`;
  if(sel!=='wall'&&T[k].deco&&!job)btn+=`<button class="hex r" data-a="del" aria-label="حذف"><span style="font-size:30px;line-height:1">🗑️</span></button>`;
  if(k==='hos')btn+=`<button class="hex" data-a="heal" aria-label="علاج">${IC.heal}</button>`;
  if(k==='trade'&&!job&&sel.lv>0)btn+=`<button class="hex y" data-a="trd" aria-label="دعم موارد"><img src="al_sup.webp" alt="" style="width:40px"></button>`;
  h+=`<div class="hexes" style="left:${A.x}px;top:${A.y+8}px;transform:translate(-50%,0) scale(${sc});transform-origin:50% 0">${btn}</div>`;
 }
 /* الفقاعات ما تنبني من جديد إلا لو تغيّرت — عشان حركتها ما تنعاد كل ثانية فتبان ترتجف */
 let J=O.querySelector(':scope>.ovj'),B=O.querySelector(':scope>.ovb'),Z=O.querySelector(':scope>.ovs');
 if(!J||!B||!Z){O.innerHTML='<div class="ovj"></div><div class="ovb"></div><div class="ovs"></div>';J=O.children[0];B=O.children[1];Z=O.children[2];O._b=null}
 if(J._h!==hJ){J.innerHTML=hJ;J._h=hJ}if(O._b!==hB){B.innerHTML=hB;O._b=hB}if(Z._h!==h){Z.innerHTML=h;Z._h=h}
}

/* ===== الكاميرا ===== */
function apply(){
 const r=vp.getBoundingClientRect(),sw=WW*cam.s,sh=WH*cam.s;
 cam.x=Math.min(0,Math.max(r.width-sw,cam.x));cam.y=Math.min(0,Math.max(r.height-sh,cam.y));
 world.style.transform=`translate(${cam.x}px,${cam.y}px) scale(${cam.s})`;
 root&&root.classList.toggle('far',cam.s<.3);
}
function center(wx,wy){const r=vp.getBoundingClientRect();cam.x=r.width/2-wx*cam.s;cam.y=r.height/2-wy*cam.s;apply()}
function toWorld(cx,cy){const r=vp.getBoundingClientRect();return {x:(cx-r.left-cam.x)/cam.s,y:(cy-r.top-cam.y)/cam.s}}
let zOut=0;
function goMap(){if(S.tut!=='done'){G.toast('كمّل الدرس أول');return}zOut=0;window.WMap.open(civ,th(),1440*WS*cam.s)}
function zoomAt(f,cx,cy){if(f<1&&cam.s<=minS()+1e-3)return;zOut=0;const w=toWorld(cx,cy),r=vp.getBoundingClientRect();cam.s=Math.min(1.6,Math.max(minS(),cam.s*f));cam.x=cx-r.left-w.x*cam.s;cam.y=cy-r.top-w.y*cam.s;apply();overlay()}
/* أقل زوم: السور كامل يبان بالشاشة بس ما نصغّر أكثر (التصغير الزايد يثقل الجوال ويطفّي اللعبة) */
/* أقصى تبعيد: السور ياخذ ٨٦٪ من عرض الشاشة أو ٩٣٪ من طولها (صورتك ١ ديسمبر) */
const SQWW=4000,minS=()=>{const w=vp.clientWidth,h=vp.clientHeight;return Math.max(w/WW,h/WH,Math.min(w*.86/SQWW,h*.93/(SQ.bot-SQ.top)))};
function tileAt(wx,wy){const u=(wx-OX)/(TW/2),v=(wy-OY)/(TH/2);return {i:(v+u)/2,j:(v-u)/2}}

function bindCam(){
 const pts=new Map();let start=null,moved=false,pinch=null,dragGhost=false;
 vp.addEventListener('pointerdown',e=>{
  vp.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:cam.s};return}
  start={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y};moved=false;
  dragGhost=!!(place&&!place.fx&&e.target.closest('#ghost .hit'));
 });
 vp.addEventListener('pointermove',e=>{
  if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);zoomAt(pinch.s*d/pinch.d/cam.s,(a.x+b.x)/2,(a.y+b.y)/2);return}
  if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;
  if(!moved&&Math.hypot(dx,dy)<7)return;moved=true;
  if(dragGhost){const w=toWorld(e.clientX,e.clientY),t=tileAt(w.x,w.y),n=T[place.b.t].n;const ni=Math.round(t.i-n/2),nj=Math.round(t.j-n/2);if(ni!==place.b.i||nj!==place.b.j){place.b.i=ni;place.b.j=nj;drawBlds()}return}
  vp.classList.add('drag');cam.x=start.cx+dx;cam.y=start.cy+dy;apply();
 });
 const up=e=>{
  pts.delete(e.pointerId);vp.classList.remove('drag');
  if(pinch){if(pts.size<2)pinch=null;start=null;return}
  if(start&&!moved)tap(e);start=null;dragGhost=false;
 };
 vp.addEventListener('pointerup',up);vp.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);pinch=null;start=null});
 vp.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.1:.9,e.clientX,e.clientY)},{passive:false});
}
function tap(e){
 const el=document.elementFromPoint(e.clientX,e.clientY);if(!el)return;
 const hx=el.closest('.hex');if(hx&&hx.dataset.a){act(hx.dataset.a);return}
 if(place){
  if(place.fx||el.closest('#ghost'))return;
  const w=toWorld(e.clientX,e.clientY),t=tileAt(w.x,w.y),n=T[place.b.t].n;place.b.i=Math.round(t.i-n/2);place.b.j=Math.round(t.j-n/2);drawBlds();return;
 }
 const hp=el.closest('[data-help]');if(hp){alyAsk(hp.dataset.help);return}
 const cb=el.closest('[data-col]');if(cb){collect(+cb.dataset.col);return}
 const hb=el.closest('[data-heal]');if(hb){sel=S.blds.find(x=>x.id==hb.dataset.heal);drawBlds();healWin();return}
 const rb=el.closest('[data-rec]');if(rb){sel=S.blds.find(x=>x.id==rb.dataset.rec);drawBlds();trainWin();return}
 let h=el.closest('.hit');if(!h&&el.closest('[data-wall]')){const u=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.classList&&x.classList.contains('hit'));if(u)h=u}
 if(h){const b=S.blds.find(x=>x.id==h.dataset.b);sel=(sel&&sel!=='wall'&&sel.id===b.id)?null:b;drawBlds();if(sel)tev('sel',b.t);return}
 {const fb=!el.closest('.bld')&&flrAt(e);if(fb){sel=(sel&&sel!=='wall'&&sel.id===fb.id)?null:fb;drawBlds();return}}
 if(el.closest('[data-wall]')){sel=sel==='wall'?null:'wall';drawBlds();if(sel){focusXY(srX(1288),srY(1060),500);tev('sel','wall')}return}
 {const q=el.closest('[data-sl]');if(q){const k=q.dataset.sl,rq=+q.dataset.rq;if(rq>th())return G.toast(`${T[k].nm}: ينفتح بقاعة مدينة مستوى ${rq}`);sel=null;pick(k,[+q.dataset.i,+q.dataset.j]);return}}
 if(sel){sel=null;drawBlds()}
}

/* ===== الأوامر ===== */
function act(a){
 const k=sel==='wall'?'wall':sel.t;
 if(a==='info')return infoWin(k);
 if(a==='move'&&sel!=='wall'){const b=sel;sel=null;place={b:{...b},mv:b};$('placebar').classList.add('on');root.classList.add('placing');$('ptxt').textContent='اسحب '+T[b.t].nm+' لمكانه الجديد';drawBlds();return}
 if(a==='up')return upWin();
 if(a==='speed'){const j=jobOf(sel==='wall'?'b:wall':'b:'+sel.id);return speed(j)}
 if(a==='tspeed'){const j=jobOf('t:'+sel.id),b=sel;return j&&speedWin(j,S.tut==='done'?()=>trainWin(b,j.ti,j.n):0)}
 if(a==='train')return trainWin();
 if(a==='acad')return acadWin();
 if(a==='chest')return chestWin();
  if(a==='heal')return healWin();
 if(a==='del'&&sel!=='wall')return delWin(sel);
 if(a==='trd')return tradeWin();
}
function speed(j){if(j)speedWin(j)}
/* حذف الزينة: تنشال من المدينة بدون ما ترجع الموارد */
function delWin(b){const d=T[b.t];
 win('حذف '+d.nm,`<div class="two"><div class="pic">${bigArt(b.t,b.lv)}</div><div><p class="desc">تبي تشيل «${d.nm}» من مدينتك؟ الموارد اللي صرفتها عليها ما ترجع.</p><div class="btns"><button class="bt blue" id="dNo">إلغاء</button><button class="bt gold" id="dYes">حذف 🗑️</button></div></div></div>`);
 $('dNo').onclick=closeWin;
 $('dYes').onclick=()=>{const i=S.blds.indexOf(b);if(i>=0)S.blds.splice(i,1);S.jobs=S.jobs.filter(j=>j.key!=='b:'+b.id);sel=null;closeWin();refresh();G.toast('انشالت '+d.nm)};
}
function win(title,body){
 const W=$('cwin');W.innerHTML=`<div class="box" role="dialog" aria-label="${title}"><div class="tt">${title}<button class="x" aria-label="إغلاق">✕</button></div><div class="bd">${body}</div></div>`;
 W.classList.add('on');W.querySelector('.x').onclick=closeWin;
}
function closeWin(){const W=$('cwin');W.classList.remove('on');if(W._home&&W.parentNode!==W._home){W._home.appendChild(W);W.style.zIndex=''}}
/* ٢١ ديسمبر: نافذة البريد تنفتح فوق الخريطة بعد (نفس بريد المدينة) */
function winOverMap(){const W=$('cwin');if(!W)return;if(!W._home)W._home=W.parentNode;if(W.parentNode!==document.body){const cs=getComputedStyle(W._home);for(const v of ['--c','--l','--d'])W.style.setProperty(v,cs.getPropertyValue(v));document.body.appendChild(W);W.style.zIndex='90'}}
/* سهم يبين إن فيه باقي تحت ويحتاج سحب */
setInterval(()=>{const W=$('cwin');if(!W||!W.classList.contains('on'))return;
 W.querySelectorAll('.ain,.bgrid,.qin').forEach(sc=>{const P=sc.parentElement;if(!P)return;let h=sc._scrh,f=sc._scrf;
  if(!h||!h.isConnected){if(getComputedStyle(P).position==='static')P.style.position='relative';f=document.createElement('i');f.className='scrf';h=document.createElement('button');h.className='scrh';h.setAttribute('aria-label','انزل تحت');h.textContent='⌄';
   h.onclick=()=>sc.scrollBy({top:sc.clientHeight*.7,behavior:'smooth'});sc.after(f,h);sc._scrh=h;sc._scrf=f}
  const more=sc.scrollHeight-sc.scrollTop-sc.clientHeight>12;h.classList.toggle('on',more);f.classList.toggle('on',more);
  if(more){const b=sc.offsetTop+sc.offsetHeight;h.style.top=(b-42)+'px';f.style.top=(b-34)+'px';f.style.left=sc.offsetLeft+'px';f.style.width=sc.offsetWidth+'px';f.style.right='auto';h.style.left=(sc.offsetLeft+sc.offsetWidth/2)+'px'}})},350);
function costHtml(c){return `<div class="cost">${Object.entries(c).map(([r,v])=>`<span class="${S.res[r]>=v?'':'no'}">${IC[r]}${fmt(v)}</span>`).join('')}</div>`}
function statRows(k,l,nx){const a=T[k].stats?T[k].stats(l):[],b=nx&&T[k].stats?T[k].stats(nx):null;
 const rows=a.map((r,i)=>{const v=r[1],w=b?b[i][1]:null,d=typeof v==='number'&&w!=null?w-v:null;return `<div><span>${r[0]}</span><b>${typeof v==='number'?fmt(v):v}${d?` <i>+${fmt(d)}</i>`:(w!=null&&w!==v?` <i>→ ${w}</i>`:'')}</b></div>`});
 if(T[k].pw)rows.push(`<div><span>القوة</span><b>${T[k].pw*l}${nx?` <i>+${T[k].pw}</i>`:''}</b></div>`);
 return `<div class="st">${rows.join('')}</div>`}
function infoWin(k){
 const l=k==='wall'?S.wall:sel.lv;
 win(T[k].nm,`<div class="two"><div class="pic">${k==='wall'?wallPic():bigArt(k,l)}</div><div><p class="desc">${T[k].ds}</p>${T[k].deco?'':`<p class="lvl">مستوى ${l}</p>${statRows(k,l)}`}${T[k].prod?`<p class="desc">الإنتاج ينضاف لمواردك تلقائياً.</p>`:''}</div></div>`);
}
function wallPic(){return `<img src="at_guard.webp" alt="">`}
/* ٣١ ديسمبر (طلبه): المباني مربوطة ببعض — القاعة ما تطلع للمستوى اللي بعده إلا لما كل المباني المفتوحة توصل مستواها (تبدأ من القاعة ٢ عشان الدرس) */
function thLag(l){if(l<2||l>=MAXLV)return [];const L=[];for(const [k,d] of Object.entries(T)){if(k==='th'||k==='wall'||d.deco||!d.max||(d.req||1)>l)continue;
  const B=S.blds.filter(b=>b.t===k);if(!B.length){L.push({k,lv:0});continue}/* المبنى المكرر (المزارع والمناشر): يكفي وحدة منه توصل */const top=B.reduce((a,b)=>b.lv>a.lv?b:a);if(top.lv<l)L.push({k,lv:top.lv,b:top})}return L.sort((a,b)=>a.lv-b.lv)}
/* ١ يناير (طلبه): صفحة الترقية تبقى مفتوحة بعد «فوري» و«ترقية» لين اللاعب يرجع بنفسه (بالدرس تقفل مثل قبل) */
let upT=0;
function upWin(){clearInterval(upT);
 const k=sel==='wall'?'wall':sel.t,l=k==='wall'?S.wall:sel.lv,nx=l+1,c=costUp(k,l),t=Math.max(1,Math.round(timeUp(k,l)*(1-bon('build')))),g=gemsFor(t);
 const need=k!=='th'&&l>=th()?`قاعة المدينة لازم تكون مستوى ${nx} أو أعلى`:(k==='th'&&l>=MAXLV?'وصلت أعلى مستوى':'')||(k==='th'&&thLag(l).length?`طوّر باقي المباني للمستوى ${l} أول`:'');
 const lag=k==='th'?thLag(l):[];
 if(l>=MAXLV){win(`${T[k].nm} — أعلى مستوى`,`<div class="two"><div class="pic">${k==='wall'?wallPic():bigArt(k,l)}</div><div>
  <p class="lvl">مستوى ${l} <span style="color:#ffd54a">· أعلى مستوى</span></p>${statRows(k,l)}<div class="need"><img class="tic lk" src="ic_lock.webp" alt=""> وصلت أعلى مستوى</div></div></div>`);return}
 const busy=builders()>=2,me=sel,J=jobOf('b:'+(sel==='wall'?'wall':sel.id));
 win(`ترقية ${T[k].nm} إلى المستوى ${nx}`,`<div class="two"><div class="pic">${k==='wall'?wallPic():bigArt(k,l)}</div><div>
  <p class="lvl">مستوى ${l} <span class="ar">⬅</span> ${nx}</p>${statRows(k,l,nx)}
  ${need?`<div class="need"><img class="tic lk" src="ic_lock.webp" alt=""> ${need}</div>`:''}${lag.length?`<div class="lagl">${lag.map((x,i)=>`<button class="lagb" data-lag="${i}"><span class="im">${bigArt(x.k,Math.max(1,x.lv))}</span><b>${T[x.k].nm}</b><small>${x.lv?`مستوى ${x.lv} من ${l}`:'غير مبني'}</small></button>`).join('')}</div>`:''}${busy&&!need&&!J?`<div class="need">البنّاؤون مشغولين (٢ من ٢)</div>`:''}
  ${J?`<div class="trjob" id="urun"><div class="spbar"><i></i><span></span></div><button class="bt blue" id="uSp">تسريع</button></div>`:costHtml(c)}
  <div class="btns" ${J?'hidden style="display:none"':''}><button class="bt gold" id="uNow" ${need?'disabled':''}>فوري<small>${IC.gem}${fmt(g+upMissG(c))}</small></button>
  <button class="bt blue" id="uGo" ${need||busy||!can(c)?'disabled':''}>ترقية<small>⌛ ${tfmt(t)}</small></button></div></div></div>`);
 document.querySelectorAll('.lagb').forEach(e=>e.onclick=()=>{const x=lag[+e.dataset.lag],d=T[x.k];closeWin();if(!x.b){goSlot(x.k);return}sel=x.b;focus(x.b.i+d.n/2,x.b.j+d.n/2);drawBlds()});
 const stay=()=>{if(S.tut!=='done')return closeWin();sel=me;upWin()};
 if(J){const mine=$('urun'),run=()=>{const l=Math.max(0,J.end-Date.now());mine.querySelector('i').style.width=Math.min(100,100*(1-l/1000/(J.dur||1)))+'%';mine.querySelector('span').textContent='باقي '+bttl(l)};run();
  $('uSp').onclick=()=>speedWin(J,stay);
  upT=setInterval(()=>{if($('urun')!==mine||!$('cwin').classList.contains('on'))return clearInterval(upT);if(!S.jobs.includes(J)){clearInterval(upT);return stay()}run()},500)}
 $('uGo').onclick=()=>{const dn=S.tut==='done';pay(c);startBuild(me,t);if(!dn)closeWin();tev('upgraded',k);if(dn)stay()};
 tev('upwin',k);
 $('uNow').onclick=()=>{const gg=g+upMissG(c);
  if(S.gems<gg)return G.toast('ما عندك جواهر كافية');
  S.gems-=gg;payInst(c);const pw0=power(),ub=sel;if(sel==='wall')S.wall++;else sel.lv++;const dn=S.tut==='done';if(!dn)closeWin();G.toast(`${T[k].nm} صار مستوى ${nx}`);refresh();upFx(ub,Math.max(0,power()-pw0));tev('upgraded',k);tev('built',k);if(dn)stay()};
}
/* فوري: الجواهر تغطي الوقت + الموارد الناقصة بس (قريب من رايز: الجوهرة = ٦٠٠ طعام أو خشب، ٤٥٠ حجر، ٢٤٠ ذهب) */
function upMissG(c){if(devOn())return 0;let m=0;for(const r in c)m+=Math.max(0,c[r]-(S.res[r]||0))/({stone:450,gold:240}[r]||600);return Math.ceil(m-1e-6)}
/* فوري: يخصم اللي عنده من الموارد، والناقص انحسب جواهر بـ upMissG */
function payInst(c){if(devOn())return;for(const r in c)S.res[r]=Math.max(0,(S.res[r]||0)-c[r])}
function startBuild(b,t){const bid=b==='wall'?'wall':b.id;S.jobs.push({key:'b:'+bid,kind:'build',bid,end:Date.now()+t*1000,dur:t});refresh()}
/* ٣٠ ديسمبر (طلبه): الصفحة تبقى مفتوحة بعد كل تدريب بنفس المستوى والعدد، ووقت التدريب يبان فيها مع زر تسريع */
let trT=0;
function trainWin(b0,ti0,n0){
 const b=b0&&b0.id?b0:sel,u=T[b.t].unit,U=UNITS[u],capOf=i=>Math.round(TCAP[i]*(1+bon('army')));syncTiers();let ti=0;for(let i=4;i>=0;i--)if(b.lv>=TIER[i].lv&&(!i||acLv('t'+(i+1)+'_'+u))){ti=i;break}let cap=capOf(ti),n=Math.min(cap,Math.floor(Math.min(S.res.food/U.cost.food,S.res.wood/U.cost.wood)));if(S.tut!=='done')n=Math.min(n,200);/* ٢٩ ديسمبر: بالدرس ما يصرف كل موارده */n=Math.max(1,n);if(ti0!=null){ti=ti0;cap=capOf(ti);n=Math.max(1,Math.min(cap,n0))}
 const fig=`<img id="tpic" src="p_${u}${ti?ti+1:''}.webp" alt="${U.nm}" style="max-width:100%;max-height:100%;object-fit:contain;display:block;margin:auto;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))">`;
 const body=()=>{const F=TIER[ti].f,c={food:Math.round(U.cost.food*n*F),wood:Math.round(U.cost.wood*n*F)},/* بالدرس يبقى الوقت القديم القصير */t=(S.tut!=='done'?U.t*F:TRT[ti])*n*(1-0.02*(b.lv-1))*(1-bon('trs')),g=gemsFor(t)+upMissG(c);return {c,t,g}};
 win(`تدريب ${U.nm}`,`<div class="two"><div class="pic" style="height:300px">${fig}</div><div>
  <div class="tiers" id="tiers">${TIER.map((T_,i)=>`<button class="tier ${i===ti?'on':''} ${b.lv<T_.lv||(i&&!acLv('t'+(i+1)+'_'+u))?'lk':''}" data-ti="${i}" aria-label="مستوى ${T_.r}">${T_.r}${b.lv<T_.lv?`<small>مستوى ${T_.lv}</small>`:i&&!acLv('t'+(i+1)+'_'+u)?'<small>بحث <img class="tic lk" src="ic_lock.webp" alt=""></small>':''}</button>`).join('')}</div><p class="desc" id="tinf"></p>
  <p class="lvl">${U.nm} <span id="tnm"></span> <small style="font-size:14px;opacity:.8">— عندك <span id="tow"></span></small></p><p class="desc">${U.ds}</p>
  <div class="slide"><button id="tm" aria-label="أقل">−</button><input type="range" id="tr" min="1" max="${cap}" value="${n}" aria-label="العدد"><button id="tp" aria-label="أكثر">+</button><output id="to">${n}</output></div>
  <div id="tc"></div><div class="trjob" id="trun" hidden><div class="spbar"><i></i><span></span></div><button class="bt blue" id="tSp">تسريع</button></div>
  <div class="btns" id="tbt"><button class="bt gold" id="tNow">فوري<small id="tg"></small></button><button class="bt blue" id="tGo">تدريب<small id="tt"></small></button></div></div></div>`);
 clearInterval(trT);const mine=$('trun'),job=()=>jobOf('t:'+b.id),run=()=>{const j=job(),on=!!j;mine.hidden=!on;$('tbt').hidden=on;$('tc').hidden=on;if(!on)return;const l=Math.max(0,j.end-Date.now());mine.querySelector('i').style.width=Math.min(100,100*(1-l/1000/(j.dur||1)))+'%';mine.querySelector('span').textContent=`تدريب ${fmt(j.n)} · ${bttl(l)}`};
 const upd=()=>{const {c,t,g}=body();$('tow').textContent=fmt(S.troops[u]);run();$('tpic').src=`p_${u}${ti?ti+1:''}.webp`;$('tnm').textContent=TIER[ti].r;$('tinf').innerHTML=`المستوى ${TIER[ti].r}: القوة ×${TIER[ti].f} · الدفعة لين ${fmt(cap)} · عندك منه ${fmt(S.tiers[u][ti])}`;document.querySelectorAll('#tiers .tier').forEach((e,i)=>e.classList.toggle('on',i===ti));$('to').textContent=n;$('tc').innerHTML=costHtml(c);$('tg').innerHTML=IC.gem+fmt(g);$('tt').innerHTML='⌛ '+tfmt(t);$('tGo').disabled=!can(c)};
 $('tr').oninput=e=>{n=+e.target.value;upd()};$('tiers').onclick=e=>{const x=e.target.closest('[data-ti]');if(!x)return;const i=+x.dataset.ti;if(b.lv<TIER[i].lv)return G.toast(`المستوى ${TIER[i].r} يفتح لما يوصل ${T[b.t].nm} مستوى ${TIER[i].lv}`);if(i&&!acLv('t'+(i+1)+'_'+u))return G.toast(`المستوى ${TIER[i].r} يحتاج بحث «${AK['t'+(i+1)+'_'+u].nm}» من الأكاديمية`);ti=i;cap=capOf(ti);n=Math.max(1,Math.min(n,cap));$('tr').max=cap;$('tr').value=n;upd()};
 $('tm').onclick=()=>{n=Math.max(1,n-1);$('tr').value=n;upd()};$('tp').onclick=()=>{n=Math.min(cap,n+1);$('tr').value=n;upd()};
 $('tGo').onclick=()=>{const {c,t}=body();pay(c);S.jobs.push({key:'t:'+b.id,kind:'train',bid:b.id,u,n,ti,end:Date.now()+t*1000,dur:t});if(S.tut!=='done')closeWin();save();refresh();tev('trained');if(S.tut==='done')upd()};
 $('tSp').onclick=()=>{const j=job();if(j)speedWin(j,()=>trainWin(b,ti,n))};
 $('tNow').onclick=()=>{const {c,g}=body();if(S.gems<g)return G.toast('ما عندك جواهر كافية');S.gems-=g;payInst(c);syncTiers();S.troops[u]+=n;S.tiers[u][ti]+=n;if(S.tut!=='done')closeWin();G.toast(`تدرّب ${n} من ${U.nm}`);save();refresh();tev('trained');if(S.tut==='done')upd()};
 upd();{let was=!!job();trT=setInterval(()=>{if($('trun')!==mine||!$('cwin').classList.contains('on'))return clearInterval(trT);const on=!!job();on===was?on&&run():upd();was=on},500)}tev('trainwin');
}

/* ===== قائمة البناء ===== */
let tabNow='eco';
/* ١ يناير (طلبه): أيقونة «البناء» انشالت — المباني بأماكن ثابتة، واللي ما انبنى له لوحة بمكانه. هذي تودّي الكاميرا لها */
function goSlot(k){const t=th(),op=q=>sltFree(q).filter((f,x)=>sltReq(q,S.blds.filter(b=>b.t===q).length+x)<=t),ks=k?[k]:Object.keys(SLT).sort((a,b)=>(T[a].deco?1:0)-(T[b].deco?1:0));
 for(const q of ks){const f=(k?sltFree(q):op(q))[0];if(f){sel=null;focus(f[0]+T[q].n/2,f[1]+T[q].n/2,450);drawBlds();return q}}
 G.toast('كل مبانيك مبنية — طوّرها من مكانها');return null}
function buildMenu(){
 const m=$('bmenu');m.classList.add('on');sel=null;drawBlds();
 const list=Object.entries(T).filter(([k,d])=>d.cat===tabNow&&(!d.deco||SLT[k]));
 const t=th();
 $('btabs').innerHTML=[['eco','اقتصادي'],['mil','عسكري'],['dec','زينة']].map(([k,n])=>`<button class="tab ${k===tabNow?'on':''}" data-tab="${k}">${IC[k]}${n}${k!=='dec'&&bNew(k)?`<i class="tbdg">${bNew(k)}</i>`:''}</button>`).join('');
 $('bcards').innerHTML=list.map(([k,d])=>{
  const lk=(d.req||1)>t,have=S.blds.filter(b=>b.t===k).length,mx=d.max(t),full=have>=mx,c={...d.base};
  return `<button class="cardb ${lk?'lk':''} ${!lk&&full?'full':''}" data-k="${k}">${!lk&&!full&&d.cat!=='dec'?`<i class="tbdg cbdg">${mx-have}</i>`:''}<div class="im">${bigArt(k,1)}</div><h4>${d.nm}</h4><p>${d.ds}</p>
  <div class="ft">${lk?`رقِّ قاعة المدينة للمستوى ${d.req} للفتح!`:`<div class="cs">${Object.entries(c).map(([r,v])=>`<span style="color:${S.res[r]>=v?'#fff':'#ff9a9a'}">${IC[r]}${fmt(v)}</span>`).join('')}</div><div class="row"><span>مبني ${have}/${mx}</span><span>⌛ ${tfmt(2)}</span></div>`}</div></button>`}).join('');
 tev('menu');
}
function pick(k,at){if(CLR){$('bmenu').classList.remove('on');return G.toast('المدينة قيد إعادة الترتيب')}
 const d=T[k],t=th();if((d.req||1)>t)return G.toast(`افتحه بقاعة مدينة مستوى ${d.req}`);
 if(S.blds.filter(b=>b.t===k).length>=d.max(t))return G.toast('وصلت الحد لهذا المبنى، رقِّ قاعة المدينة');
 if(!can(d.base))return G.toast('مواردك ما تكفي');
 if(!d.deco&&builders()>=2)return G.toast('البنّاؤون مشغولين، انتظر أو سرّع');
 $('bmenu').classList.remove('on');
 if(SLT[k]){const f=at||sltFree(k)[0];if(!f)return G.toast('كل أماكن هذا المبنى مبنية');place={b:{id:++S.nid,t:k,i:f[0],j:f[1],lv:1},fx:1};$('placebar').classList.add('on');root.classList.add('placing');$('ptxt').innerHTML=`<b>بناء ${d.nm}</b>${costHtml(d.base)}`;focus(f[0]+d.n/2,f[1]+d.n/2,450);drawBlds();tev('pick');return}
 const r=vp.getBoundingClientRect(),c=toWorld(r.left+r.width/2,r.top+r.height/2),tl=tileAt(c.x,c.y);
 const b={id:++S.nid,t:k,i:Math.round(tl.i-d.n/2),j:Math.round(tl.j-d.n/2),lv:1};
 const sp=freeSpot(b);if(sp){b.i=sp.i;b.j=sp.j}
 place={b};$('placebar').classList.add('on');root.classList.add('placing');$('ptxt').textContent='اسحب '+d.nm+' لمكانه';drawBlds();tev('pick');
}
function occTh(b,t){const n=T[b.t].n,m=T[t.t].n;return b.i<t.i+m&&t.i<b.i+n&&b.j<t.j+m&&t.j<b.j+n}
function occ(b,skip){const n=T[b.t].n,fl=!!T[b.t].flr;for(const o of S.blds){if(o===skip||!!T[o.t].flr!==fl)continue;const m=T[o.t].n;if(b.i<o.i+m&&o.i<b.i+n&&b.j<o.j+m&&o.j<b.j+n)return true}return false}
function fits(b,skip){const n=T[b.t].n;if(SLT[b.t]&&SLT[b.t].some(([i,j])=>b.i===i&&b.j===j))return !S.blds.some(o=>o!==skip&&o!==b&&o.t===b.t&&o.i===b.i&&o.j===b.j);if(onSlot(b))return false;if(GROVES.some(([a0,a1,b0,b1])=>b.i<a1&&b.i+n>a0&&b.j<b1&&b.j+n>b0))return false;for(let a=b.i;a<b.i+n;a++)for(let c=b.j;c<b.j+n;c++)if(!okT(a,c))return false;return !occ(b,skip)}
function fixAll(){for(const b of [...S.blds]){const k=S.blds.indexOf(b);S.blds.splice(k,1);if(!fits(b)){const sp=freeSpot({...b,i:Math.round(N/2-T[b.t].n/2),j:Math.round(N/2-T[b.t].n/2)})||freeSpot(b);if(sp){b.i=sp.i;b.j=sp.j}}S.blds.splice(k,0,b)}}
function freeSpot(b){const n=T[b.t].n;for(let r=0;r<N;r++)for(let di=-r;di<=r;di++)for(let dj=-r;dj<=r;dj++){if(Math.max(Math.abs(di),Math.abs(dj))!==r)continue;const c={...b,i:b.i+di,j:b.j+dj};if(fits(c))return c}return null}
function confirmPlace(){
 const b=place.b,d=T[b.t];if(place.mv){const m=place.mv;if(!fits(b,m))return G.toast('المكان مو مناسب');m.i=b.i;m.j=b.j;place=null;$('placebar').classList.remove('on');root.classList.remove('placing');sel=m;save();try{window.CloudSave&&CloudSave.push()}catch(e){}refresh();G.toast('تم النقل');return}
 if(!fits(b))return G.toast('المكان مو مناسب');
 if(!can(d.base))return G.toast('مواردك ما تكفي');
 pay(d.base);
 if(d.deco){b.lv=1;S.blds.push(b)}else{b.lv=0;S.blds.push(b);S.jobs.push({key:'b:'+b.id,kind:'build',bid:b.id,end:Date.now()+2000,dur:2,isNew:1})}
 if(d.flr&&can(d.base)&&S.blds.filter(x=>x.t===b.t).length<d.max(th())){const nb={id:++S.nid,t:b.t,i:b.i+d.n,j:b.j,lv:1};if(!fits(nb)){nb.i=b.i;nb.j=b.j+d.n}place={b:nb};save();refresh();drawBlds();$('ptxt').textContent='حط القطعة الجاية، أو ✕ إذا خلصت';return}
 place=null;$('placebar').classList.remove('on');root.classList.remove('placing');sel=b;refresh();tev('placed');
}
/* لو قفل اللعبة وهو ينقل مبنى والمكان مناسب، ينحفظ النقل */
function autoKeep(){try{if(place&&place.mv&&S&&fits(place.b,place.mv)){const m=place.mv;m.i=place.b.i;m.j=place.b.j;save();window.CloudSave&&CloudSave.push()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){autoKeep();if(S)save()}});window.addEventListener('pagehide',()=>{autoKeep();if(S)save()});
function cancelPlace(){place=null;$('placebar').classList.remove('on');root.classList.remove('placing');drawBlds()}


/* ===== الحانة والصناديق ===== */
const HEROES={
 fr:{nm:'لوسيان',civ:'fr',rar:'أسطوري',st:5,tag:'فارس الريشة الزرقا',bio:'يهتم بشنبه مثل ما يهتم برمحه، بس وقت الحرب ما يوقف قدامه أحد.'},
 es:{nm:'كارمن',civ:'es',rar:'أسطوري',st:5,tag:'درع الشمس',bio:'ترسها يحمي رجالها كلهم، ونظرة منها تكفي توقف العدو.'},
 mn:{nm:'تيمور',civ:'mn',rar:'أسطوري',st:5,tag:'صيّاد السهوب',bio:'يضحك وهو يصيب الهدف من آخر السهل، وسهامه ما تخلص.'},
 ar:{nm:'سيف',civ:'ar',rar:'أسطوري',st:5,tag:'فارس الصحراء',bio:'ما يتراجع قدام أحد، سيفه يلمع قبل الشمس وخيله أول من يوصل.'},
 vk:{nm:'أولاف',civ:'vk',rar:'أسطوري',st:5,tag:'عملاق الشمال',bio:'قلبه طيب وفأسه ثقيل، والبرابرة يهربون لما يشوفون لحيته.'},
 joan:{nm:'إيلودي',civ:'fr',rar:'نادر',st:4,tag:'بنت الراية',bio:'أقصر وحدة في الجيش وصوتها أعلاهم، ووين ما راحت رايتها يلحقها المشاة.'},
 roland:{nm:'باستيان',civ:'fr',rar:'أسطوري',st:5,tag:'صاحب البوق',bio:'نفخة وحدة من بوقه تطيّر الأعداء، والفرسان يعرفون إنها إشارة الهجوم.'},
 diego:{nm:'غونزالو',civ:'es',rar:'نادر',st:4,tag:'الجدار',bio:'شال باب القلعة وصار ترسه، والأسهم مغروزة فيه وما همّه.'},
 ramon:{nm:'دون بيدرو',civ:'es',rar:'أسطوري',st:5,tag:'الثعلب العجوز',bio:'يشوف المعركة رقعة شطرنج، وكل جندي عنده في مكانه الصح.'},
 batu:{nm:'غانزو',civ:'mn',rar:'أسطوري',st:5,tag:'ثلاث أسهم',bio:'ليش سهم واحد إذا تقدر ترمي ثلاثة؟ وكلها مولعة نار.'},
 subutai:{nm:'بولات',civ:'mn',rar:'عادي',st:3,tag:'ذئب السهوب',bio:'ما يتكلم كثير، بس إذا هجم رجع محمّل بالغنائم.'},
 othman:{nm:'فارس',civ:'ar',rar:'عادي',st:3,tag:'الصقّار',bio:'صقره يشوف الهدف وسهمه يوصله، ويرجع دايم بالغنائم.'},
 bjorn:{nm:'ثورغان',civ:'vk',rar:'عادي',st:3,tag:'الحدّاد المجنون',bio:'شايل منجنيقه على ظهره، ويضحك كل ما طاح سور.'},
 khawla:{nm:'ريم',civ:'ar',rar:'نادر',st:4,tag:'عاصفة الرمل',bio:'ما يبان منها إلا عيونها، والرمل يدور وين ما مشت.'},
 lagertha:{nm:'فريدا',civ:'vk',rar:'أسطوري',st:5,tag:'قلب الثلج',bio:'فأسها من جليد ما يذوب، وترسها ما ينكسر.'},
 khutulun:{nm:'سارنا',civ:'mn',rar:'نادر',st:4,tag:'أميرة الريح',bio:'تسمع أجراس ضفايرها قبل ما تشوفها، وبعدها يفوت الأوان.'},
 isabella:{nm:'فالنتينا',civ:'es',rar:'أسطوري',st:5,tag:'الملكة الأسد',bio:'ملكة تقود فرسانها بنفسها، وزئير أسودها يسبقها للمعركة.'}
};
/* ===== تطوير القادة: ٥ مستويات، السعة تبدأ ١٠ آلاف وتوصل لحد كل قائد، والمهارة تقوى ===== */
/* ٢٧ ديسمبر (وافق): المهارة الأساسية عند ٥ نجوم — أسطوري ٤٠٪، نادر ٣٠٪، عادي ٢٠٪ */
/* ١ يناير (طلبه): أولاف ودون بيدرو دفاعيين (مشاة، شارة الدرع)، ودون بيدرو صار أسطوري */
const HD={fr:{cap:350000,sk:[['cav',.12,.40]],t:l=>`قوة الفرسان +${l.cav}٪`},
 es:{cap:400000,sk:[['inf',.12,.40],['wd',.10,.30]],t:l=>`قوة المشاة +${l.inf}٪ · الجرحى أقل ${l.wd}٪`},
 mn:{cap:300000,sk:[['arc',.12,.40]],t:l=>`قوة الرماة +${l.arc}٪`},
 ar:{cap:380000,sk:[['cav',.12,.40],['lt',.10,.30]],t:l=>`قوة الفرسان +${l.cav}٪ · الغنائم +${l.lt}٪`},
 vk:{cap:250000,sk:[['inf',.12,.40]],t:l=>`قوة المشاة +${l.inf}٪`},
 joan:{cap:220000,sk:[['inf',.10,.30],['wd',.05,.15]],t:l=>`قوة المشاة +${l.inf}٪ · الجرحى أقل ${l.wd}٪`},
 roland:{cap:260000,sk:[['cav',.12,.40]],t:l=>`قوة الفرسان +${l.cav}٪`},
 diego:{cap:400000,sk:[['inf',.10,.30],['wd',.10,.30]],t:l=>`قوة المشاة +${l.inf}٪ · الجرحى أقل ${l.wd}٪`},
 ramon:{cap:330000,sk:[['inf',.12,.40]],t:l=>`قوة المشاة +${l.inf}٪`},
 batu:{cap:320000,sk:[['arc',.12,.40]],t:l=>`قوة الرماة +${l.arc}٪`},
 subutai:{cap:300000,sk:[['cav',.08,.20],['lt',.08,.20]],t:l=>`قوة الفرسان +${l.cav}٪ · الغنائم +${l.lt}٪`},
 othman:{cap:280000,sk:[['arc',.08,.20],['lt',.08,.20]],t:l=>`قوة الرماة +${l.arc}٪ · الغنائم +${l.lt}٪`},
 bjorn:{cap:240000,sk:[['sie',.08,.20],['bar',.08,.20]],t:l=>`قوة المجانيق +${l.sie}٪ · ضد البرابرة +${l.bar}٪`},
 khawla:{cap:300000,sk:[['inf',.10,.30]],t:l=>`قوة المشاة +${l.inf}٪`},
 lagertha:{cap:280000,sk:[['inf',.12,.40],['wd',.08,.20]],t:l=>`قوة المشاة +${l.inf}٪ · الجرحى أقل ${l.wd}٪`},
 khutulun:{cap:300000,sk:[['cav',.10,.30],['arc',.08,.25]],t:l=>`قوة الفرسان +${l.cav}٪ · قوة الرماة +${l.arc}٪`},
 isabella:{cap:350000,sk:[['cav',.12,.40]],t:l=>`قوة الفرسان +${l.cav}٪`}};
/* ٢٧ ديسمبر (وافق): إذا طلع قائد من الصندوق الذهبي — عادي ٦٠٪، نادر ٣٠٪، أسطوري ١٠٪، من كل القادة اللي ما عنده (لو خلصت فئة تتوزع نسبتها على الباقي) */
/* ٢٧ ديسمبر (قراره): فئات الصندوق كلها ٥٥ عادي / ٣٥ نادر / ١٠ أسطوري — القادة والشارات والعتاد */
const HRW={'عادي':.55,'نادر':.35,'أسطوري':.10};
/* فرصة القائد الجديد داخل فئته: ما عنده أحد من الفئة = أكيد، عنده الكل = شارات بس، غير كذا GHERO */
const heroNew=r=>{const L=Object.keys(HEROES).filter(k=>HEROES[k].rar===r),o=L.filter(k=>S.heroes.includes(k)).length;return !o?1:o===L.length?0:GHERO};
/* يرجع {h:قائد جديد} أو {k:قائد عنده تجيه شارات} — الفئة أول، ثم قائد أو شارات من نفس الفئة */
function rollHero(){let x=Math.random(),r='عادي';for(const q of ['أسطوري','نادر']){if(x<HRW[q]){r=q;break}x-=HRW[q]}
 const nw=Math.random()<heroNew(r),L=Object.keys(HEROES).filter(k=>HEROES[k].rar===r&&S.heroes.includes(k)!==nw),k=L[Math.floor(Math.random()*L.length)];return nw?{h:k}:{k}}
/* قائد البداية: اللي اختاره اللاعب من الصندوق (S.hero0)، والحسابات القديمة قائد حضارتها */
const lead0=()=>(S&&S.hero0&&HEROES[S.hero0])?S.hero0:civ.id;
function team(){S.team=(S.team||[]).filter(k=>S.heroes.includes(k)&&HEROES[k]);if(!S.team.length&&S.heroes.includes(lead0()))S.team=[lead0()];return S.team}
/* ١٧ ديسمبر: مهارات القادة ٢–٥ (وافق عليها) — المهارة ن تنفتح لما نجوم القائد ≥ ن */
/* ٢٤ ديسمبر (طلبه): ما فيه بطل عنده طاقتين نفس النوع */const HSK2={fr:[['تاج الإمبراطور','all'],['جواد الحرب','spd'],['درع الفرنجة','wd'],['مجد الإمبراطورية','cap']],ar:[['سيف العدل','all'],['خيل العرب','spd'],['صبر الصحراء','wd'],['هيبة السلطان','cap']],es:[['السور الصامد','cap'],['سيف تيزونا','all'],['حصن قشتالة','lt'],['لا يُهزم','bar']],mn:[['قوس الخان','all'],['خيول السهوب','spd'],['جعبة لا تنتهي','wd'],['إمبراطورية الريح','cap']],vk:[['فأس الشمال','bar'],['سفينة التنين','spd'],['ترس الخشب','wd'],['كنوز البحار','lt']],joan:[['راية الأمل','cap'],['درع النور','bar'],['صرخة الشجاعة','all'],['العزيمة','spd']],roland:[['سيف دوراندال','all'],['البوق العاجي','spd'],['الهجوم الكاسح','bar'],['وفاء الفارس','wd']],diego:[['الجبل الحديدي','cap'],['رمح الحارس','all'],['رجعة سالمة','spd'],['الصف الأول','bar']],ramon:[['خطة المعركة','bar'],['الأوامر الحكيمة','spd'],['الحديد المطروق','wd'],['ولاء الجنود','cap']],batu:[['سهم النار','all'],['حفيد الخانات','cap'],['الغارة السريعة','spd'],['الرماة الخيالة','wd']],subutai:[['ذئب السهوب','all'],['لا يتعب','spd'],['مطاردة البرابرة','bar'],['الكمين','wd']],othman:[['صقر الصحراء','bar'],['سهم لا يخطئ','all'],['قافلة الصحراء','cap'],['رمال سريعة','spd']],bjorn:[['ورشة الحدّاد','cap'],['خطوات العملاق','spd'],['الجلد الحديدي','wd'],['صرخة الحرب','all']],khawla:[['اللثام الأسود','wd'],['سيف الفارسة','all'],['اقتحام الصفوف','bar'],['تبعها المشاة','cap']],lagertha:[['ترس الشمال','cap'],['الفأس السريع','spd'],['عاصفة الثلج','all'],['درع العائلة','bar']],khutulun:[['لا تُغلب','wd'],['سهم الأميرة','all'],['سرعة الخيل','spd'],['عين الصقر','bar']],isabella:[['تاج قشتالة','cap'],['فرسان الملكة','all'],['توحيد الممالك','wd'],['ذهب العالم الجديد','lt']]};
const SK2V={cav:.05,inf:.05,arc:.05,sie:.05,all:.05,wd:.06,lt:.10,bar:.10,spd:.10,cap:.05},SK2T={cav:'قوة الفرسان',inf:'قوة المشاة',arc:'قوة الرماة',sie:'قوة المجانيق',all:'قوة كل الجيش',wd:'الجرحى أقل',lt:'الغنائم',bar:'ضد البرابرة',spd:'سرعة المسير',cap:'سعة الجيش'};
const HCAPF=[0,.15,.35,.6,1],HUP=[[10,30000],[20,90000],[40,250000],[80,600000]];
/* ٣١ ديسمبر (أرقامه): سعة الجيش حسب فئة القائد [بداية ★١، الأقصى عند ٥ نجوم ومستوى ٦٠ ومهاراته كاملة]. زيادة العتاد والأبحاث تنضاف فوقها */
const HCPR={'أسطوري':[20000,575000],'نادر':[15000,340000],'عادي':[10000,234000]};
for(const k in HD)HD[k].cap=HCPR[HEROES[k].rar][1]/(1+59*.004)/(1+((HSK2[k]||[]).some(q=>q[1]==='cap')?SK2V.cap:0));
const hLv=k=>Math.min(5,Math.max(1,(S.hlv||{})[k]||1));
function heroStat(k){const D=HD[k];if(!D)return {cap:10000,v:{},txt:''};const l=hLv(k),f=(l-1)/4,v={},pct={};
 for(const [n,a,b] of D.sk){v[n]=a+(b-a)*f;pct[n]=Math.round(v[n]*100)}
 const sk2=(HSK2[k]||[]).map(([nm,e],i)=>({nm,e,v:SK2V[e],on:l>=i+2,st:i+2,t:`${SK2T[e]} ${e==='wd'?'':'+'}${Math.round(SK2V[e]*100)}٪`}));
 for(const q of sk2)if(q.on)v[q.e]=(v[q.e]||0)+q.v;if(v.wd)v.wd=Math.min(.6,v.wd);
 const LL=S&&S.hxp?hLvl(k).l:1;return {lv:l,cap:Math.round((HCPR[HEROES[k].rar][0]+(D.cap-HCPR[HEROES[k].rar][0])*HCAPF[l-1])*(1+(S?bon('cmd'):0))*(1+(LL-1)*.004)*(1+(v.cap||0))/1000)*1000,max:D.cap,v,txt:D.t(pct),nm:HEROES[k].nm,sk2}}
function heroImg(k){return HEROES[k]?`<img src="lead_${HX(k)}.webp" alt="">`:`<div class="hsil">؟</div>`}
/* ===== صفحة القائد (نفس رايز) ===== */
const HMAXL=st=>10+st*10; /* أقصى مستوى حسب النجوم: ★١=٢٠ … ★٥=٦٠ */
const hXpNeed=l=>Math.round(200*Math.pow(l,1.6));
const BOOK_XP=1000;
function hLvl(k){S.hxp=S.hxp||{};let xp=S.hxp[k]|0,l=1;const mx=HMAXL(hLv(k));while(l<mx&&xp>=hXpNeed(l)){xp-=hXpNeed(l);l++}return {l,xp:l>=mx?0:xp,need:l>=mx?0:hXpNeed(l),mx}}
function hXpTo(k,mx){let t=0;for(let l=1;l<mx;l++)t+=hXpNeed(l);return t}
const hPow=k=>{const st=hLv(k),L=hLvl(k).l;return Math.round(st*4200+L*L*38+L*900)};
let hSel=null,hTab='info',hGrid=1,hSort='pw';
/* ١٣ ديسمبر: صفحة القادة مثل وايت آوت — بطاقات صغيرة جنب بعض، تضغط وحدة يفتح القائد */
/* صور البطاقات الموحّدة (نفس مكان الوجه وحجمه) — أي قائد جديد نسوي له hc_ */
const HCARD=['ar','batu','joan','bjorn','fr','es','mn','vk','roland','diego','ramon','subutai','othman','khawla','lagertha','khutulun','isabella'];
/* ٢٤ ديسمبر (طلبه): أسطوري برتقالي، نادر أحمر، عادي أخضر فاتح — لون وفئة بس، القوة ما تغيرت */
const HRAR={'أسطوري':'lg','نادر':'rr','عادي':'cm'};
const HTYP={cav:'at_atk_cav',inf:'at_atk_inf',arc:'at_atk_arc',sie:'at_atk_sie'};
/* شارة نوع الجيش فوق يمين البطاقة: درع صغير برسمة بيضا */
const HTG={inf:'<path d="M9 7.5h12v7.5c0 4-3 6.3-6 7.7-3-1.400-6-3.7-6-7.7zm3 3v4.8c0 2 1.5 3.2 3 4.100v-8.900z" fill-rule="evenodd"/>',arc:'<path d="M9 6.5c8 .3 13.2 5.5 13.5 13.5l-2.3-1.2c-.7-5-5-9.3-10-10zM8 22l9.5-9.5-2.2-.3 5.7-3.2-3.2 5.7-.3-2.2L9.5 23.5z"/>',cav:'<path d="M9 22.5c0-3 1.2-5 3-6.5l-3.2.6L7.3 14l5.2-5.3L13 6l2.5 2c4.5.6 7 4.3 7 9.2v5.3z"/>',sie:'<circle cx="10.5" cy="20.5" r="2.5"/><circle cx="19.5" cy="20.5" r="2.5"/><path d="M8 16h14v2.3H8zM13 15.5l6.5-8 2 1.5-5 6.5z"/>',all:'<path d="M15 6l2.5 5.600 6 .6-4.5 4 1.3 6L15 19l-5.3 3.2 1.3-6-4.5-4 6-.6z"/>'};
const hTg=k=>{const t=(HD[k]&&HD[k].sk[0][0]);return `<svg class="hgt" viewBox="0 0 30 32" aria-hidden="true"><path d="M3 2h24a1.5 1.5 0 0 1 1.5 1.5V20c0 6-7 9-13.5 11C8.5 29 1.5 26 1.5 20V3.5A1.5 1.5 0 0 1 3 2z" fill="#4b55b8" stroke="#1d2150" stroke-width="2"/><path d="M4 4h22v7H4z" fill="#8f98ee" opacity=".55"/><g fill="#fff">${HTG[t]||HTG.all}</g></svg>`};
const HST='<svg viewBox="0 0 24 24"><path d="M12 1.8l3.100 6.7 7.3.8-5.400 5 1.5 7.2L12 17.900l-6.5 3.600L7 14.3l-5.400-5 7.3-.8z"/></svg>';
function heroGrid(){const W=$('cwin'),G0=W.querySelector('.hgrid'),gsc=G0?G0.scrollTop:0;S.hlv=S.hlv||{};S.hsh=S.hsh||{};S.hxp=S.hxp||{};
 const own=k=>S.heroes.includes(k),TM=team(),bk=(S.items||{}).book|0;
 const canUp=k=>{const sl=hLv(k);return own(k)&&sl<5&&(S.hsh[k]||0)>=HUP[sl-1][0]&&S.res.gold>=HUP[sl-1][1]},canXp=k=>{const L=hLvl(k);return own(k)&&bk>0&&L.l<L.mx};
 const key={pw:k=>hPow(k),lv:k=>hLvl(k).l*10+hLv(k),st:k=>hLv(k)*1000+hLvl(k).l,rr:k=>({lg:3,rr:2,cm:1})[HRAR[HEROES[k].rar]]*1e9+hPow(k)}[hSort]||(k=>hPow(k));
 const ks=Object.keys(HEROES),rk=k=>({lg:3,rr:2,cm:1})[HRAR[HEROES[k].rar]],O=ks.filter(own).sort((a,b)=>key(b)-key(a)),L=ks.filter(k=>!own(k)).sort((a,b)=>rk(b)-rk(a));
 const card=k=>{const H=HEROES[k],o=own(k),sl=o?hLv(k):0;
  return `<button class="hgc ${HRAR[H.rar]||'lg'} ${o?'':'lk'}" data-hg="${k}" aria-label="${H.nm}، ${H.rar}"><span class="hgf"><img class="hgi" src="hc_${HX(k)}.webp" alt="" loading="lazy">${hTg(k)}<span class="hgb">${o?`<b>${canXp(k)?'<i class="hgu"><img src="it_book.webp" alt=""></i>':''}المستوى <span>${hLvl(k).l}</span></b>`:`<b><img class="tic lk" src="ic_lock.webp" alt=""> مقفل</b>`}<span class="hgs">${[1,2,3,4,5].map(q=>`<i class="${q<=sl?'on':''}">${HST}</i>`).join('')}</span></span></span>${canUp(k)?'<i class="hgd"></i>':''}</button>`};
 const op=(v,n)=>`<option value="${v}" ${hSort===v?'selected':''}>${n}</option>`,xk=O.find(canXp)||O[0];
 W.innerHTML=`<div class="abox hbox hgbox" role="dialog" aria-label="الأبطال"><div class="ahead"><button class="ax" aria-label="رجوع">✕</button><b>الأبطال</b><select class="hgsort" id="hgSort" aria-label="الترتيب">${op('pw','القوة')+op('lv','المستوى')+op('st','النجوم')+op('rr','الفئة')}</select></div>
 <div class="hgrid">${[...O,...L].map(card).join('')}</div>
 <div class="hgfoot"><button id="hgTrn">معسكر التدريبات${xk&&canXp(xk)?'<i class="hgd"></i>':''}</button><button id="hgTav">تجنيد البطل${((S.items||{}).gkey|0)>0?'<i class="hgd"></i>':''}</button></div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;W.querySelector('.hgrid').scrollTop=gsc;
 $('hgSort').onchange=e=>{hSort=e.target.value;heroGrid()};$('hgTav').onclick=()=>{closeWin();chestWin()};
 /* المعسكر = لوحة رفع المستوى بالكتب (موجودة من أول) على أقوى بطل يقدر يترقى */
 $('hgTrn').onclick=()=>{if(!xk)return;hTab='xp';heroesWin(0,xk)};
 W.querySelectorAll('[data-hg]').forEach(b=>b.onclick=()=>{hTab='info';heroesWin(0,b.dataset.hg)});}
/* صورة كل طاقة (من صور اللعبة) */
const SKIC={cav:'at_atk_cav.webp',inf:'at_atk_inf.webp',arc:'at_atk_arc.webp',sie:'at_atk_sie.webp',all:'at_army.webp',wd:'at_heal.webp',lt:'at_load.webp',bar:'ic_axe.webp',spd:'ic_speed.webp',cap:'at_great.webp'};let hSk=0;
/* شرح بسيط لكل طاقة */
const SKX={cav:'الخيّالة في جيشه يضربون أقوى',inf:'المشاة في جيشه يضربون أقوى',arc:'الرماة في جيشه يضربون أقوى',sie:'المجانيق في جيشه تضرب أقوى',all:'كل جنود جيشه يضربون أقوى، من أي نوع',wd:'ينجرح عدد أقل من جنودك في المعركة',lt:'ترجع بموارد أكثر لما تفوز',bar:'يضرب أقوى لما تهاجم البرابرة',spd:'جيشه يوصل أسرع على الخريطة',cap:'يقدر يمشي معه جنود أكثر'};
function heroesWin(keep,sel){S.hlv=S.hlv||{};S.hsh=S.hsh||{};S.hxp=S.hxp||{};
 if(sel)hGrid=0;else if(!keep)hGrid=1;if(hGrid)return heroGrid();
 const W=$('cwin');
 const TM=team(),own=k=>S.heroes.includes(k);
 if(sel)hSel=sel;if(!hSel||!HEROES[hSel])hSel=lead0();
 const k=hSel,H=HEROES[k],o=own(k),st=heroStat(k),sl=hLv(k),LV=hLvl(k),up=HUP[sl-1],sh=S.hsh[k]||0,books=S.items.book|0,inT=TM.includes(k);
 let act='';
 if(!o)act=`<p class="hlk2"><img class="tic lk" src="ic_lock.webp" alt=""> هذا البطل يطلع من الصندوق الذهبي في الحانة</p><button class="abt big" data-ha="tav">روح للحانة</button>`;
 else act=`<div class="hbtns"><button class="abt ${inT?'gr':''}" data-ha="team">${inT?'✓ بالحرب':'حطه بالحرب'}</button><button class="abt" data-ha="xp">${hTab==='xp'?'رجوع للطاقات':'ترقية المستوى'}</button><button class="abt" data-ha="star">${hTab==='star'?'رجوع للطاقات':'ترقية النجوم'}</button></div>`;
 let pane='';
 if(o&&hTab==='xp'){const need=LV.l>=LV.mx?0:Math.ceil((hXpTo(k,LV.mx)-(S.hxp[k]|0))/BOOK_XP);
  pane=`<div class="hpane"><b>رفع مستوى ${H.nm}</b><p>كل كتاب خبرة يعطي ${fmt(BOOK_XP)} خبرة. أقصى مستوى الحين ${LV.mx} (يزيد مع النجوم).</p>
  <div class="hbk"><img src="it_book.webp" alt=""><span>عندك: <b>${fmt(books)}</b></span></div>
  ${LV.l>=LV.mx?`<p class="hmx2">وصل أقصى مستوى لنجومه — طوّر النجوم عشان يكمل</p>`:`<div class="hbtns"><button class="abt" data-ha="b1" ${books?'':'disabled'}>استخدم ١</button><button class="abt" data-ha="b10" ${books>=2?'':'disabled'}>استخدم ${Math.min(10,books,need)}</button><button class="abt" data-ha="bmax" ${books?'':'disabled'}>للأقصى (${fmt(Math.min(books,need))})</button></div>`}</div>`}
 if(o&&hTab==='star')pane=`<div class="hpane"><b>نجوم ${H.nm}</b>${sl>=5?'<p class="hmx2">⭐ وصل أعلى نجوم</p>':`<p>النجمة الجاية تفتح أقصى مستوى ${HMAXL(sl+1)} وتقوّي مهارته وسعة جيشه.</p><div class="hbk"><span>الشارات: <b>${sh}/${up[0]}</b></span><span>${IC.gold}<b>${fmt(up[1])}</b></span></div><button class="abt big" data-ha="sup">تطوير النجوم</button>`}</div>`;
 /* ٢٤ ديسمبر (طلبه): بدون شريط الوجوه، والطاقات مربعات بصور — تضغط وحدة يطلع شرحها */
 const SK=[{nm:'الطاقة الأساسية',e:HD[k].sk[0][0],x:HD[k].sk.map(q=>SKX[q[0]]).join('، و'),t:st.txt,on:o,st:1},...(st.sk2||[]).map(q=>({...q,x:SKX[q.e],on:o&&q.on}))];if(sel||hSk>=SK.length)hSk=0;
 const skd=()=>{const q=SK[hSk];return `<div class="hkd ${q.on?'':'off'}"><b>${q.nm}</b><strong>${q.t}</strong><span>${q.x}</span><small>${q.on?(hSk?'✓ مفتوحة وشغالة':sl<5?'✓ شغالة، وتقوى مع كل نجمة':'✓ شغالة على أعلى قوة'):!o?'تشتغل بعد ما تحصل على البطل':`🔒 تنفتح لما يوصل البطل ${q.st} نجوم`}</small></div>`};
 W.innerHTML=`<div class="abox hbox hpg ${HRAR[H.rar]||'lg'}" role="dialog" aria-label="${H.nm}"><div class="ahead"><button class="ax" aria-label="رجوع لكل الأبطال">✕</button><b>${H.nm}</b></div>
<div class="hstage">
 <div class="hfig ${o?'':'lk'}"><img src="lead_${HX(k)}.webp" alt="${H.nm}"></div>
 <div class="htop"><span class="hrr">${H.rar}</span><small>${H.tag}</small></div>
 <div class="hst5">${[1,2,3,4,5].map(q=>`<i class="${o&&q<=sl?'on':''}">${HST}</i>`).join('')}</div>
</div>
<div class="ain hinfo">
 ${o?`<div class="hlv"><span>المستوى <b>${LV.l}</b>/${LV.mx}</span><div class="hxb"><i style="width:${LV.need?Math.round(100*LV.xp/LV.need):100}%"></i><em>${LV.need?fmt(LV.xp)+' / '+fmt(LV.need):'أقصى مستوى'}</em></div></div>`:''}
 <div class="h2t"><div><img src="ic_power.webp" alt=""><span>القوة<b>${o?fmt(hPow(k)):'—'}</b></span></div><div><img src="at_great.webp" alt=""><span>سعة الجيش<b>${fmt(st.cap)}</b></span></div></div>
 ${pane||`<div class="hks"><h4>طاقات ${H.nm}<small>اضغط على أي وحدة تعرف فايدتها</small></h4><div class="hkr">${SK.map((q,n)=>`<button class="${n===hSk?'sel':''} ${q.on?'':'off'}" data-sk="${n}" aria-label="${q.nm}"><img src="${SKIC[q.e]||'at_army.webp'}" alt="">${q.on?'':`<i>🔒${o?`<u>${q.st}★</u>`:''}</i>`}</button>`).join('')}</div><div id="hkd">${skd()}</div></div><p class="hbio">${H.bio}</p>`}
 <div class="hac">${act}</div>
</div></div>`;
 const toGrid=()=>{hGrid=1;heroGrid()};W.classList.add('on');W.querySelector('.ax').onclick=toGrid;
 W.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{hSk=+b.dataset.sk;W.querySelectorAll('[data-sk]').forEach(x=>x.classList.toggle('sel',x===b));$('hkd').innerHTML=skd()});
 W.querySelectorAll('[data-ha]').forEach(b=>b.onclick=()=>{const a=b.dataset.ha;
  if(a==='tav'){closeWin();return chestWin()}
  if(a==='team'){const T=team();if(T.includes(k)){if(T.length<=1)return G.toast('لازم يكون عندك بطل واحد على الأقل');S.team=T.filter(x=>x!==k)}else{if(T.length>=4)return G.toast('القائمة فيها ٤ قادة، شيل واحد أول');S.team=[...T,k]}save();return heroesWin(1)}
  if(a==='xp'||a==='star'){hTab=hTab===a?'info':a;heroesWin(1);return}
  if(a==='sup'){if((S.hsh[k]||0)<up[0])return G.toast(`تحتاج ${up[0]} شارة لـ${H.nm}، تطلع من الصندوق الذهبي`);if(S.res.gold<up[1])return G.toast('ذهبك ما يكفي');
   S.hsh[k]-=up[0];S.res.gold-=up[1];S.hlv[k]=sl+1;save();hud();G.toast(`تطوّر ${H.nm} لـ${sl+1} نجوم ⭐`);return heroesWin(1)}
  if(a[0]==='b'){const need=Math.ceil((hXpTo(k,LV.mx)-(S.hxp[k]|0))/BOOK_XP);let n=a==='b1'?1:a==='b10'?Math.min(10,need):need;n=Math.min(n,S.items.book|0);if(n<1)return;
   const l0=LV.l;S.items.book-=n;S.hxp[k]=Math.min(hXpTo(k,LV.mx),(S.hxp[k]|0)+n*Math.round(BOOK_XP*(1+bon('hxp'))));save();const l1=hLvl(k).l;G.toast(l1>l0?`${H.nm} وصل مستوى ${l1} 🎉`:`+${fmt(n*BOOK_XP)} خبرة`);heroesWin(1);}})}

const today=()=>new Date().toISOString().slice(0,10);
/* الصندوق الذهبي: يفتح بمفتاح أو بالجواهر، وفرصة القائد قليلة والشارات قليلة عشان التطوير ياخذ وقت */
const GCH=400,GHERO=.20;/* ٢٧ ديسمبر (وافق): فرصة طلوع قائد ٨٪←٢٠٪ */
/* نسب جوائز الصندوق (شرط أبل، وافق ٢٧ ديسمبر) — تنحسب من نفس أرقام الفتح فلا تختلف عنها */
function oddsWin(){const pc=v=>+(v*100).toFixed(1)+'٪',row=(n,v)=>`<div class="gsr"><span>${n}</span><b>${pc(v)}</b></div>`,first=!S.heroes.includes(lead0());
 const T=['عادي','نادر','أسطوري'],A=first?[row('القائد '+HEROES[lead0()].nm+' (أول صندوق)',1)]:T.map(r=>{const v=HRW[r],n=heroNew(r);return row(r,v)+`<small>${[n?`قائد جديد ${pc(v*n)}`:'',n<1?`شارات قائد عندك ${pc(v*(1-n))}`:''].filter(Boolean).join(' · ')}</small>`});
 if(!first)A.push('<small class="od2">عدد الشارات: 2 إلى 4 (85٪) أو 5 إلى 8 (15٪).</small>');
 win('نسب الجوائز',`<div class="odds"><p>هذي نسب كل صندوق ذهبي تفتحه.</p>
 <section><h5>القادة والشارات</h5>${A.join('')}</section>
 <section><h5>العتاد</h5>${[...GRC].reverse().map(([t,p])=>row(GRT[t].nm,p)).join('')}${row('بدون عتاد',GR0)}<small>القطعة وحدة من 6 بنفس الفرصة: خوذة، درع، قفاز، قلادة، حزام، حذاء.</small></section>
 <section><h5>مع كل صندوق</h5>${row('كتاب خبرة ×5',1)}${row('طعام 20 إلى 50 ألف',1)}${row('خشب 20 إلى 50 ألف',1)}${row('تسريع 15 دقيقة ×2 (نوع عشوائي)',1)}<small>لو طلع لك قائد جديد تجيك معه تسريعين 15 دقيقة زيادة.</small></section></div><button class="bt blue" id="cBk" style="width:100%;margin-top:12px">رجوع للصندوق</button>`);$('cBk').onclick=()=>chestWin()}
function chestWin(){
 const keys=S.items.gkey||0;
 win('الحانة',`<div class="chests one">
  <div class="cbox g"><img src="chest_k.webp" alt="الصندوق الذهبي"><h4>الصندوق الذهبي</h4><p>فرصة قائد أسطوري وعتاد + موارد وتسريعات</p>
   <div class="gbtns"><button class="bt blue" id="cGoldK" ${keys?'':'disabled'}>بالمفتاح<small>${IC.gkey} ${keys}</small></button><button class="bt gold" id="cGold">بالجواهر<small>${IC.gem}${fmt(GCH)}</small></button></div><button class="cods" id="cOds">نسب الجوائز</button></div>
 </div><button class="bt blue" id="cHero" style="width:100%;margin-top:12px">⭐ القادة وتطويرهم</button>`);
 $('cHero').onclick=()=>heroesWin();$('cOds').onclick=oddsWin;
 /* ٢٧ ديسمبر: انحذف الصندوق الفضي (طلبه)، وموارده وتسريعاته صارت زيادة مع كل فتحة للذهبي */
 /* ٢٧ ديسمبر (طلبه): صور التسريعات والكتاب من العناصر بدل رموز الجوال */
 const itIc=id=>`<img class="ic itc" src="${itInfo(id).img}" alt="">`;
 const gBonus=()=>{const L=['food','wood'].map(r=>{const v=(20+Math.floor(Math.random()*7)*5)*1000;S.res[r]=(S.res[r]||0)+v;return [IC[r],fmt(v)]}),id='sp_'+SPKD[Math.floor(Math.random()*SPKD.length)][0]+'15';itAdd(id,2);const g=grRoll();if(g)itAdd(g,1);return [...L,[itIc(id),itNm(id)+' ×2'],...(g?[[itIc(g),itNm(g)]]:[])]};
 /* القائد ينحفظ قبل المشهد عشان ما يضيع لو قفل اللعبة */
 const openGold=()=>{const B=gBonus();const R=S.heroes.includes(lead0())?rollHero():{h:lead0()},h=R.h;
  if(h){S.items.book=(S.items.book||0)+5;itAdd('sp_g15',2);S.heroes.push(h);if(team().length<4&&!S.team.includes(h))S.team.push(h);save();hud();
   const show=()=>{closeWin();heroCard(h,[[itIc('book'),'كتاب خبرة ×5'],[itIc('sp_g15'),'تسريع ١٥ دقيقة ×2'],...B])};return window.Sandooq&&Sandooq.has(HX(h))?Sandooq.hero(HX(h),show):chestFx('g',show)}
  chestFx('g',()=>openGold0(B,R.k))},openGold0=(B,k)=>{
  if(k){const n=Math.random()<.85?2+Math.floor(Math.random()*3):5+Math.floor(Math.random()*4);S.hsh=S.hsh||{};S.hsh[k]=(S.hsh[k]||0)+n;S.items.book=(S.items.book||0)+5;save();hud();return reward('الصندوق الذهبي','chest_k.webp',[['<img class="ic itc" src="it_shard.webp" alt="">',`شارات ${HEROES[k].nm} ×${n}`],[itIc('book'),'كتاب خبرة ×5'],...B])}
  S.items.book=(S.items.book||0)+10;itAdd('sp_g15',3);save();reward('الصندوق الذهبي','chest_k.webp',[[itIc('book'),'كتاب خبرة ×10'],[itIc('sp_g15'),'تسريع ١٥ دقيقة ×3'],...B])};
 /* ٣٠ ديسمبر (طلبه): يحدد كم مفتاح يستخدم — كل الصناديق تنفتح مرة وحدة بنفس نسب الفتحة الوحدة، والجوائز مجموعة */
 const openMany=n=>{n=Math.min(n|0,S.items.gkey|0);if(n<1)return;if(n===1){S.items.gkey--;openGold();raGift(1,'فتح صندوق ذهبي');return}
  S.items.gkey-=n;const M=new Map(),nh=[],add=(k,ic,nm,v,o)=>{const e=M.get(k)||{ic,nm,v:0,o};e.v+=v;M.set(k,e)},it=(id,v,o)=>{itAdd(id,v);add(id,itIc(id),itNm(id),v,o)};
  for(let q=0;q<n;q++){for(const r of ['food','wood']){const v=(20+Math.floor(Math.random()*7)*5)*1000;S.res[r]=(S.res[r]||0)+v;add(r,IC[r],r,v,6)}
   it('sp_'+SPKD[Math.floor(Math.random()*SPKD.length)][0]+'15',2,5);{const g=grRoll();if(g)it(g,1,/_l$/.test(g)?1:/_r$/.test(g)?2:3)}
   const X=S.heroes.includes(lead0())?rollHero():{h:lead0()};
   if(X.h){it('book',5,4);it('sp_g15',2,5);S.heroes.push(X.h);if(team().length<4&&!S.team.includes(X.h))S.team.push(X.h);nh.push(X.h)}
   else if(X.k){const c=Math.random()<.85?2+Math.floor(Math.random()*3):5+Math.floor(Math.random()*4);S.hsh=S.hsh||{};S.hsh[X.k]=(S.hsh[X.k]||0)+c;add('h_'+X.k,'<img class="ic itc" src="it_shard.webp" alt="">','شارات '+HEROES[X.k].nm,c,0);it('book',5,4)}
   else{it('book',10,4);it('sp_g15',3,5)}}
  save();hud();for(let q=0;q<Math.min(20,n);q++)setTimeout(()=>raGift(1,'فتح صندوق ذهبي'),q*400);
  const L=[...nh.map(h=>[`<img class="ic itc" src="lf_${HX(h)}.webp" alt="">`,'قائد جديد: '+HEROES[h].nm]),...[...M.entries()].sort((a,b)=>a[1].o-b[1].o||b[1].v-a[1].v).map(([k,e])=>k==='food'||k==='wood'?[e.ic,fmt(e.v)]:[e.ic,`${e.nm} ×${fmt(e.v)}`])];
  const sum=()=>{reward(`فتحت ${n} صندوق`,'chest_k.webp',L);const w=document.querySelector('#cwin .rwd');if(w)w.classList.add('many')},next=i=>i<nh.length?(closeWin(),heroCard(nh[i],[],()=>next(i+1))):sum();
  chestFx('g',()=>next(0))};
 const keyQty=()=>{const mx=S.items.gkey|0,W=$('cwin');W.querySelectorAll('.shq').forEach(e=>e.remove());let n=Math.min(10,mx);const d=document.createElement('div');d.className='shq kq';
  d.innerHTML=`<div class="shqb" role="dialog" aria-label="كم مفتاح تستخدم"><button class="ax shqx" aria-label="إغلاق">✕</button><b class="shqn">كم مفتاح تستخدم؟</b><p class="shqp">${IC.gkey} عندك ${fmt(mx)}</p>
  <div class="kqc">${[1,10,20].map(v=>`<button data-n="${v}" ${v>mx?'disabled':''}>${v}</button>`).join('')}<button data-n="${mx}">الكل<small>${fmt(mx)}</small></button></div>
  <div class="slide"><button class="qm" aria-label="أقل">−</button><input type="range" class="qr" min="1" max="${mx}" value="${n}" aria-label="العدد"><button class="qp" aria-label="أكثر">+</button><output class="qo">${n}</output></div>
  <button class="bt gold qb"></button></div>`;(W.querySelector('.chests')||W).closest('.wbox,.ain,#cwin').appendChild(d);
  const q=x=>d.querySelector(x),up=()=>{q('.qr').value=n;q('.qo').textContent=n;q('.qb').textContent=n===1?'افتح صندوق واحد':`افتح ${n} ${n<11?'صناديق':'صندوق'}`;d.querySelectorAll('.kqc button').forEach(b=>b.classList.toggle('on',+b.dataset.n===n))};
  q('.qr').oninput=()=>{n=+q('.qr').value;up()};q('.qm').onclick=()=>{n=Math.max(1,n-1);up()};q('.qp').onclick=()=>{n=Math.min(mx,n+1);up()};d.querySelectorAll('.kqc button').forEach(b=>b.onclick=()=>{n=+b.dataset.n;up()});
  const cl=()=>d.remove();q('.shqx').onclick=cl;d.onclick=e=>{if(e.target===d)cl()};q('.qb').onclick=()=>{cl();openMany(n)};up()};
 $('cGoldK').onclick=()=>{const k=S.items.gkey|0;if(k<1)return G.toast('ما عندك مفاتيح ذهبية، تحصلها من المهام');k===1||S.tut!=='done'||!S.heroes.includes(lead0())?openMany(1):keyQty()};
 $('cGold').onclick=()=>{if(S.gems<GCH)return G.toast('ما عندك جواهر كافية');S.gems-=GCH;openGold();raGift(1,'فتح صندوق ذهبي')};
 tev('chestwin');setTimeout(()=>{cfxImg('g');cfxImg('gg')},300)
}
/* ٢١ ديسمبر: فتح الصناديق بفيديو من تصميمه (شيت إطارات بخلفية شفافة) + لمعة خلف الجوائز */
/* ٢٧ ديسمبر (وافق): الصندوق الذهبي صار صندوق الكريستال (fx_start: ٦٤ إطار ٣٦٠×٣٢٠) */
const CFX={s:'fx_chest_s.webp?v=1',g:'fx_start.webp?v=1',gs:'fx_glow_s.webp?v=1',gg:'fx_glow_g.webp?v=1'},CFXI={};
function cfxImg(k){if(!CFXI[k]){const i=new Image();i.decoding='async';i.src=CFX[k];CFXI[k]=i}return CFXI[k]}
const CSP={s:{n:84,fs:220,fps:16},g:{n:64,fs:360,fh:320,cols:8,fps:14}},CSO=14;/* ٢٧ ديسمبر: الجوائز تطلع أول ما ينفتح الغطاء (إطار ١٤)، والصندوق يكمل حركته وهي طالعة */
function sheetPlay(cv,im,{n,fs,fh=fs,cols=10,fps=14,loop=null,onEnd=null,from=0}){const x=cv.getContext('2d');let t0=0,dead=false,last=-1;
 const f=t=>{if(dead||!cv.isConnected)return;if(!t0)t0=t;let i=from+Math.floor((t-t0)/1000*fps);
  if(i>=n){if(loop){i=loop[0]+(i-loop[0])%(loop[1]-loop[0])}else{dead=true;onEnd&&onEnd();return}}
  if(i!==last&&im.complete&&im.naturalWidth){last=i;x.clearRect(0,0,cv.width,cv.height);x.drawImage(im,(i%cols)*fs,Math.floor(i/cols)*fh,fs,fh,0,0,cv.width,cv.height)}
  requestAnimationFrame(f)};requestAnimationFrame(f);return ()=>{dead=true}}
function chestFx(k,cb){const im=cfxImg(k),o=document.createElement('div');o.className='cfx';o.innerHTML=(k==='g'?'<canvas width="720" height="640" style="height:auto"></canvas>':'<canvas width="440" height="440"></canvas>')+'<small>اضغط للتخطي</small>';document.body.appendChild(o);
 let done=false;const fin=()=>{if(done)return;done=true;stop&&stop();o.classList.add('out');setTimeout(()=>o.remove(),250);cb()};
 let stop=null;const go=()=>{stop=sheetPlay(o.querySelector('canvas'),im,{...CSP[k],...(k==='g'?{n:CSO}:{}),onEnd:fin})};
 if(im.complete&&im.naturalWidth)go();else{im.onload=go;im.onerror=fin;setTimeout(()=>{if(!stop)fin()},4000)}
 o.onclick=fin}
function reward(t,img,list){
 const gk=/chest_k/.test(img)?'gg':/chest_s/.test(img)?'gs':null;
 win(t,`<div class="rwd">${gk?'<div class="rglow"><canvas width="400" height="400"></canvas>':''}<img src="${img}" alt="">${gk?'</div>':''}<h4>حصلت على</h4><div class="rlist">${list.map(([i,x])=>`<span>${i.startsWith('<svg')?i:`<b>${i}</b>`}${x}</span>`).join('')}</div><button class="bt blue" id="rOk">تم</button></div>`);
 $('rOk').onclick=()=>{closeWin();chestWin()};
 if(gk){const cv=document.querySelector('#cwin .rglow canvas');if(cv)sheetPlay(cv,cfxImg(gk),{n:60,fs:200,fps:12,loop:[24,60]});
  /* الصندوق مفتوح (آخر إطار من الفيديو) بدل الصورة المقفولة */const ck=gk==='gg'?'g':'s',im=cfxImg(ck),pi=document.querySelector('#cwin .rglow img');
  const put=()=>{if(!pi||!pi.isConnected||!im.naturalWidth)return;const c=document.createElement('canvas');if(ck==='g'){c.width=360;c.height=320;c.className='rck g';pi.replaceWith(c);sheetPlay(c,im,{...CSP.g,from:CSO});return}c.width=c.height=300;{const fs=220,i=83;c.getContext('2d').drawImage(im,(i%10)*fs+30,Math.floor(i/10)*fs+42,160,160,0,0,300,300)}c.className='rck';pi.replaceWith(c)};
  if(im.complete)put();else im.addEventListener('load',put,{once:true})}
}
function heroCard(k,extra,cb){
 const H=HEROES[k],C=G.CIVS.find(c=>c.id===H.civ);
 const el=document.createElement('div');el.className='hcard';el.style.setProperty('--c',C.c);el.style.setProperty('--d',C.d);
 el.innerHTML=`<div class="rays"></div><div class="hin">
  <div class="hl">${heroImg(k)}</div>
  <div class="hr"><div class="hrar">${'★'.repeat(H.st)}<span>${H.rar}</span></div><h2>${H.nm}</h2><div class="htag">${H.tag}</div>
   <p>${H.bio}</p><div class="rlist">${extra.map(([i,x])=>`<span><b>${i}</b>${x}</span>`).join('')}</div>
   <button class="ok" id="hOk">تم</button></div></div>`;
 root.appendChild(el);
 el.querySelector('#hOk').onclick=()=>{el.remove();tev('herook');cb&&cb()};
}

/* ===== المهام: رئيسية (وحدة ورا الثانية) + يومية تتجدد كل يوم ===== */
IC.gkey='<img class="ic" src="key_g.webp" alt="مفتاح ذهبي">';IC.skey='<img class="ic" src="key_s.webp" alt="مفتاح فضي">';
/* [المفتاح، الاسم، العدد، الجايزة] — الجايزة: موارد + gem + gkey/skey */
const QD=[['col','اجمع موارد من مبانيك',3,{food:20000,wood:20000}],['train','درّب جنود',2,{food:30000,wood:15000}],['up','رقّي مبنى',1,{stone:15000,gold:5000}],['atk','انتصر على البرابرة',3,{gold:10000,gem:30}],['gat','اجمع موارد من الخريطة',1,{wood:30000,food:15000}]];
const qLv=t=>Math.max(0,...S.blds.filter(b=>b.t===t).map(b=>b.lv));
const trp=()=>Object.values(S.troops||{}).reduce((a,b)=>a+(b||0),0);
const QM0=[['رقّي قاعة المدينة لمستوى ٢',()=>qLv('th'),2],['رقّي قاعة المدينة لمستوى ٥',()=>qLv('th'),5],['رقّي الثكنات لمستوى ٥',()=>qLv('bar'),5],
 ['يكون عندك ١,٠٠٠ جندي',trp,1000],['رقّي قاعة المدينة لمستوى ١٠',()=>qLv('th'),10],['يكون عندك قائدين',()=>(S.heroes||[]).length,2],
 ['رقّي قاعة المدينة لمستوى ١٥',()=>qLv('th'),15],['يكون عندك ١٠,٠٠٠ جندي',trp,10000],['رقّي قاعة المدينة لمستوى ٢٠',()=>qLv('th'),20],
 ['توصل قوتك ٥٠٠,٠٠٠',()=>power(),500000],['رقّي قاعة المدينة لمستوى ٢٥',()=>qLv('th'),25],['يكون عندك ٤ قادة',()=>(S.heroes||[]).length,4]];
/* جوايز الرئيسية تكبر مع كل مهمة، وكل ثالث مهمة فيها مفتاح ذهبي */
const QM=QM0.map((q,i)=>[...q,Object.assign({food:(i+1)*50000,wood:(i+1)*50000,gem:50*(i+1)},(i%3===2)?{gkey:1}:{})]);
function qDay(){if(!S.qd||S.qd.day!==today())S.qd={day:today(),c:{},got:[],all:0};return S.qd}
function qAdd(k){if(!S)return;const q=qDay();q.c[k]=(q.c[k]||0)+1;qBadge()}
function qReady(){const q=qDay();let n=QD.filter(([k,,m],i)=>(q.c[k]||0)>=m&&!q.got.includes(i)).length;if(q.got.length===QD.length&&!q.all)n++;const M=QM[S.qm|0];if(M&&M[1]()>=M[2])n++;return n}
function setBdg(id,n){const e=$(id);if(!e)return;const t=n>99?'99+':String(n||''),d=n?'grid':'none';if(e.textContent!==t)e.textContent=t;if(e.style.display!==d)e.style.display=d}
/* الأداء: نغيّر النص بس لو تغيّر فعلاً */
function setTx(e,t){if(e&&e.textContent!==t)e.textContent=t}

/* قائمة المهام يسار الشاشة (مثل رايز) */
function qPan(){const L=$('cqpl');if(!L||!S)return;const P=$('cqpan');P.classList.toggle('off',!!S.qpc);
 const n=qReady(),e=$('cqpn');if(e){e.textContent=n;e.classList.toggle('on',n>0)}
 const q=qDay(),M=QM[S.qm|0];let h='';
 if(M){const v=M[1](),ok=v>=M[2];h+=`<button class="qpi mn ${ok?'ok':''}"><b>${M[0]}</b><small>${ok?'✓ استلم الجايزة':fmt(Math.min(v,M[2]))+' / '+fmt(M[2])}</small></button>`}
 const D=QD.map((d,i)=>[d,i]).filter(([d,i])=>!q.got.includes(i)).sort((a,b)=>((q.c[b[0][0]]||0)>=b[0][2])-((q.c[a[0][0]]||0)>=a[0][2]));
 for(const [[k,nm,m],i] of D.slice(0,M?1:2)){const v=q.c[k]||0,ok=v>=m;h+=`<button class="qpi ${ok?'ok':''}">${nm}<small>${ok?'✓ استلم الجايزة':Math.min(v,m)+' / '+m}</small></button>`}
 if(!h)h='<button class="qpi">خلصت مهام اليوم ⭐</button>';
 if(L.innerHTML!==h)L.innerHTML=h}

/* ===== قائمة الطوابير الجانبية (تجربة للمطوّر بالطول) ===== */
let SQT='city',SQI=0;
const SQPH={go:'رايح',fight:'يقاتل',gather:'يجمع',back:'راجع'};
function sqRows(){const now=Date.now(),R=[];
 const row=(sec,ic,nm,st,cls,act,j)=>R.push({sec,ic,nm,st,cls,act,j});
 if(SQT==='city'){
  const B=S.jobs.filter(j=>j.kind==='build');
  for(let k=0;k<2;k++){const j=B[k];if(j){const b=j.bid==='wall'?null:S.blds.find(x=>x.id===j.bid),n=j.bid==='wall'?T.wall.nm:(b&&T[b.t]?T[b.t].nm:'مبنى');row('🏗️ طابور البناء','🔨',`طابور البناء ${k+1}`,`${n} · ${bttl(j.end-now)}`,'run','spd',j)}
   else row('🏗️ طابور البناء','🔨',`طابور البناء ${k+1}`,'خامل','idle','build')}
  for(const t of ['bar','arc','sta','sie']){const b=S.blds.find(x=>x.t===t&&x.lv>0);if(!b)continue;const j=S.jobs.find(x=>x.key==='t:'+b.id);
   row('⚔️ التدريب',{bar:'🛡️',arc:'🏹',sta:'🐎',sie:'🪨'}[t],T[t].nm,j?`يدرّب ${fmt(j.n)} · ${bttl(j.end-now)}`:'خامل',j?'run':'idle',j?'spd':'train:'+b.id,j)}
  const a=S.blds.find(x=>x.t==='aca'&&x.lv>0);if(a){const j=acRun();row('📜 البحث','🔬','الأكاديمية',j?'يبحث · '+bttl(j.end-now):'خامل',j?'run':'idle',j?'spd':'aca',j)}
  const h=S.blds.find(x=>x.t==='hos'&&x.lv>0);if(h){const j=S.jobs.find(x=>x.kind==='heal');const w=Object.values(S.wounded||{}).reduce((a,b)=>a+(b|0),0);
   row('🏥 العلاج','➕','المستشفى',j?'يعالج · '+bttl(j.end-now):(w?fmt(w)+' جريح ينتظر':'ما فيه جرحى'),j?'run':(w?'idle':'done'),j?'spd':'heal:'+h.id,j)}
 }else if(SQT==='map'){
  let M=[];try{M=(window.WMap&&WMap.mq)?WMap.mq():[]}catch(e){}
  for(let k=0;k<4;k++){const m=M[k],hn=m&&m.h&&HEROES[m.h]?HEROES[m.h].nm:'';
   row('🚩 طابور الجيوش','🚩',`الجيش ${k+1}`,m?((hn?hn+' · ':'')+(SQPH[m.ph]||'طالع')):'خامل',m?'run':'idle','map')}
 }else{const q=qDay();
  QD.forEach(([k,nm,mx],i)=>{const v=q.c[k]||0,got=q.got.includes(i),ok=v>=mx;
   row('⭐ مهام اليوم','⭐',nm,got?'استلمت الجايزة':ok?'خلصت · استلم الجايزة':`${Math.min(v,mx)} / ${mx}`,got?'done':ok?'ok':'idle','quest')});
 }
 return R}
function sqDraw(){const P=$('csq');if(!P||!P.classList.contains('on'))return;let h='',sec='';
 sqRows().forEach((r,i)=>{if(r.sec!==sec){sec=r.sec;h+=`<h6>${sec}</h6>`}
  h+=`<div class="tqr t-${r.cls}" data-sq="${i}"><i class="tqi">${r.ic}</i><div class="tqt"><b>${r.nm}</b><small>${r.st}</small></div><button class="tqb ${r.cls==='run'?'tR':r.cls==='ok'||r.cls==='done'?'tO':''}" aria-label="روح">${r.cls==='run'?'⚡':r.cls==='ok'||r.cls==='done'?'✓':'➜'}</button></div>`});
 const L=$('csql');if(L.innerHTML!==h)L.innerHTML=h;
 P.querySelectorAll('.tqtab').forEach(t=>t.classList.toggle('on',t.dataset.t===SQT))}
function sqAct(r){const P=$('csq');P.classList.remove('on');clearInterval(SQI);const a=r.act;
 if(a==='spd'&&r.j)return speedWin(r.j);
 if(a==='build'){closeWin();return goSlot()}
 if(a==='aca')return acadWin();
 if(a==='quest')return questWin();
 if(a==='map')return goMap();
 const [k,id]=a.split(':');const b=S.blds.find(x=>x.id==id);if(!b)return;sel=b;try{const n=T[b.t].n||3;center(X(b.i+n/2,b.j+n/2),Y(b.i+n/2,b.j+n/2))}catch(e){}drawBlds();
 if(k==='train')trainWin();else if(k==='heal')healWin()}
function sqInit(){const P=$('csq');if(!P)return;if(!isDev()){P.remove();const t=$('csqt');if(t)t.remove();return}
 $('csqt').onclick=()=>{P.classList.toggle('on');clearInterval(SQI);if(P.classList.contains('on')){sqDraw();SQI=setInterval(sqDraw,1000)}};
 P.querySelector('.tqtabs').onclick=e=>{const t=e.target.closest('.tqtab');if(t){SQT=t.dataset.t;sqDraw()}};
 $('csql').onclick=e=>{const r=e.target.closest('.tqr');if(!r)return;const R=sqRows()[+r.dataset.sq];if(R)sqAct(R)};
 $('csqx').onclick=()=>{P.classList.remove('on');clearInterval(SQI)}}
function qBadge(){setBdg('cqb',qReady());try{qPan()}catch(e){}try{allBadges()}catch(e){}}
/* إشعارات الأزرار: رقم أحمر لكل شي جديد ينتظرك */
const bNew=cat=>{const t=th();return Object.entries(T).filter(([k,d])=>d.cat===cat&&(d.req||1)<=t&&d.max&&S.blds.filter(b=>b.t===k).length<d.max(t)).length};
const hUpN=()=>(S.heroes||[]).filter(k=>HEROES[k]&&hLv(k)<5&&((S.hsh||{})[k]||0)>=HUP[hLv(k)-1][0]&&S.res.gold>=HUP[hLv(k)-1][1]).length;
const alyHelpN=()=>S.ally?S.jobs.filter(alyCanHelp).length+(S.ally.aid?raHelpable().length:0):0;
const alyGiftN=()=>{const A=S.ally;if(!A)return 0;const n=Date.now();return (A.gifts||[]).filter(g=>g.exp>n).length+(A.big|0)};
function allBadges(){if(!S)return;setBdg('cbb',bNew('eco')+bNew('mil'));setBdg('cmb',(S.reports||[]).filter(r=>!r.read).length);
 setBdg('cab',alyGiftN()+alyHelpN()+(S.ally?techReadyN()+warN():0));setBdg('chb',hUpN());setBdg('cvb',vipN())}
function qGive(R){stA('qst');for(const r in R){if(r==='gem')S.gems+=R[r];else if(r==='gkey'||r==='skey')S.items[r]=(S.items[r]||0)+R[r];else S.res[r]=(S.res[r]||0)+R[r]}save();hud()}
function questWin(){const q=qDay(),M=QM[S.qm|0],W=$('cwin');
 const bar=(v,m)=>`<div class="qbar"><div class="qfw"><i style="width:${Math.min(100,v/m*100)}%"></i></div><span>${fmt(Math.min(v,m))} / ${fmt(m)}</span></div>`;
 const rw=R=>`<div class="qrw">${Object.entries(R).map(([r,v])=>`<span>${IC[r]}<b>${r==='gkey'||r==='skey'?'×'+v:fmt(v)}</b></span>`).join('')}</div>`;
 const btn=(st,attr)=>`<button class="qbt ${st==='ok'?'':'off'}" ${attr} ${st==='ok'?'':'disabled'}>${st==='ok'?'استلم':st==='got'?'✓':'باقي'}</button>`;
 const card=(nm,v,m,R,st,attr,cls='')=>`<div class="qcd ${cls} ${st==='got'?'dn':''}"><div class="qtx"><b>${nm}</b>${bar(v,m)}${rw(R)}</div>${btn(st,attr)}</div>`;
 let h=`<div class="qsec">المهمة الرئيسية</div>`;
 if(M){const v=M[1]();h+=card(M[0],v,M[2],M[3],v>=M[2]?'ok':'no','data-qm="1"','main')}else h+=`<p class="qend">خلصت كل المهام الرئيسية ⭐</p>`;
 h+=`<div class="qsec">المهام اليومية <small>تتجدد كل يوم</small></div>`+QD.map(([k,nm,m,R],i)=>{const v=q.c[k]||0,got=q.got.includes(i);return card(`${nm} (${m})`,v,m,R,got?'got':v>=m?'ok':'no',`data-qd="${i}"`)}).join('');
 h+=card('خلّص كل المهام اليومية',q.got.length,QD.length,{gkey:1},q.all?'got':q.got.length===QD.length?'ok':'no','data-qa="1"','all');
 W.innerHTML=`<div class="qbox" role="dialog" aria-label="المهام"><div class="qrib">المهام</div><button class="qx" aria-label="إغلاق">✕</button><div class="qin">${h}</div></div>`;
 W.classList.add('on');W.querySelector('.qx').onclick=closeWin;
 W.querySelector('.qin').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const sc=W.querySelector('.qin').scrollTop;
  if(b.dataset.qm){const M=QM[S.qm|0];if(!M||M[1]()<M[2])return;S.qm=(S.qm|0)+1;qGive(M[3]);G.toast('استلمت جايزة المهمة 🎉')}
  else if(b.dataset.qd){const i=+b.dataset.qd,[k,,m,R]=QD[i];if((q.c[k]||0)<m||q.got.includes(i))return;q.got.push(i);qGive(R);G.toast('استلمت الجايزة 🎉')}
  else if(b.dataset.qa){if(q.got.length<QD.length||q.all)return;q.all=1;qGive({gkey:1});G.toast('حصلت على مفتاح ذهبي 🔑')}
  qBadge();questWin();W.querySelector('.qin').scrollTop=sc}}

/* ===== الفعاليات (مثل رايز): تسجيل دخول ٧ أيام + ٣ فعاليات نقاط تتجدد كل ٣ أيام ===== */
const EVLEN=3*864e5;
const EVL=[{food:50000,wood:50000},{gem:100},{sp_g60:3},{stone:30000,gold:15000,bs_gat8:1},{sp_g60:2},{gem:300,sp_g480:1,sh_8:1},{gkey:2,gem:500}];
const EVP=[
 {k:'barb',nm:'صيد البرابرة',emo:'<img class="tic" src="ic_axe.webp" alt="">',ds:'اهزم البرابرة بالخريطة: كل انتصار يعطيك نقاط بقد مستوى البرابرة.',M:[[20,{food:60000,wood:60000}],[50,{gem:200,sp_g60:2,bs_atk10:1}],[100,{gkey:1,gem:400}]]},
 {k:'gat',nm:'مهرجان الجمع',emo:'<img class="tic" src="ic_wheat.webp" alt="">',ds:'اجمع موارد من حقول الخريطة: كل ١,٠٠٠ مورد = نقطة.',M:[[100,{stone:40000,gold:20000}],[300,{gem:200,rp_food2:2,rp_wood2:2,bs_gat8:1}],[600,{gkey:1,gem:400}]]},
 {k:'war',nm:'استعداد الحرب',emo:'<img class="tic" src="ic_swords.webp" alt="">',ds:'درّب جنود (كل ١٠ جنود = نقطة) ورقّي مبانيك (كل ترقية = ٥٠ نقطة).',M:[[500,{food:80000,wood:80000}],[1500,{gem:250,sp_t60:3,bs_trn24:1}],[3000,{gkey:1,gem:500}]]}];
let evTab='login';
const evPer=()=>Math.floor(Date.now()/EVLEN);
function evS(){S.ev=S.ev||{};const E=S.ev;if(E.per!==evPer()){E.per=evPer();E.p={};E.got={}}E.p=E.p||{};E.got=E.got||{};E.lg=E.lg||{n:0,day:''};return E}
function evAdd(k,n){if(!S||!(n>0))return;stA('evn');const E=evS();E.p[k]=(E.p[k]||0)+n;for(const e of casEv())if(e.t===k){const q=csS(e.id);q.p+=n}evBadge()}
/* أحداث القلاع: المطوّر ينزّل قلعة بحدث، واللاعب يكسبها بالنقاط */
function csS(id){const E=evS();E.cs=E.cs||{};return E.cs[id]=E.cs[id]||{p:0}}
const CST={barb:['اهزم البرابرة','كل انتصار على البرابرة يعطيك نقاط بقد مستواهم.','ic_axe.webp'],gat:['اجمع الموارد','كل ١,٠٠٠ مورد تجمعه من الخريطة = نقطة.','ic_wheat.webp'],war:['درّب وابنِ','كل ١٠ جنود = نقطة، وكل ترقية مبنى = ٥٠ نقطة.','ic_swords.webp'],login:['سجّل دخولك','كل يوم تستلم فيه جايزة الدخول = نقطة.','ic_cal.webp']};
const csOk=e=>{const q=csS(e.id);return !q.got&&q.p>=e.g};
const evLgOk=()=>{const L=evS().lg;return L.day!==today()};
function evN(){const E=evS();let n=(evLgOk()?1:0)+(whFree()?1:0)+lkN();for(const e of EVP)e.M.forEach(([m],i)=>{if((E.p[e.k]||0)>=m&&!(E.got[e.k]||[]).includes(i))n++});for(const e of casEv())if(csOk(e))n++;return n}
function evBadge(){const n=evN();setBdg('ceb',n);const b=$('cevt');if(b)b.classList.toggle('glw',n>0)}
function chOpen(i,R){const k=['w','s','g'][i]||'g',o=document.createElement('div');o.id='chov';o.innerHTML=`<div class="chbx"><i class="chray"></i><img src="ch_${k}.webp" alt=""></div><div class="chrw">${evRw(R)}</div><small class="chtap">اضغط للمتابعة</small>`;document.body.appendChild(o);const im=o.querySelector('img');let ok=0;
 setTimeout(()=>{im.src=`co_${k}.webp`;o.classList.add('op')},650);setTimeout(()=>ok=1,1200);o.onclick=()=>{if(ok)o.remove()}}
function evGive(R){dvGive(R);save();hud()}
function evRw(R){return `<div class="evrw">${Object.entries(R).map(([r,v])=>{if(IC[r])return `<span class="evr">${IC[r]}<b>${/key/.test(r)?'×'+v:fmt(v)}</b></span>`;const x=itInfo(r)||dvInfo(r);return `<span class="evr it">${itTile(r,x,v)}</span>`}).join('')}</div>`}
function evLeft(){const ms=(evPer()+1)*EVLEN-Date.now(),h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);return h>=24?`${Math.floor(h/24)} يوم ${h%24} ساعة`:`${h} ساعة ${m} دقيقة`}
function evWin(tab){if(tab)evTab=tab;if(evTab==='luck'&&!lkSee())evTab='login';const E=evS(),W=$('cwin');let body='';
 if(evTab==='login'){const L=E.lg,ok=evLgOk(),cur=ok?L.n%7:(L.n-1)%7;
  body=`<p class="anote">ادخل كل يوم واستلم جايزة اليوم. اليوم السابع أكبر جايزة، وبعدها تبدأ من جديد.</p><div class="evdays">${EVL.map((R,i)=>{const done=ok?i<cur:i<=cur,now=ok&&i===cur;return `<div class="evday ${done?'dn':''} ${now?'now':''} ${i===6?'big':''}"><h6>اليوم ${i+1}</h6>${evRw(R)}${done?'<i class="evck">✓</i>':''}</div>`}).join('')}</div>
  <button class="abt big ${ok?'':'off'}" data-elg="1" ${ok?'':'disabled'}>${ok?'استلم جايزة اليوم '+(cur+1):'استلمت اليوم — ارجع بكرة'}</button>`}
 else if(evTab==='wheel')body=whBody();
 else if(evTab==='luck')body=lkBody();
 else if(/^cs_/.test(evTab)&&casEv().find(e=>'cs_'+e.id===evTab)){const e=casEv().find(e=>'cs_'+e.id===evTab),k=SKINS.find(x=>x.id===e.sk),q=csS(e.id),t=CST[e.t]||CST.barb,ow=skOwn(k)==='p';
  body=`<div class="cse"><h4>${escA(e.nm)}</h4><img src="${skImg(k.id)}" alt="${k.nm}"><b>${k.nm}</b><small>${k.tx} · ${e.d?e.d+' يوم':'دائمة'}</small><div class="evtm">⏳ باقي ${bttl(e.until-Date.now())}</div></div>
  <div class="vsec"><h5><img class="tic" src="${t[2]}" alt=""> ${t[0]}</h5><p>${t[1]}</p><div class="spbar"><i style="width:${Math.min(100,q.p/e.g*100)}%"></i><span>${fmt(Math.min(q.p,e.g))} / ${fmt(e.g)}</span></div></div>
  <button class="abt big ${csOk(e)&&!ow?'gr':'off'}" data-csg="${e.id}" ${csOk(e)&&!ow?'':'disabled'}>${q.got||ow?'القلعة عندك ✓':csOk(e)?'استلم القلعة 🏰':'باقي لك '+fmt(Math.ceil(e.g-q.p))+' نقطة'}</button>`}
 else{const e=EVP.find(x=>x.k===evTab)||EVP[0],p=Math.floor(E.p[e.k]||0),mx=e.M[e.M.length-1][0],got=E.got[e.k]||[];
  body=`<div class="vsec evhd"><h5>${e.emo} ${e.nm}</h5><p>${e.ds}</p><div class="evtm">⏳ باقي ${evLeft()}</div><div class="spbar"><i style="width:${Math.min(100,p/mx*100)}%"></i><span>${fmt(p)} / ${fmt(mx)}</span></div></div>`+
  e.M.map(([m,R],i)=>{const g=got.includes(i),r=p>=m&&!g;return `<div class="vsec evms ${g?'dn':''}"><div class="evmh"><b><img class="evch" src="${['ch_w','ch_s','ch_g'][i]||'ch_g'}.webp" alt=""> ${fmt(m)} نقطة</b><button class="abt ${r?'gr':'off'}" data-ems="${i}" ${r?'':'disabled'}>${g?'✓':r?'استلم':'باقي '+fmt(m-p)}</button></div>${evRw(R)}</div>`}).join('')}
 const tabs=[...casEv().map(e=>['cs_'+e.id,'<img class="tic" src="'+skImg(e.sk)+'" alt=""> '+escA(e.nm),csOk(e)?1:0]),['login','<img class="tic" src="ic_cal.webp" alt=""> تسجيل الدخول',evLgOk()?1:0],['wheel','<img class="tic" src="ic_wheel.webp" alt=""> عجلة الحظ',whFree()?1:0],...EVP.map(e=>[e.k,e.emo+' '+e.nm,e.M.filter(([m],i)=>(E.p[e.k]||0)>=m&&!(E.got[e.k]||[]).includes(i)).length])];
 /* فعالية الحظ تحت عجلة الحظ بالضبط (التبويبات عمودين) */if(lkSee())tabs.splice(Math.min(tabs.length,tabs.findIndex(t=>t[0]==='wheel')+2),0,['luck','<img class="tic" src="lk_icon.webp?v=1" alt=""> فعالية الحظ'+(lkOn()?'':' 🔒'),lkN()]);
 W.innerHTML=`<div class="abox evbox ${evTab==='luck'?'lkon':''}" role="dialog" aria-label="الفعاليات"><div class="ahead"><span class="gsp"></span><b>الفعاليات</b><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="btabs evtabs">${tabs.map(([k,t,n])=>`<button class="${evTab===k?'on':''}" data-et="${k}">${t}${n?`<i class="evdot">${n}</i>`:''}</button>`).join('')}</div><div class="ain">${body}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;
 W.querySelectorAll('[data-et]').forEach(b=>b.onclick=()=>{if(lkBusy)return;lkWin=null;evWin(b.dataset.et)});
 const lb=W.querySelector('[data-elg]');if(lb)lb.onclick=()=>{const L=evS().lg;if(!evLgOk())return;const i=L.n%7;L.n=i+1;L.day=today();evAdd('login',1);evGive(EVL[i]);G.toast(`استلمت جايزة اليوم ${i+1} 🎁`);evBadge();evWin()};
 W.querySelectorAll('[data-wh]').forEach(b=>b.onclick=()=>whSpin(+b.dataset.wh));if(evTab==='wheel')whKick();if(evTab==='luck')lkBind(W);
 const cb=W.querySelector('[data-csg]');if(cb)cb.onclick=()=>{const e=casEv().find(x=>x.id===cb.dataset.csg);if(!e||!csOk(e))return;csS(e.id).got=1;skGive(e.sk,e.d|0);save();G.toast('مبروك! كسبت '+SKINS.find(k=>k.id===e.sk).nm+' 🏰');evBadge();skinWin(e.sk)};
 W.querySelectorAll('[data-ems]').forEach(b=>b.onclick=()=>{const e=EVP.find(x=>x.k===evTab),i=+b.dataset.ems,E2=evS(),g=E2.got[e.k]=E2.got[e.k]||[];if(g.includes(i)||(E2.p[e.k]||0)<e.M[i][0])return;g.push(i);evGive(e.M[i][1]);chOpen(i,e.M[i][1]);evBadge();evWin()})}


/* ===== عجلة الحظ (مثل رايز): لفّة مجانية كل يوم، لفّة بـ١٠٠ جوهرة، ١٠ لفّات بـ٩٠٠ ===== */
const WHL=[
 {R:{gkey:2,gem:1000},w:3,big:1},{R:{food:100000},w:18},{R:{gem:50},w:12},{R:{wood:100000},w:18},{R:{sp_g60:3},w:12},
 {R:{bs_gat8:1},w:14},{R:{sp_g60:1},w:10},{R:{gold:30000},w:13}];
const WH1=100,WH10=900;let whRot=0,whBusy=0;
function whS(){S.ev=S.ev||{};S.ev.wh=S.ev.wh||{day:''};return S.ev.wh}
const whFree=()=>whS().day!==today();
function whPick(){const t=WHL.reduce((a,x)=>a+x.w,0);let r=Math.random()*t;for(let i=0;i<WHL.length;i++){r-=WHL[i].w;if(r<0)return i}return 0}
/* ٢٨ ديسمبر: العجلة كلها (الوجه والجوايز واللمبات والسهم) مرسومة على لوحة وحدة. قبل كانت عناصر تدور بالـCSS،
   والآيفون يزيح السهم وأيقونة العنوان والجائزة أثناء الدوران ويخفي خانة الفوز (تسجيله ٤:١٨ ص) */
let whAn=null,whWin=null,whRaf=0,whImg={};
const whI=u=>whImg[u]||(whImg[u]=Object.assign(new Image(),{src:u,onload:()=>whKick()}));
const whSrc=R=>{const r=Object.keys(R)[0];return IC[r]?(/src="([^"]+)"/.exec(IC[r])||[])[1]:(itInfo(r)||{}).img};
const whTx=R=>{const [r,v]=Object.entries(R)[0];return /key/.test(r)||/^(sp|bs|sh)_/.test(r)?'×'+v:fmt(v)};
function whDraw(now){const c=$('whl');if(!c||!c.getContext)return false;const w=c.clientWidth;if(!w)return true;const d=Math.min(3,window.devicePixelRatio||1),px=Math.round(w*d);if(c.width!==px){c.width=c.height=px}
 const x=c.getContext('2d'),D=px/1.14,R=D/2,m=px/2;let rot=whRot;
 if(whAn){const t=Math.min(1,(now-whAn.t0)/4000);rot=whAn.a+(whAn.b-whAn.a)*(1-Math.pow(1-t,4));if(t>=1)whAn=null}
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,px,px);x.translate(m,m);x.save();x.rotate(rot*Math.PI/180);
 const im=(u,X,Y,W,H)=>{const i=whI(u);if(i.complete&&i.naturalWidth){const k=Math.min(W/i.naturalWidth,H/i.naturalHeight),a=i.naturalWidth*k,b=i.naturalHeight*k;x.drawImage(i,X-a/2,Y-b/2,a,b)}};
 im('wh_wheel.webp',0,0,D,D);
 const pul=whWin&&now-whWin.t<3600?1+.3*Math.abs(Math.sin((now-whWin.t)/600*Math.PI/2)):1;
 WHL.forEach((s,i)=>{x.save();x.rotate(i*2*Math.PI/WHL.length);x.translate(0,-R*.585);if(whWin&&whWin.i===i)x.scale(pul,pul);
  im(whSrc(s.R),0,-D*.012,D*.125,D*.125);x.font=`900 ${Math.round(D*.043)}px Cairo,sans-serif`;x.textAlign='center';x.textBaseline='top';x.direction='ltr';x.lineWidth=D*.012;x.lineJoin='round';x.strokeStyle='#0a1138';x.fillStyle=s.big?'#ffe08a':'#fff';const t=whTx(s.R);x.strokeText(t,0,D*.055);x.fillText(t,0,D*.055);x.restore()});
 const bl=Math.floor(now/(whAn?120:500))%2;for(let k=0;k<24;k++){const t=k*Math.PI/12,X=.464*D*Math.sin(t),Y=-.464*D*Math.cos(t),q=D*.026;x.globalAlpha=k%2===bl?1:.12;const g=x.createRadialGradient(X,Y,0,X,Y,q);g.addColorStop(0,'#fff');g.addColorStop(.25,'#fff');g.addColorStop(.42,'#fff2b8');g.addColorStop(.6,'#ffd24a88');g.addColorStop(1,'#ffd24a00');x.fillStyle=g;x.fillRect(X-q,Y-q,q*2,q*2)}
 x.restore();im('wh_ptr.webp',0,-D*.475,D*.13,D*.166);return true}
/* يرسم بكل لقطة وقت الدوران والاحتفال، ومرتين بالثانية وقت الهدوء (اللمبات) */
function whKick(){cancelAnimationFrame(whRaf);let last=0;const f=now=>{const on=whAn||(whWin&&now-whWin.t<3700);if(on||now-last>=250){last=now;if(!whDraw(now))return}whRaf=requestAnimationFrame(f)};whDraw(performance.now());whRaf=requestAnimationFrame(f)}
function whBody(){return `<div class="vsec evhd"><h5><img class="tic" src="ic_wheel.webp" alt=""> عجلة الحظ</h5><p>لفّ العجلة واكسب جوايز. لك لفّة مجانية كل يوم، والجايزة الكبرى نادرة!</p></div>
 <div class="whwrap"><canvas class="whcv" id="whl" aria-label="عجلة الحظ"></canvas></div>
 <div class="whbtns"><button class="abt big gr" data-wh="1">${whFree()?'لفّة مجانية 🎁':`لفّة ${IC.gem} ${WH1}`}</button><button class="abt big" data-wh="10">١٠ لفّات ${IC.gem} ${WH10}</button></div>
 <div class="whres" id="whres"></div>`}
function whSpin(k){if(whBusy)return;const free=k===1&&whFree(),cost=k===1?WH1:WH10;
 if(!free&&S.gems<cost)return G.toast('ما عندك جواهر كافية');
 if(free)whS().day=today();else S.gems-=cost;
 const res=[];for(let i=0;i<k;i++)res.push(whPick());
 const last=res[res.length-1],a=360/WHL.length,cur=((whRot%360)+360)%360,want=(360-last*a)%360;
 const from=whRot;whRot+=360*5+((want-cur+360)%360);whBusy=1;whWin=null;whAn={a:from,b:whRot,t0:performance.now()};
 $('cwin').querySelectorAll('[data-wh]').forEach(b=>b.disabled=true);
 whKick();
 save();hud();
 setTimeout(()=>{whBusy=0;const tot={};for(const i of res)for(const r in WHL[i].R)tot[r]=(tot[r]||0)+WHL[i].R[r];evGive(tot);
  G.toast(res.some(i=>WHL[i].big)?'🎉 فزت بالجايزة الكبرى!':'استلمت جوايز العجلة 🎡');evBadge();
  if(evTab==='wheel'&&$('cwin').classList.contains('on')){whWin={i:last,t:performance.now()};evWin();const rb=$('whres');if(rb)rb.innerHTML=`<h6>جوايزك</h6>${evRw(tot)}`}},4200)}


/* ===== ٣١ ديسمبر (طلبه): فعالية الحظ — تصاميمه (tools/hazz)، ١٢ خانة، المؤشر يدور والعجلة ثابتة.
   الجوايز والنسب والأسعار مقترحة وتنتظر موافقته. hs_* = شارات القائد اللي مختاره */
const LK1=100,LKDAY=150,LKF=1;
const LKP=[{R:{hs_x:5},w:4},{R:{food:50000},w:13},{R:'?',w:5},{R:{sp_g60:1},w:8},{R:{book:1},w:7},{R:{wood:50000},w:13},{R:{hs_x:1},w:12},{R:{stone:37500},w:9},{R:'?',w:5},{R:{sp_b60:1},w:8},{R:{sp_t60:1},w:8},{R:{gold:15000},w:8}];
const LKQ=[[{gem:100},35],[{hs_x:3},20],[{gem:300},15],[{sp_g480:1},15],[{gkey:1},15]];
const LKM=[[5,'c1',{sp_g60:2,food:50000}],[15,'c1',{book:3,gem:100}],[35,'c1',{hs_x:5,sp_g480:1}],[70,'c2',{gkey:1,hs_x:10}],[120,'c3',{gkey:2,hs_x:25,gem:500}]];
const LKH=()=>Object.keys(HEROES).filter(k=>HEROES[k].rar==='أسطوري');
function lkS(){S.lk=S.lk||{c:0};const L=S.lk;if(L.day!==today()){L.day=today();L.n=0}if(L.per!==evPer()){L.per=evPer();L.t=0;L.got=[]}/* ٣١ ديسمبر ٨:٥٥ م (طلبه): القائد يحدده هو بس (config/game.lkh) ويطلع نفسه للكل */const o=LKH();L.h=o.includes(GCFG.lkh)?GCFG.lkh:o[0];return L}
/* ٢ يناير (طلبه): المطوّر يقفل الفعالية ويفتحها للكل (config/game.lkoff). وهي مقفلة ما يشوفها إلا هو */
const lkOn=()=>!GCFG.lkoff,lkSee=()=>lkOn()||isDev();
async function lkTog(){if(!isDev())return false;const on=lkOn();if(!confirm(on?'تقفل فعالية الحظ عن كل اللاعبين؟':'تفتح فعالية الحظ لكل اللاعبين؟'))return false;
 try{await CloudSave.adm.cfg({lkoff:on?1:0});GCFG.lkoff=on?1:0;dvLog('فعالية الحظ',on?'قفلها':'فتحها');G.toast(on?'انقفلت فعالية الحظ 🔒':'انفتحت فعالية الحظ للكل ✅')}catch(e){G.toast('ما انحفظ، تأكد من الاتصال');return false}evBadge();return true}
const lkN=()=>{if(!lkOn())return 0;const L=lkS();return (L.fd!==today()?1:0)+LKM.filter(([m],i)=>L.t>=m&&!L.got.includes(i)).length};
const lkR=R=>{const h=lkS().h,o={};for(const k in R)o[k==='hs_x'?'hs_'+h:k]=R[k];return o};
const lkW=(L,f)=>{let r=Math.random()*L.reduce((a,x)=>a+f(x),0);for(let i=0;i<L.length;i++){r-=f(L[i]);if(r<0)return i}return 0};
let lkRot=0,lkAn=null,lkWin=null,lkRaf=0,lkBusy=0;const lkImg={};
const lkI=u=>lkImg[u]||(lkImg[u]=Object.assign(new Image(),{src:u,onload:()=>lkKick()}));
function lkDraw(now){const c=$('lkw');if(!c)return false;const w=c.clientWidth;if(!w)return true;const d=Math.min(3,window.devicePixelRatio||1),px=Math.round(w*d);if(c.width!==px)c.width=c.height=px;
 const x=c.getContext('2d'),u=px/1000;x.setTransform(u,0,0,u,px/2,px/2);x.clearRect(-500,-500,1000,1000);
 const im=(n,X,Y,W,H)=>{const i=lkI(n);if(i.complete&&i.naturalWidth){const k=Math.min(W/i.naturalWidth,H/i.naturalHeight),a=i.naturalWidth*k,b=i.naturalHeight*k;x.drawImage(i,X-a/2,Y-b/2,a,b)}};
 im('lk_wheel.webp?v=1',0,0,1000,1000);const h=lkS().h;
 LKP.forEach((s,i)=>{const a=i*30,fl=a>90&&a<270;x.save();x.rotate(a*Math.PI/180);
  if(lkWin&&lkWin.i===i){const q=.55+.45*Math.sin((now-lkWin.t)/160);x.save();x.beginPath();x.arc(0,-320,57,0,7);x.lineWidth=12;x.strokeStyle=`rgba(255,226,120,${q})`;x.shadowColor='#ffd84a';x.shadowBlur=40*u;x.stroke();x.restore()}
  const T=(y,f)=>{x.save();x.translate(0,y);if(fl)x.rotate(Math.PI);f();x.restore()};let t='';
  if(s.R==='?'){T(-320,()=>im('lk_q.webp?v=1',0,0,100,100));t='1'}
  else{const [k,v]=Object.entries(s.R)[0];
   if(k==='hs_x'){T(-320,()=>{x.save();x.beginPath();x.arc(0,0,48,0,7);x.clip();im(`lf_${HX(h)}.webp`,0,0,100,100);x.restore();im('it_shard.webp',34,30,46,46)});t=v}
   else if(/^(food|wood|stone|gold)$/.test(k)){T(-320,()=>im(`rs_${k}.webp`,0,0,82,82));t=v>=1e3?(v/1e3)+'K':v}
   else{const o=itInfo(k)||{};T(-320,()=>{im(o.img,0,0,82,82);if(o.cat==='sp'){x.font='900 24px Cairo,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=6;x.strokeStyle='#0a1138';x.fillStyle='#fff';x.strokeText(o.tag,0,30);x.fillText(o.tag,0,30)}});t=v}}
  T(-224,()=>{x.font='900 27px Cairo,sans-serif';x.textAlign='center';x.textBaseline='middle';x.direction='ltr';x.fillStyle=i%6?'#fff':'#ffe08a';x.fillText(t,0,2)});x.restore()});
 let r=lkRot;if(lkAn){const t=Math.min(1,(now-lkAn.t0)/lkAn.d);r=lkAn.a+(lkAn.b-lkAn.a)*(1-Math.pow(1-t,4));if(t>=1)lkAn=null}
 x.save();x.rotate(r*Math.PI/180);const g=lkI('lk_ptr.webp?v=1');if(g.complete&&g.naturalWidth){/* نص القرص = ٦٣٪ من العرض فوق القاعدة */const W=214,k=W/g.naturalWidth,H=g.naturalHeight*k;x.drawImage(g,-W/2,W/2-H,W,H)}x.restore();return true}
function lkKick(){cancelAnimationFrame(lkRaf);let last=0;const f=now=>{const on=lkAn||lkWin;if(on||now-last>=500){last=now;if(!lkDraw(now))return}lkRaf=requestAnimationFrame(f)};lkDraw(performance.now());lkRaf=requestAnimationFrame(f)}
function lkBody(){const L=lkS(),mx=120,rest=LKDAY-L.n;
 /* وصلات بين الصناديق (طلبه ٨:٤٧ م): كل وصلة تبدأ بعد الصندوق وتوقف قبل اللي بعده، ما تمر فوقه */
 const P=[0,...LKM.map(x=>x[0])],pr=(()=>{for(let i=1;i<P.length;i++)if(L.t<P[i])return (i-1+(L.t-P[i-1])/(P[i]-P[i-1]))/LKM.length*100;return 100})();
 return `<div class="lkp"><div class="lktop"><div class="lkhd"><b>فعالية الحظ</b><span class="lktm">⏳ ${evLeft()}</span><button class="lkic" data-lk="box"><img src="lk_box.webp?v=1" alt=""><small>صندوق العملات</small>${L.fd!==today()?'<i class="lkdot"></i>':''}</button></div>
 <img class="lkhero" src="lead_${HX(L.h)}.webp" alt="${HEROES[L.h].nm}">
 <div class="lksd"><span class="lkcn"><img src="lk_coin.webp?v=1" alt=""><b>${fmt(L.c)}</b><button data-lk="box" aria-label="زيادة العملات">+</button></span>${isDev()?'<button class="lkic" data-lk="hero"><img src="lk_swap.webp?v=1" alt=""><small>تغيير القائد</small></button>'+`<button class="lktg ${lkOn()?'on':''}" data-lk="tog">${lkOn()?'مفتوحة ✅':'مقفلة 🔒'}</button>`:''}</div></div>
 <canvas class="lkcv" id="lkw" aria-label="عجلة فعالية الحظ"></canvas>
 <label class="lksk"><input type="checkbox" id="lkskip" ${L.sk?'checked':''}> تخطي الحركة</label>
 <div class="lkms"><div class="lkmi"><img src="lk_icon.webp?v=1" alt=""><small>${Math.min(L.t,mx)}/${mx}</small></div>${LKM.map((x,i)=>`<span class="lkseg" style="right:calc((100% - 8px)*${(i+.5)/6} + 29px)"><i style="width:${Math.max(0,Math.min(1,pr/20-i))*100}%"></i></span>`).join('')}${LKM.map(([m,c],i)=>{const g=L.got.includes(i),r=L.t>=m&&!g;return `<button class="lkm ${g?'dn':r?'rd':''}" data-lkm="${i}"><img src="lk_${c}.webp?v=1" alt=""><small>${g?'✓':'×'+m}</small></button>`}).join('')}</div>
 <p class="lkrs">الباقي اليوم: ${rest}</p>
 <div class="lkbt">${[[1,1],[10,9]].map(([n,c])=>`<button class="abt big" data-lks="${n}" ${rest<n?'disabled':''}><span>${n===1?'لفّة وحدة':'١٠ لفّات'}</span><span class="lkc"><img src="lk_coin.webp?v=1" alt=""><b class="${L.c<c?'no':''}">${c}</b></span></button>`).join('')}</div></div>`}
function lkOv(h,cls){const W=$('cwin'),b=W.querySelector('.abox'),o=document.createElement('div');o.className='lkov '+(cls||'');o.innerHTML=`<div class="lkob">${h}</div>`;b.appendChild(o);o.onclick=e=>{if(e.target===o||e.target.closest('.lkx'))o.remove()};return o}
function lkShow(R,t){lkOv(`<h4>${t}</h4>${evRw(R)}<button class="abt big lkx">تمام</button>`)}
function lkBox(){const L=lkS(),fr=L.fd!==today(),o=lkOv(`<button class="lkxx lkx" aria-label="إغلاق">✕</button><h4>صندوق العملات</h4><div class="lkbx"><button class="lkby" data-b="0" ${fr?'':'disabled'}><img src="lk_coin.webp?v=1" alt=""><b>×${LKF}</b><span>${fr?'مجاني':'✓ اليوم'}</span></button>${[1,10,50].map(n=>`<button class="lkby" data-b="${n}"><img src="lk_coin.webp?v=1" alt=""><b>×${n}</b><span>${IC.gem}${fmt(n*LK1)}</span></button>`).join('')}</div>`);
 o.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const n=+b.dataset.b,L=lkS();if(!n){if(L.fd===today())return;L.fd=today();L.c+=LKF}else{if(S.gems<n*LK1)return G.toast('ما عندك جواهر كافية');S.gems-=n*LK1;L.c+=n}save();hud();evBadge();G.toast(`انضافت ${n||LKF} عملة حظ`);evWin();lkBox()})}
function lkHero(){if(!isDev())return;const L=lkS(),o=lkOv(`<button class="lkxx lkx" aria-label="إغلاق">✕</button><h4>اختر القائد</h4><div class="lkhs">${LKH().map(k=>`<button class="${k===L.h?'on':''}" data-h="${k}"><img src="lf_${HX(k)}.webp" alt=""><small>${HEROES[k].nm}</small></button>`).join('')}</div>`);
 o.querySelectorAll('[data-h]').forEach(b=>b.onclick=async()=>{const h=b.dataset.h;o.querySelectorAll('button').forEach(x=>x.disabled=true);try{await CloudSave.adm.cfg({lkh:h});GCFG.lkh=h;dvLog('قائد فعالية الحظ',HEROES[h].nm);G.toast(`${HEROES[h].nm} صار قائد الفعالية للكل`)}catch(e){G.toast('ما انحفظ، تأكد من الاتصال')}evWin()})}
function lkSpin(n){const L=lkS(),c=n===1?1:9;if(lkBusy)return;if(LKDAY-L.n<n)return G.toast('خلصت لفّات اليوم');if(L.c<c)return lkBox();
 L.c-=c;L.n+=n;L.t+=n;const tot={};let last=0;for(let i=0;i<n;i++){last=lkW(LKP,x=>x.w);const r=LKP[last].R,G2=lkR(r==='?'?LKQ[lkW(LKQ,x=>x[1])][0]:r);for(const k in G2)tot[k]=(tot[k]||0)+G2[k]}
 evGive(tot);/* الجايزة تنحفظ قبل الحركة عشان ما تضيع لو سكّر اللعبة */const sk=L.sk,cur=((lkRot%360)+360)%360,from=lkRot;lkRot+=(sk?0:1800)+((last*30-cur+360)%360);lkWin=null;lkBusy=1;
 const fin=()=>{lkBusy=0;evBadge();if(evTab==='luck'&&$('lkw')){lkWin={i:last,t:performance.now()};evWin();lkShow(tot,'جوايزك')}};
 $('cwin').querySelectorAll('[data-lks],[data-lk],[data-lkm]').forEach(b=>b.disabled=true);if(sk)return fin();lkAn={a:from,b:lkRot,t0:performance.now(),d:3800};lkKick();setTimeout(fin,4000)}
function lkBind(W){W.querySelectorAll('[data-lks]').forEach(b=>b.onclick=()=>lkSpin(+b.dataset.lks));W.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>b.dataset.lk==='hero'?lkHero():b.dataset.lk==='tog'?lkTog().then(k=>k&&evWin()):lkBox());
 W.querySelectorAll('[data-lkm]').forEach(b=>b.onclick=()=>{const i=+b.dataset.lkm,L=lkS(),[m,,R0]=LKM[i],R=lkR(R0);if(L.got.includes(i))return;if(L.t<m)return lkShow(R,`صندوق ${m} لفّة`);L.got.push(i);evGive(R);evBadge();evWin();lkShow(R,'فتحت الصندوق')});
 const k=$('lkskip');if(k)k.onchange=()=>{lkS().sk=k.checked?1:0;save()};lkKick()}

/* ===== ترتيب اللاعبين (مثل رايز): القوة، نقاط القتل، مستوى القاعة، التحالفات ===== */
let rkTab='pw',RKP=null;
function rkRng(s){return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}}
function rkBase(){if(RKP)return RKP;const r=rkRng(90517),P=[],A=[];const CV=['fr','es','mn','ar','vk'];
 const AN=['صقور الصحراء','ذئاب الشمال','فرسان الشرق','حراس القلعة','نجوم المملكة','أسود العرب','تنين السهوب','الملوك','الإعصار','درع الوادي','Spartans','Legion','Vikings','Royal Guard','Phoenix'];
 AN.forEach((nm,i)=>A.push({nm,tg:nm.replace(/\s/g,'').slice(0,3).toUpperCase(),pw:0,n:0}));
 for(let i=0;i<80;i++){const lv=Math.min(25,5+Math.floor(r()*r()*21)),n=238400000+Math.floor(r()*99999),t=r(),pw=lv*lv*1500+Math.floor(r()*20000)+(lv>20?Math.floor(r()*400000):0);
  const a=r()<.8?A[Math.floor(r()*r()*A.length)]:null;if(a){a.pw+=pw;a.n++}
  P.push({nm:(t<.45?'الحاكم':t<.6?'حاكم':t<.75?'Governor':t<.88?'Vali':'Gobernador')+n,civ:CV[Math.floor(r()*5)],lv,pw,kp:Math.floor(pw*(.2+r()*2.5)),al:a?a.tg:''})}
 return RKP={P,A}}
function rkList(){const {P,A}=rkBase(),me={nm:S.name+(isDev()&&S.dvB!==0?' 👑':''),civ:civ.id,lv:th(),pw:power(),kp:(S.st&&S.st.kp)|0,al:S.ally?S.ally.tg||'':'',me:1};
 let L=[...P];if(S.ally)for(const m of S.ally.mem||[])L.push({nm:m.nm,civ:m.civ||'fr',lv:m.lv||10,pw:m.pw|0,kp:Math.floor((m.pw|0)*.8),al:S.ally.tg||''});L.push(me);
 if(rkTab==='al'){let AL=A.map(a=>({...a}));if(S.ally){const pw=me.pw+(S.ally.mem||[]).reduce((s,m)=>s+(m.pw|0),0);AL.push({nm:S.ally.nm,tg:S.ally.tg||'',pw,n:(S.ally.mem||[]).length+1,me:1})}
  return AL.sort((a,b)=>b.pw-a.pw)}
 const k=rkTab==='kp'?'kp':rkTab==='th'?'lv':'pw';return L.sort((a,b)=>b[k]-a[k]||b.pw-a.pw)}
function rankWin(tab){if(tab)rkTab=tab;const W=$('cwin'),L=rkList(),al=rkTab==='al',k=rkTab==='kp'?'kp':rkTab==='th'?'lv':'pw';
 const mi=L.findIndex(x=>x.me),md=i=>i<3?'<img class="rkm" src="ic_m'+(i+1)+'.webp" alt="">':(i+1);
 const row=(x,i)=>al?`<div class="rkr ${x.me?'me':''}"><i>${md(i)}</i><div class="rkn"><b>[${escA(x.tg)}] ${escA(x.nm)}</b><small>${x.n} عضو</small></div><span>${fmt(x.pw)}</span></div>`
  :`<div class="rkr ${x.me?'me':''}"><i>${md(i)}</i><img class="rkf" src="${x.me?myAv():chAv(x.nm,x.civ)}" alt=""><div class="rkn"><b>${x.al?'['+escA(x.al)+'] ':''}${escA(x.nm)}</b><small>القاعة ${x.lv}</small></div><span>${k==='lv'?'مستوى '+x.lv:fmt(x[k])}</span></div>`;
 const col=al?'قوة التحالف':k==='kp'?'نقاط القتل':k==='lv'?'مستوى القاعة':'القوة';
 W.innerHTML=`<div class="abox rkbox" role="dialog" aria-label="الترتيب"><div class="ahead"><span class="gsp"></span><b><img class="tic" src="ic_cup.webp" alt=""> الترتيب</b><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="btabs evtabs">${[['pw','<img class="tic" src="ic_swords.webp" alt=""> القوة'],['kp','<img class="tic" src="ic_kp.webp" alt=""> نقاط القتل'],['th','<img class="tic" src="ic_th.webp" alt=""> مستوى القاعة'],['al','<img class="tic" src="ic_shield.webp" alt=""> التحالفات']].map(([t,n])=>`<button class="${rkTab===t?'on':''}" data-rk="${t}">${n}</button>`).join('')}</div>
 <div class="rkh"><span>الترتيب</span><span>${al?'التحالف':'الحاكم'}</span><span>${col}</span></div>
 <div class="ain rkl">${L.slice(0,50).map(row).join('')}</div>
 <div class="rkme">${mi>=0?row(L[mi],mi):'<div class="rkr me"><div class="rkn"><b>ما عندك تحالف</b><small>انضم لتحالف أو أنشئ واحد عشان يطلع بالترتيب</small></div></div>'}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;W.querySelectorAll('[data-rk]').forEach(b=>b.onclick=()=>rankWin(b.dataset.rk))}


/* ===== البريد (مثل رايز): شخصي، التقارير، التحالف، النظام — رسائل النظام فيها مرفقات تستلمها ===== */
let mlTab='sys',mlOpen=null,mlCmp=0;
function mlS(){S.mail=S.mail||{l:[],n:0};const M=S.mail;if(!M.wel){M.wel=1;mlAdd('sys','أهلاً بك في عرش الملوك 🏰','يا حاكم، مملكتك تنتظرك! ابنِ مدينتك، درّب جيشك، وانضم لتحالف قوي. هذي هدية البداية منا.',{gem:500,gkey:1},1)}return M}
function mlAdd(c,t,b,att,quiet,from){const M=S.mail||(S.mail={l:[],n:0});M.n=(M.n|0)+1;M.l.unshift({id:M.n,c,t,b,att:att||null,got:0,read:0,at:Date.now(),from:from||''});M.l=M.l.slice(0,60);if(!quiet){mlBadge();save()}}
const mlUn=()=>{const M=mlS();return M.l.filter(m=>!m.read||(m.att&&!m.got)).length+(S.reports||[]).filter(r=>!r.read).length};
function mlBadge(){setBdg('cmlb',mlUn())}
const mlAgo=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'الحين':m<60?`قبل ${m} دقيقة`:m<1440?`قبل ${Math.round(m/60)} ساعة`:`قبل ${Math.round(m/1440)} يوم`};
function mlRep(r){if(r.kind==='dhit'){const RI={food:IC.food,wood:IC.wood,stone:IC.stone,gold:IC.gold},sm=o=>Object.values(o||{}).reduce((a,b)=>a+b,0),lt=Object.entries(r.loot||{}).map(([k,v])=>`<span class="evr">${RI[k]}<b>-${fmt(v)}</b></span>`).join('');return `<div class="mlr ${r.read?'':'un'} ${r.win?'w':'l'}"><div class="mlh"><b>${r.win?'🛡️ صدّيت هجوم ':'💀 سقط دفاعك أمام '}${r.tg?'['+escA(r.tg)+'] ':''}${escA(r.by)}</b><small>${mlAgo(r.at)} · X:${Math.round(r.x)} Y:${Math.round(r.y)}</small></div><div class="mlst"><span>دفاعك ${fmt(r.bp)}</span><span>هجومه ${fmt(r.ap)}</span><span>جرحى ${fmt(sm(r.wounded))}</span>${sm(r.dead)?`<span>قتلى ${fmt(sm(r.dead))}</span>`:''}${r.rn?`<span>🛡️ تعزيزات ${r.rn}</span>`:''}${!r.win?'<span>🔥 مدينتك تحترق</span>':''}</div>${lt?`<div class="evrw">${lt}</div>`:''}</div>`}if(r.kind==='spy'){const NMU={inf:'مشاة',arc:'رماة',cav:'فرسان',sie:'مجانيق'},RI={food:IC.food,wood:IC.wood,stone:IC.stone,gold:IC.gold};
 const t='🔍 تجسس على '+(r.tk==='city'?'مدينة '+escA(r.nm||''):(BZL[r.bz]||(r.f?'حصن برابرة':'برابرة')+' مستوى '+r.lv));
 const tr=Object.entries(r.tr||{}).filter(([,v])=>v>0).map(([k,v])=>`<span>${NMU[k]} ${fmt(v)}</span>`).join('');
 const rs=r.res?Object.entries(r.res).map(([k,v])=>`<span class="evr">${RI[k]||''}<b>${fmt(v)}</b></span>`).join(''):'';
 return `<div class="mlr ${r.read?'':'un'} gt"><div class="mlh"><b>${t}</b><small>${mlAgo(r.at)} · X:${r.x} Y:${r.y}</small></div><div class="mlst"><span>القوة ${fmt(Math.round(r.pw||0))}</span>${r.lv&&!r.bz?`<span>المستوى ${r.lv}</span>`:''}${r.sh?'<span>🛡️ عليها درع</span>':''}</div><div class="mlst">${tr||(r.real?'<span>ما عنده جيش بالمدينة</span>':'')}${r.rf?`<span>🛡️ تعزيزات ${fmt(r.rf)}</span>`:''}</div>${rs?`<div class="evrw">${rs}</div>`:''}</div>`}
 const W=r.kind==='gat';const RI={food:IC.food,wood:IC.wood,stone:IC.stone,gold:IC.gold};
 const t=r.pal?(r.ral?'🚩 حشد · ':'')+(r.rein?'🛡️ تعزيز قلعة الظلام':r.win?'👑 كسر حامية قلعة الظلام':'⚔️ ضربة على حامية قلعة الظلام'):W?`تقرير جمع · ${RNM[r.t]||''} مستوى ${r.lv}`:(r.def?(r.win?'🛡️ صدّيتوا الهجوم':'💀 سقط الدفاع'):(r.ral?'🚩 حشد · ':'')+(r.win?'⚔️ انتصار':'💀 هزيمة')+' على '+(r.kind==='city'?'مدينة '+escA(r.nm||''):BZL[r.bz]||'برابرة مستوى '+r.lv));
 const lt=Object.entries(r.loot||{}).filter(([,v])=>v>0).map(([k,v])=>`<span class="evr">${RI[k]||''}<b>${fmt(v)}</b></span>`).join('')+(r.it?evRw(r.it):'');
 return `<div class="mlr ${r.read?'':'un'} ${W?'gt':r.win?'w':'l'}"><div class="mlh"><b>${t}</b><small>${mlAgo(r.at)} · X:${r.x} Y:${r.y}</small></div>${W?'':`<div class="mlst"><span>قوتك ${fmt(Math.round(r.ap||0))}</span>${r.rein?'':`<span>${r.pal?'الحامية':'العدو'} ${fmt(Math.round(r.bp||0))}</span>`}<span>جرحى ${fmt(Object.values(r.wounded||{}).reduce((a,b)=>a+b,0))}</span></div>`}${lt?`<div class="evrw">${lt}</div>`:''}</div>`}
function mailWin(tab){if(tab){mlTab=tab;mlOpen=null;mlCmp=0}const M=mlS(),W=$('cwin');let body='';
 const cnt=c=>c==='rep'?(S.reports||[]).filter(r=>!r.read).length:M.l.filter(m=>m.c===c&&(!m.read||(m.att&&!m.got))).length;
 if(mlTab==='rep'){const R=S.reports||[];body=R.length?R.map(mlRep).join(''):'<p class="anote">ما فيه تقارير للحين. هاجم البرابرة أو اجمع موارد من الخريطة.</p>';R.forEach(r=>r.read=true)}
 else if(mlOpen){const m=M.l.find(x=>x.id===mlOpen);if(m){m.read=1;body=`<button class="abt" data-mback="1">‹ رجوع</button><div class="vsec mlbody"><h5>${escA(m.t)}</h5><small>${m.from?'من: '+escA(m.from)+' · ':''}${mlAgo(m.at)}</small><p>${escA(m.b)}</p>${m.att?`<div class="mlatt"><h6>المرفقات</h6>${evRw(m.att)}<button class="abt big ${m.got?'off':'gr'}" data-mget="${m.id}" ${m.got?'disabled':''}>${m.got?'✓ استلمت':'استلم'}</button></div>`:''}</div>`}}
 else if(mlTab==='per'&&mlCmp){body=`<button class="abt" data-mback="1">‹ رجوع</button><div class="vsec mlcmp"><label>إلى<input id="mlTo" maxlength="24" placeholder="اسم الحاكم"></label><label>الموضوع<input id="mlSub" maxlength="40"></label><label>الرسالة<textarea id="mlTx" maxlength="400" rows="5"></textarea></label><button class="abt big gr" data-msend="1">إرسال ✉️</button></div>`}
 else{const L=M.l.filter(m=>m.c===mlTab);
  body=(mlTab==='per'?'<button class="abt big" data-mnew="1">✏️ رسالة جديدة</button>':'')+(L.length?L.map(m=>`<button class="mli ${m.read?'':'un'}" data-mo="${m.id}"><i>${m.c==='sys'?'<img class="tic" src="ic_sys.webp" alt="">':m.c==='aly'?'<img class="tic" src="ic_shield.webp" alt="">':'<img class="tic" src="ic_mail.webp" alt="">'}</i><div><b>${escA(m.t)}</b><small>${m.from?escA(m.from)+' · ':''}${mlAgo(m.at)}</small></div>${m.att&&!m.got?'<em>🎁</em>':''}</button>`).join(''):`<p class="anote">${mlTab==='aly'?(S.ally?'ما فيه رسائل من التحالف.':'انضم لتحالف عشان توصلك رسائله.'):'ما فيه رسائل.'}</p>`)}
 const TB=[['per','<img class="tic" src="ic_mail.webp" alt=""> شخصي'],['rep','<img class="tic" src="ic_rep.webp" alt=""> التقارير'],['aly','<img class="tic" src="ic_shield.webp" alt=""> التحالف'],['sys','<img class="tic" src="ic_sys.webp" alt=""> النظام']];
 W.innerHTML=`<div class="abox mlbox" role="dialog" aria-label="البريد"><div class="ahead"><span class="gsp"></span><b>البريد</b><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="btabs evtabs">${TB.map(([k,n])=>{const c=cnt(k);return `<button class="${mlTab===k?'on':''}" data-mt="${k}">${n}${c&&mlTab!==k?`<i class="evdot">${c}</i>`:''}</button>`}).join('')}</div>
 <div class="ain">${body}${mlTab!=='rep'&&!mlOpen&&!mlCmp&&M.l.some(m=>m.c===mlTab&&m.att&&!m.got)?'<button class="abt big gr" data-mall="1">استلم الكل 🎁</button>':''}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=()=>{mlOpen=null;mlCmp=0;closeWin()};mlBadge();allBadges();save();
 W.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>mailWin(b.dataset.mt));
 W.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{mlOpen=+b.dataset.mo;mailWin()});
 W.querySelectorAll('[data-mback]').forEach(b=>b.onclick=()=>{mlOpen=null;mlCmp=0;mailWin()});
 W.querySelectorAll('[data-mnew]').forEach(b=>b.onclick=()=>{mlCmp=1;mailWin()});
 W.querySelectorAll('[data-mget]').forEach(b=>b.onclick=()=>{const m=M.l.find(x=>x.id===+b.dataset.mget);if(!m||m.got)return;m.got=1;evGive(m.att);G.toast('استلمت المرفقات 🎁');mailWin()});
 W.querySelectorAll('[data-mall]').forEach(b=>b.onclick=()=>{const tot={};M.l.filter(m=>m.c===mlTab&&m.att&&!m.got).forEach(m=>{m.got=1;m.read=1;for(const r in m.att)tot[r]=(tot[r]||0)+m.att[r]});evGive(tot);G.toast('استلمت كل المرفقات 🎁');mailWin()});
 const sb=W.querySelector('[data-msend]');if(sb)sb.onclick=()=>{const to=$('mlTo').value.trim(),su=$('mlSub').value.trim(),tx=$('mlTx').value.trim();if(to.length<2)return G.toast('اكتب اسم الحاكم');if(!tx)return G.toast('اكتب الرسالة');mlAdd('per','إلى '+to+(su?' · '+su:''),tx,null,0,S.name);M.l[0].read=1;mlCmp=0;G.toast('انرسلت الرسالة ✉️');mailWin()}}


/* ===== المتجر (مثل رايز): الجواهر والحزم بفلوس حقيقية (تشتغل بعد الإطلاق)، والباقي استبدال بالجواهر ===== */
let shTab='gem';
const GEMP=[[100,'3.99'],[500,'18.99'],[1200,'37.99'],[2500,'74.99'],[6500,'189.99'],[14000,'379.99']];

/* الحزم مثل رايز: بطاقة بصورة، مستويات أسعار، عدّاد، حد شراء، نقاط VIP، حزمة يومية، سلسلة، وحزم الصعود */
IC.vip='<img class="ic" src="vip_badge.webp?v=3" alt="VIP">';
const BP={d:'3.99',a:'18.99',b:'37.99',c:'74.99',e:'189.99'};
const BND=[
 {id:'daily',nm:'حزمة اليوم',per:'d',lim:1,T:[['d',1500,{gem:150,vip:100,sp_g60:3,food:50000,wood:50000}]]},
 {id:'hero',nm:'حزمة القائد',per:'w',lim:1,T:[['a',1400,{gem:1200,vip:500,gkey:3,book:10,sp_g60:5}],['b',1600,{gem:2500,vip:1000,gkey:6,book:25,sp_g480:2}],['c',1800,{gem:5000,vip:2000,gkey:12,book:50,sp_g480:5}],['e',2000,{gem:13000,vip:5000,gkey:30,book:120,sp_g1440:3}]]},
 {id:'build',nm:'حزمة البناء',per:'w',lim:1,T:[['a',1300,{gem:1200,vip:500,sp_b480:4,sp_b60:10,rp_stone3:5,rp_wood3:5}],['b',1500,{gem:2500,vip:1000,sp_b480:8,sp_b60:20,rp_stone3:10,rp_wood3:10}],['c',1700,{gem:5000,vip:2000,sp_b480:16,sp_b60:40,rp_stone3:20,rp_wood3:20}]]},
 {id:'war',nm:'حزمة الحرب',per:'w',lim:1,T:[['a',1300,{gem:1200,vip:500,sp_t480:4,sp_h480:2,rp_food3:5}],['b',1500,{gem:2500,vip:1000,sp_t480:8,sp_h480:4,rp_food3:10}],['c',1700,{gem:5000,vip:2000,sp_t480:16,sp_h480:8,rp_food3:20}]]},
 {id:'king',nm:'سلسلة الملك',chain:1,T:[['a',1200,{gem:1500,vip:800,gkey:4,sp_g480:3}],['b',1500,{gem:3500,vip:1500,gkey:8,sp_g480:6,rp_gold3:5}],['c',2000,{gem:8000,vip:3000,gkey:20,sp_g1440:3,rp_gold3:10}]]}];
const RISE=[10,15,20,25],RISE_T=[['b',2200,{gem:3000,vip:1500,sp_b480:10,sp_g480:5,gkey:5,rp_gold3:5}]];
let bnSel={};
function bnS(){S.shp=S.shp||{first:{},b:{}};const P=S.shp;P.bn=P.bn||{};P.rs=P.rs||null;
 const t=th();if(P.rs===null){P.rs={};const top=RISE.filter(m=>m<=t).pop();for(const m of RISE)if(m<=t)P.rs[m]=m===top?Date.now()+3*864e5:0}
 for(const m of RISE)if(m<=t&&P.rs[m]===undefined)P.rs[m]=Date.now()+3*864e5;return P}
const bnPer=p=>p==='d'?Math.floor(Date.now()/864e5):Math.floor(Date.now()/(7*864e5));
const bnEnd=p=>p==='d'?(bnPer('d')+1)*864e5:(bnPer('w')+1)*7*864e5;
function bnGot(B,k){const P=bnS(),r=P.bn[B.id+':'+k];return r&&(!B.per||r.p===bnPer(B.per))?r.n:0}
function bnLeft(ms){ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);return d?`${d} يوم ${h} ساعة`:`${h} ساعة ${m} دقيقة`}
function bnGive(R){const r={...R};if(r.vip){vipS().pts+=r.vip;delete r.vip}evGive(r)}
function bnCard(B,tiers,cur,opt){const [k,val,R]=tiers[cur],lim=opt.lim||B.lim||1,got=opt.got,done=got>=lim;
 return `<div class="vsec bnc ${done?'dn':''}"><div class="bnban" style="background-image:url(bn_${opt.img||B.id}.webp)"><i class="bnval">${val}٪</i><b>${opt.nm||B.nm}</b>${opt.tm?`<span class="bntm">⏳ ${opt.tm}</span>`:''}</div>
 ${tiers.length>1?`<div class="bntiers">${tiers.map((t,i)=>`<button class="${i===cur?'on':''} ${opt.lock&&opt.lock(i)?'lkd':''}" data-bt="${B.id}:${i}">${BP[t[0]]} ريال</button>`).join('')}</div>`:''}
 ${evRw(R)}<div class="bnft"><small>${opt.note||`باقي ${lim-got}/${lim}`}</small><button class="abt big gr ${done||opt.blocked?'off':''}" data-bb="${B.id}:${cur}" ${done||opt.blocked?'disabled':''}>${done?'✓ اشتريتها':opt.blocked?opt.blocked:BP[k]+' ريال'}</button></div></div>`}
function bnHtml(){const P=bnS(),now=Date.now();let h='<p class="anote">حزم بقيمة أكبر بواجد من سعرها، وكل حزمة تعطيك نقاط VIP. الدفع الحقيقي يشتغل بعد الإطلاق.</p>';
 for(const o of ((GCFG&&GCFG.offers)||[])){if(o.off||!(o.until>now)||!BP[o.p])continue;const lim=o.lim||9999;h+=bnCard({id:'of_'+o.id,lim},[[o.p,o.val||500,o.att||{}]],0,{nm:'🔥 '+o.nm,img:o.img||'king',tm:bnLeft(o.until-now),got:bnGot({id:'of_'+o.id},'0'),note:o.lim?undefined:'عرض محدود بوقت'})}
 for(const m of RISE){const u=P.rs[m];if(u&&u>now)h+=bnCard({id:'rise'+m,lim:1},RISE_T,0,{nm:`حزمة الصعود · القاعة ${m}`,img:'rise',tm:bnLeft(u-now),got:bnGot({id:'rise'+m},'0')})}
 for(const B of BND){if(B.chain){const st=P.bn.king|0;if(st>=B.T.length){h+=`<div class="vsec bnc dn"><div class="bnban" style="background-image:url(bn_king.webp)"><b>${B.nm}</b></div><p class="anote">✓ خلصت السلسلة كاملة</p></div>`;continue}
   {const c=bnSel[B.id]!=null?Math.min(bnSel[B.id],B.T.length-1):st;h+=bnCard(B,B.T,c,{got:c<st?99:0,lock:i=>i>st,blocked:c>st?'اشترِ اللي قبلها أول':null,nm:`${B.nm} · ${c+1}/${B.T.length}`,note:c>st?'تنفتح بعد ما تشتري الحزمة اللي قبلها':c<st?'اشتريتها ✓':st+1<B.T.length?'اشترِ هذي عشان تنفتح اللي بعدها بقيمة أكبر':'آخر حزمة بالسلسلة'})}continue}
  const cur=Math.min(bnSel[B.id]||0,B.T.length-1);h+=bnCard(B,B.T,cur,{got:bnGot(B,cur),tm:bnLeft(bnEnd(B.per)-now)})}
 return h}
function bnBind(W){W.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>{const [id,i]=b.dataset.bt.split(':');bnSel[id]=+i;shopWin()});
 W.querySelectorAll('[data-bb]').forEach(b=>b.onclick=()=>G.toast('الدفع الحقيقي يشتغل بعد إطلاق اللعبة على آبل 🍎'))}
const SPD=[60,180,480,1440,4320,10080].map(m=>[m,gemsFor(m*60)]);
const SHPO=[{h:8,g:300,nm:'درع ٨ ساعات'},{h:24,g:750,nm:'درع ٢٤ ساعة'},{h:72,g:1800,nm:'درع ٣ أيام'},{h:168,g:3600,nm:'درع ٧ أيام'}];
const UPG=[['gkey',1000],['book',200],['rp_food3',275],['rp_wood3',275],['rp_stone3',275],['rp_gold3',275],['rp_food2',110],['rp_wood2',110],['rp_stone2',110],['rp_gold2',110]];
const HBADGE=[10,1000];
function shGo(it){if(it.g>S.gems){G.toast('جواهرك ما تكفي');shopWin('gem');return false}S.gems-=it.g;return true}
/* نافذة العدد: تختار من ١ لين ١٠٠ ويطلع لك المجموع بالجواهر */
function shQty(W,id,g,done,nm){const box=W.querySelector('.shbox');if(!box)return;const o=box.querySelector('.shq');if(o)o.remove();
 const mx=100;let n=1;const d=document.createElement('div');d.className='shq';
 d.innerHTML=`<div class="shqb" role="dialog" aria-label="اختر العدد"><button class="ax shqx" aria-label="إغلاق">✕</button><b class="shqn">${nm||itNm(id)}</b>${id?`<div class="shqi">${itTile(id,itInfo(id)||{nm:id},1)}</div>`:''}<p class="shqp">${IC.gem} ${fmt(g)} للحزمة</p>
 <div class="slide"><button class="qm" aria-label="أقل">−</button><input type="range" class="qr" min="1" max="${mx}" value="1" aria-label="العدد"><button class="qp" aria-label="أكثر">+</button><output class="qo">1</output></div>
 <p class="shqt">المجموع: ${IC.gem} <b class="qt">${fmt(g)}</b></p><button class="abt big gem qb">ادفع ${IC.gem} <b class="qb2">${fmt(g)}</b></button></div>`;
 box.appendChild(d);const $q=s=>d.querySelector(s),R=$q('.qr');
 const up=()=>{R.value=n;$q('.qo').textContent=n;$q('.qt').textContent=fmt(g*n);$q('.qb2').textContent=fmt(g*n);$q('.shqt').classList.toggle('no',g*n>S.gems)};
 R.oninput=()=>{n=+R.value;up()};$q('.qm').onclick=()=>{n=Math.max(1,n-1);up()};$q('.qp').onclick=()=>{n=Math.min(mx,n+1);up()};
 const cl=()=>d.remove();$q('.shqx').onclick=cl;d.onclick=e=>{if(e.target===d)cl()};
 $q('.qb').onclick=()=>{if(!shGo({g:g*n}))return;cl();done(n)};up()}
function shCard(img,nm,sub,btn){return `<div class="shc"><div class="shi">${img}</div><b>${nm}</b>${sub?`<small>${sub}</small>`:''}${btn}</div>`}
const shGemBtn=(g,a)=>`<button class="abt gem" ${a}>${IC.gem}<b>${fmt(g)}</b></button>`;
/* تحديث النافذة بدون إعادة بنائها (عشان ما تهتز) */
function domMorph(a,b){if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName){a.replaceWith(b);return}
 if(a.nodeType===3){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
 if(a.nodeType!==1)return;
 for(const at of [...a.attributes])if(!b.hasAttribute(at.name))a.removeAttribute(at.name);
 for(const at of [...b.attributes])if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value);
 if(a.tagName==='INPUT')return;
 const A=[...a.childNodes],B=[...b.childNodes];
 for(let k=0;k<B.length;k++){if(k<A.length)domMorph(A[k],B[k]);else a.appendChild(B[k])}
 for(let k=B.length;k<A.length;k++)A[k].remove()}
function shopWin(tab){if(tab)shTab=tab;const W=$('cwin'),sc=W.querySelector('.ain')?W.querySelector('.ain').scrollTop:0;let body='';S.shp=S.shp||{first:{},b:{}};const SP=S.shp;
 if(shTab==='gem'){body=`<p class="anote">أول شراء لكل باقة يعطيك ضعف الجواهر. الدفع الحقيقي يشتغل بعد إطلاق اللعبة على متجر آبل.</p><div class="shg">${GEMP.map(([n,p],i)=>shCard(`<div class="gpk ${i>3?'big':''}"><img src="gp${i+1}.webp?v=2" alt=""><i class="tw"></i><i class="tw t2"></i>${i>2?'<i class="tw t3"></i>':''}</div>`,`${fmt(n)} جوهرة`,SP.first[n]?'':`<em class="shx2">×٢ أول شراء</em>`,`<button class="abt gr" data-gp="${i}">${p} ريال</button>`)).join('')}</div>`}
 else if(shTab==='bun'){body=bnHtml()}
 else if(shTab==='spd'){body=[['g','عام'],['b','البناء'],['t','التدريب'],['r','البحث']].map(([k,n])=>`<div class="vsec"><h5>تسريع ${n}</h5><div class="shg">${SPD.map(([m,g])=>{const id='sp_'+k+m,x=itInfo(id)||{};return shCard(itTile(id,x,1),durT(m),'',shGemBtn(g,`data-sp="${id}" data-g="${g}"`))}).join('')}</div></div>`).join('')}
 else if(shTab==='heal'){const l=shLeft();body=`<div class="vsec"><h5>تسريع العلاج</h5><div class="shg">${SPD.map(([m,g])=>{const id='sp_h'+m,x=itInfo(id)||{};return shCard(itTile(id,x,1),durT(m),'',shGemBtn(g,`data-sp="${id}" data-g="${g}"`))}).join('')}</div></div>
  <div class="vsec"><h5>درع السلام</h5><p class="anote">${l?'مدينتك محمية، باقي '+shFmt(l)+'. الدرع الجديد يحل محل القديم.':'مدينتك بدون حماية.'}</p><div class="shg">${SHPO.map((o,i)=>shCard('<img src="ic_shield.webp" alt="" style="width:46px">',o.nm,'',shGemBtn(o.g,`data-shp="${i}"`))).join('')}</div></div>`}
 else if(shTab==='bst'){body=Object.keys(BSTK).filter(k=>k!=='sh').map(k=>`<div class="vsec"><h5>${BSTK[k]}</h5>${(()=>{const a=bstAct(k);return a?`<p class="anote">شغّال الحين ${Math.round(a.v*100)}٪، باقي ${bttl(a.e-Date.now())}</p>`:''})()}<div class="shg">${Object.keys(BST).filter(id=>BST[id].k===k).map(id=>{const x=itInfo(id);return shCard(itTile(id,x,1),x.nm.replace(/^[^٠-٩]*/,''),'',shGemBtn(BST[id].g,`data-up="${id}" data-g="${BST[id].g}"`))}).join('')}</div></div>`).join('')}
 else if(shTab==='upg'){const own=(S.heroes||[]).filter(k=>HEROES[k]);body=`<div class="vsec"><h5>المفاتيح والكتب والموارد</h5><div class="shg">${UPG.map(([id,g])=>{const x=itInfo(id)||{nm:id};return shCard(itTile(id,x,1),x.nm,'',shGemBtn(g,`data-up="${id}" data-g="${g}"`))}).join('')}</div></div>
  <div class="vsec"><h5>شارات القادة</h5><p class="anote">${HBADGE[0]} شارات للقائد اللي تختاره، تطوّر فيها نجومه.</p><div class="shg">${own.map(k=>shCard(`<img src="lf_${HX(k)}.webp" alt="" class="shhf">`,HEROES[k].nm,`عندك ${(S.hsh&&S.hsh[k])|0} شارة`,shGemBtn(HBADGE[1],`data-hb="${k}"`))).join('')}</div></div>`}
 else if(shTab==='cas'){const K=skinS();body=`<p class="anote">اشترِ القلعة هنا، وبعدها استخدمها من صفحة الحاكم ← مظاهر القلعة.</p><div class="shg cas">${SKINS.filter(k=>skMode(k)==='sale').map(k=>{const o=skOwn(k);return `<div class="shc cs" id="shs_${k.id}"><div class="shi"><img src="${skImg(k.id)}" alt=""></div><b>${k.nm}</b><small>${k.tx}</small>${o==='p'?'<i class="sko">✓ دائم</i>':`${o?`<i class="sko">باقي ${Math.ceil((o-Date.now())/864e5)} يوم</i>`:'<i class="sko" style="visibility:hidden">-</i>'}<button class="abt" data-sk30="${k.id}"><span>٣٠ يوم</span>${IC.gem}<b>${fmt(skP(k,'p30'))}</b></button><button class="abt gem" data-skp="${k.id}"><span>دائم</span>${IC.gem}<b>${fmt(skP(k,'pp'))}</b></button>`}</div>`}).join('')}</div>`}
 else if(shTab==='spc'){body=`<div class="vsec"><h5>✏️ تغيير الاسم</h5><p class="anote">اسمك الحين: <b>${escA(S.name)}</b></p><input id="shNm" maxlength="16" placeholder="الاسم الجديد" class="shin"><button class="abt big gem" data-rn="1">${IC.gem} 500 غيّر الاسم</button></div>
  ${(()=>{const I=window.WMap&&WMap.inv?WMap.inv():{tpA:0,tpR:0};if(window.WMap&&WMap.invOk&&!WMap.invOk()&&!(Date.now()-(shopWin.tpS||0)<1e4)){shopWin.tpS=Date.now();/* محاولة كل ١٠ ثواني بس — كانت تعلّق اللعبة لو السيرفر ما رد */WMap.sync().then(()=>{if(shTab==='spc'&&$('cwin').querySelector('.shbox'))shopWin()})}return `<div class="vsec"><h5>🗺️ نقل المدينة</h5><p class="anote">لازم كل جيوشك تكون داخل المدينة.</p>
   <div class="accr"><span>🎲 نقل عشوائي<br><small>لمكان عشوائي بالخريطة</small></span><button class="abt ${I.tpR>0?'gr':'gem'}" data-tp="rnd">${I.tpR>0?`استخدم (عندك ${I.tpR})`:`${IC.gem} 500`}</button></div>
   <div class="accr"><span>📍 نقل متقدم (عندك ${I.tpA})<br><small>افتح الخريطة واضغط على أي أرض فاضية تبيها${I.tpA>0?'':' — بـ 1,500 جوهرة'}</small></span></div></div>`})()}`}
 const TB=[['gem',`${IC.gem} الجواهر`],['bun','<img class="tic" src="ic_gift.webp" alt=""> الحزم'],['spd','<img class="tic" src="ic_speed.webp" alt=""> التسريعات'],['heal','<img class="tic" src="ic_heal.webp" alt=""> الشفاء والحماية'],['bst','<img class="tic" src="ic_swords.webp" alt=""> تعزيزات'],['upg','<img class="tic" src="ic_upg.webp" alt=""> التطويرات'],['cas','<img class="tic" src="ic_th.webp" alt=""> القلاع'],['spc','<img class="tic" src="ic_crown.webp" alt=""> مميزات']];
 const _h=`<div class="abox shbox" role="dialog" aria-label="المتجر"><div class="ahead"><span class="gsp"></span><b>المتجر</b><span class="shgm">${IC.gem} ${fmt(S.gems)}</span><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="btabs evtabs shtabs">${TB.map(([k,n])=>`<button class="${shTab===k?'on':''}" data-st="${k}">${n}</button>`).join('')}</div><div class="ain">${body}</div></div>`;const _o=W.querySelector('.shbox');if(_o&&!tab&&W.classList.contains('on')){const _t=document.createElement('div');_t.innerHTML=_h;domMorph(_o,_t.firstElementChild)}else W.innerHTML=_h;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;if(!tab&&W.querySelector('.ain').scrollTop!==sc)W.querySelector('.ain').scrollTop=sc;
 const Q=(s,f)=>W.querySelectorAll(s).forEach(b=>b.onclick=()=>f(b));
 Q('[data-st]',b=>shopWin(b.dataset.st));
 Q('[data-gp]',()=>G.toast('الدفع الحقيقي يشتغل بعد إطلاق اللعبة على آبل 🍎'));
 if(shTab==='bun')bnBind(W);
 Q('[data-sp]',b=>shQty(W,b.dataset.sp,+b.dataset.g,n=>{itAdd(b.dataset.sp,n);save();hud();G.toast(`انضاف ${n>1?n+' × ':''}${itNm(b.dataset.sp)} للعناصر ⚡`);shopWin()}));
 Q('[data-up]',b=>shQty(W,b.dataset.up,+b.dataset.g,n=>{itAdd(b.dataset.up,n);save();hud();G.toast(`انضاف ${n>1?n+' × ':''}${itNm(b.dataset.up)} للعناصر`);shopWin()}));
 Q('[data-shp]',b=>{const o=SHPO[+b.dataset.shp];if(!shGo(o))return;S.shield=Date.now()+o.h*36e5;save();hud();shUI();G.toast('تفعّل '+o.nm+' 🛡️');shopWin()});
 Q('[data-hb]',b=>{const k=b.dataset.hb;shQty(W,null,HBADGE[1],n=>{S.hsh=S.hsh||{};S.hsh[k]=(S.hsh[k]||0)+HBADGE[0]*n;save();hud();G.toast(`انضافت ${HBADGE[0]*n} شارة لـ${HEROES[k].nm}`);shopWin()},`${HBADGE[0]} شارات لـ${HEROES[k].nm}`)});
 const skB=(id,perm)=>{const k=SKINS.find(x=>x.id===id),K=skinS(),pr=skP(k,perm?'pp':'p30');if(!shGo({g:pr}))return;const cur=K.own[id];K.own[id]=perm?'p':Math.max(Date.now(),typeof cur==='number'?cur:0)+30*864e5;save();hud();G.toast(`اشتريت ${k.nm} 🎉 استخدمها من مظاهر القلعة`);shopWin()};
 Q('[data-sk30]',b=>skB(b.dataset.sk30,0));Q('[data-skp]',b=>skB(b.dataset.skp,1));
 Q('[data-rn]',async()=>{const v=($('shNm').value||'').trim().slice(0,16);if(v.length<2)return G.toast('اكتب اسم من حرفين أو أكثر');if(S.gems<500){shGo({g:500});return}if(CloudSave&&CloudSave.norm&&CloudSave.norm(v)===CloudSave.norm(S.name))return G.toast('هذا اسمك الحين');if(!await nameOk('names',v,S.name))return;if(!shGo({g:500}))return;S.name=v;save();hud();G.toast('صار اسمك '+S.name);shopWin()});
 Q('[data-tp]',b=>{if(!(window.WMap&&WMap.tele))return G.toast('افتح الخريطة مرة وحدة أول');b.disabled=true;WMap.tele('rnd').then(()=>{save();hud();shopWin()})});
 if(tab==='cas'&&shopWin.sk){const e=W.querySelector('#shs_'+shopWin.sk);if(e)e.scrollIntoView({block:'center'});shopWin.sk=null}}

/* ===== الحلقة ===== */
function hud(){try{chatBar()}catch(e){}
 const pw0=power();setTx($('cpw'),String(fmt(pw0)));setTx($('cviplv'),String(vipLv()));S.st=S.st||{};if(pw0>(S.st.hp|0))S.st.hp=pw0;qBadge();try{evBadge()}catch(e){}try{mlBadge()}catch(e){}
 {const h=['food','wood','stone','gold'].map(r=>`<div class="rp ${r==='stone'&&th()<6||r==='gold'&&th()<10?'lock':''}">${IC[r]}<span>${fmtR(S.res[r])}</span></div>`).join('')+`<div class="rp gm">${IC.gem}<span>${fmtR(S.gems)}</span></div>`,E=$('cres');if(E._h!==h){E.innerHTML=h;E._h=h}}
}

/* ===== العمال: يمشون بين المباني، وأي مبنى ينبني يروح له عامل ويطرق بالمطرقة ===== */
const WK={cw:254,ch:300,h:84,spd:55};let WKS=[],wkRAF=0,wkLast=0;
function wkSpot(b){const n=T[b.t].n;return [b.i+n*.5+(Math.random()-.5)*n*.4,b.j+n+.7]}
function wkFree(){for(let k=0;k<40;k++){const i=Math.random()*N,j=Math.random()*N;if(okT(Math.floor(i),Math.floor(j))&&!S.blds.some(b=>{const n=T[b.t].n;return !T[b.t].deco&&i>b.i-.3&&i<b.i+n+.3&&j>b.j-.3&&j<b.j+n+.3}))return [i,j]}return [N/2,N/2+8]}
/* طريق العامل: يلف حول المباني بدل ما يمشي من تحتها */
function wkBlocked(){const G=new Uint8Array(N*N);for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(!okT(i,j))G[i*N+j]=1;
 for(const b of S.blds){if(T[b.t].deco||b.t==='road')continue;const n=T[b.t].n;for(let i=Math.max(0,Math.floor(b.i));i<Math.min(N,b.i+n);i++)for(let j=Math.max(0,Math.floor(b.j));j<Math.min(N,b.j+n);j++)G[i*N+j]=1}return G}
function wkLOS(G,a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d*3);for(let k=1;k<n;k++){const i=Math.floor(a[0]+(b[0]-a[0])*k/n),j=Math.floor(a[1]+(b[1]-a[1])*k/n);if(i<0||j<0||i>=N||j>=N||G[i*N+j])return false}return true}
function wkPath(a,b){const G=wkBlocked(),id=(i,j)=>i*N+j;let si=Math.floor(a[0]),sj=Math.floor(a[1]),ti=Math.floor(b[0]),tj=Math.floor(b[1]);
 if(wkLOS(G,a,b))return [b];
 const prev=new Int32Array(N*N).fill(-1),q=[id(si,sj)];prev[q[0]]=q[0];let got=-1,h=0;
 const D=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 while(h<q.length){const c=q[h++],ci=Math.floor(c/N),cj=c%N;if(ci===ti&&cj===tj){got=c;break}
  for(const [di,dj] of D){const ni=ci+di,nj=cj+dj;if(ni<0||nj<0||ni>=N||nj>=N)continue;const k=id(ni,nj);if(prev[k]!==-1||G[k])continue;
   if(di&&dj&&(G[id(ci+di,cj)]||G[id(ci,cj+dj)]))continue;prev[k]=c;q.push(k)}}
 if(got<0)return [b];
 const cells=[];for(let c=got;c!==prev[c];c=prev[c])cells.unshift([Math.floor(c/N)+.5,c%N+.5]);cells[cells.length-1]=b;
 /* نختصر الزوايا اللي ما تحتاج */
 const out=[];let cur=a,k=0;while(k<cells.length){let far=k;for(let m=cells.length-1;m>k;m--)if(wkLOS(G,cur,cells[m])){far=m;break}out.push(cells[far]);cur=cells[far];k=far+1}
 return out}
function wkGo(w,tg){w.tg=tg;w.path=tg?wkPath([w.i,w.j],tg):null}
function wkZ(w){let z=Math.round((w.i+w.j)*10)+3;const u=w.i-w.j;
 for(const b of S.blds){if(T[b.t].deco||b.t==='road')continue;const n=T[b.t].n,v=b.i-b.j;if(u<v-n-1.2||u>v+n+1.2)continue;
  if(w.i>=b.i+n-.05||w.j>=b.j+n-.05)z=Math.max(z,Math.round((b.i+b.j+2*n)*10)+2)}return z}
/* مكان بعيد داخل السور: العامل يتجول في كل المدينة رايح جاي */
function wkFar(w){let best=null,bd=-1;for(let k=0;k<6;k++){const p=wkFree(),d=Math.hypot(p[0]-w.i,p[1]-w.j);if(d>bd&&d<34){bd=d;best=p}}return best||wkFree()}
function wkInit(){if(CLR){WKS=[];return}const L=$('wks');if(!L)return;L.innerHTML='';WKS=[];
 for(let k=0;k<2;k++){const p=wkFree(),e=document.createElement('div');e.className='wk';L.appendChild(e);WKS.push({e,i:p[0],j:p[1],tg:null,job:null,ph:Math.random()*8,idle:Math.random()*2,flip:false,row:0})}}
/* الأداء: نتأكد المدينة ظاهرة مرة كل ثلث ثانية بس (بدل كل فريم) */
let cvT=0,cvV=false;function cityVis(){const n=performance.now();if(n-cvT>300){cvT=n;cvV=!!(root&&root.getClientRects().length)}return cvV}
function wkStep(now){
 if(!$('wks')||!root||!cityVis()){wkRAF=0;return}
 if(!WKS.length||!WKS[0].e.isConnected)wkInit();
 const dt=Math.min(.1,(now-(wkLast||now))/1000);wkLast=now;
 const builds=S.jobs.filter(j=>j.kind==='build'&&j.bid!=='wall');
 for(const w of WKS){
  if(w.job&&!builds.includes(w.job)){w.job=null;wkGo(w,null);w.idle=.5}
  if(!w.job){const j=builds.find(j=>!WKS.some(o=>o.job===j));if(j){const b=S.blds.find(x=>x.id===j.bid);if(b){w.job=j;wkGo(w,wkSpot(b));w.idle=0}}}
  if(!w.tg){w.idle-=dt;if(w.idle<=0){const bs=S.blds.filter(b=>!T[b.t].deco);wkGo(w,Math.random()<.25&&bs.length?wkSpot(bs[Math.floor(Math.random()*bs.length)]):wkFar(w))}}
  let mode='stand';
  if(w.tg){if(!w.path||!w.path.length)w.path=[w.tg];let wp=w.path[0];if(w.path.length>1&&Math.hypot(wp[0]-w.i,wp[1]-w.j)<.12){w.path.shift();wp=w.path[0]}
   const di=wp[0]-w.i,dj=wp[1]-w.j,d=Math.hypot(di,dj)+(w.path.length>1?1:0);
   if(d>.08){const sdx=(di-dj)*TW/2,sdy=(di+dj)*TH/2,pl=Math.hypot(sdx,sdy)||1,mv=Math.min(pl,WK.spd*dt),f=mv/pl;
    w.i+=di*f;w.j+=dj*f;w.flip=sdx<0;w.row=sdy<0?1:0;
    /* سرعة الخطوة مربوطة بالمسافة: دورة ٨ صور = خطوتين = ٠.٨ من طول العامل، فالرجل ما تتزحلق */
    w.ph=(w.ph+mv/(WK.h*.9)*8)%8;mode='walk'}
   else if(w.job){mode='work';w.ph=(w.ph+dt*9)%8;w.flip=false}
   else{wkGo(w,null);w.idle=.4+Math.random()*1.4}}
  const x=X(w.i,w.j),y=Y(w.i,w.j),h=WK.h,wd=h*WK.cw/WK.ch,row=mode==='work'?2:w.row,c=mode==='stand'?0:Math.floor(w.ph)%8;
  const st=w.e.style;st.left=(x-wd/2)+'px';st.top=(y-h)+'px';st.width=wd+'px';st.height=h+'px';st.zIndex=wkZ(w);
  st.backgroundSize=`${wd*8}px ${h*3}px`;st.backgroundPosition=`${-c*wd}px ${-row*h}px`;const bob=mode==='walk'?-Math.abs(Math.sin(w.ph/8*Math.PI*2))*h*.035:0;st.transform=`translateY(${bob}px)`+(w.flip?' scaleX(-1)':'');
 }
 wkRAF=requestAnimationFrame(wkStep)}
let ftF=0;setInterval(()=>{if(!root||root.classList.contains('far')||!cityVis())return;ftF=(ftF+1)%4;document.querySelectorAll('#city .ftw').forEach(e=>e.dataset.f=ftF)},160);
function wkStart(){wkInit();if(!wkRAF){wkLast=0;wkRAF=requestAnimationFrame(wkStep)}}
const shLeft=()=>Math.max(0,(S.shield||0)-Date.now());
const shFmt=ms=>{const t=Math.floor(ms/1000),d=Math.floor(t/86400),h=Math.floor(t%86400/3600),m=Math.floor(t%3600/60),sc=t%60;return `${String(d*24+h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sc).padStart(2,'0')}`};
function shUI(){try{bstUI()}catch(_){}const e=$('cshd');if(!e)return;const l=shLeft();e.dir=l?'ltr':'rtl';e.classList.toggle('off',!l);e.textContent=l?'🛡️ '+shFmt(l):'🛡️ بدون حماية'}
/* درع السلام مثل رايز: تشتريه بالجواهر ويحمي مدينتك */
const SHOPT=[{h:8,g:300,nm:'درع ٨ ساعات'},{h:24,g:750,nm:'درع ٢٤ ساعة'},{h:72,g:1800,nm:'درع ٣ أيام'}];
function shieldWin(){const l=shLeft();
 win('🛡️ درع السلام',`<p class="desc">${l?`مدينتك محمية، باقي <b dir="ltr">${shFmt(l)}</b>.`:'مدينتك بدون حماية.'} الدرع يمنع أي أحد يهاجم مدينتك أو يستكشفها. إذا هاجمت مدينة لاعب ثاني أو أرسلت كشّاف عليها ينكسر درعك. الهجوم على البرابرة وجمع الموارد ما يكسره.</p>
 ${SHOPT.map((o,k)=>`<div class="mrow" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:8px 0"><b>${o.nm}</b><button class="bt gold" data-sh="${k}">${IC.gem} ${o.g}</button></div>`).join('')}
 <p class="desc" style="opacity:.75">إذا عندك درع شغّال، الدرع الجديد يحل محله.</p><div id="pvdef"></div>`);defBind();pvState().then(defBind);
 document.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>{const o=SHOPT[+b.dataset.sh];if(S.gems<o.g)return G.toast('جواهرك ما تكفي');S.gems-=o.g;S.shield=Date.now()+o.h*36e5;save();hud();shUI();closeWin();G.toast('تفعّل '+o.nm)})}
function breakShield(){if(shLeft()){S.shield=0;save();shUI();G.toast('انكسر درعك')}}
function tick(){shUI();if(S&&S.inc&&S.inc.length)incTick();
 const now=Date.now(),dt=(now-(S.tickAt||now))/1000;S.tickAt=now;
 if(devOn()){for(const r of ['food','wood','stone','gold'])S.res[r]=999999999;S.gems=999999999}
 /* الإنتاج يتجمّع في المبنى لين تجمعه من الفقاعة (حده ٨ ساعات) */
 for(const b of S.blds){const d=T[b.t];if(d.prod&&b.lv>0){const rt=d.rate(b.lv)*(1+bon('prod_'+d.prod));b.st=Math.min(rt*8,(b.st||0)+rt*dt/3600)}}
 let ch=false;const upd=[],pw0=power();
 for(const j of [...S.jobs]){if(j.end<=now){
  S.jobs.splice(S.jobs.indexOf(j),1);ch=true;
  if(j.kind==='heal'){hRet(j.T,j.TT);stA('heal',Object.values(j.T).reduce((a,b)=>a+b,0));G.toast(`تعالج ${Object.values(j.T).reduce((a,b)=>a+b,0)} جندي ورجعوا للجيش`)}
  else if(j.kind==='res'){S.acad=S.acad||{};S.acad[j.rid]=(S.acad[j.rid]|0)+1;const x=AK[j.rid];G.toast(x.mx===1?`انفتح ${x.nm} ⚔️`:`خلص بحث ${x.nm} — مستوى ${S.acad[j.rid]} 📜`);acadRe()}
  else if(j.kind==='train'){syncTiers();S.troops[j.u]+=j.n;S.tiers[j.u][j.ti||0]+=j.n;try{evAdd('war',j.n/10)}catch(e){}G.toast(`خلص تدريب ${j.n} من ${UNITS[j.u].nm}`)}
  else if(j.bid==='wall'){S.wall++;G.toast(`سور المدينة صار مستوى ${S.wall}`);tev('built','wall');upd.push('wall')}
  else{const b=S.blds.find(x=>x.id===j.bid);if(b){b.lv++;G.toast(j.isNew?`تم بناء ${T[b.t].nm}`:`${T[b.t].nm} صار مستوى ${b.lv}`);tev('built',b.t);upd.push(b)}}
 }}
 const bk=bubKey();if(ch)drawBlds();if(upd.length){const dp=Math.max(0,power()-pw0);upd.forEach((b,i)=>upFx(b,i?0:dp))}else if((S.jobs.length||bk!==S._bk)&&cityVis()){scafSync();overlay()}/* ٢٠ ديسمبر: ما نحدّث رسم المدينة وهي مخفية (الخريطة مفتوحة) */S._bk=bk;
 if(!S.items||!S.items.devAc)acDev();
 hud();if(++S._n%8===0)save();
}
function refresh(){drawBlds();hud();save()}

function open(c){
 civ=G.CIVS.find(x=>x.id===c.id);
 S=load();if(!S||S.civ!==civ.id){S=fresh();let h0=null;try{h0=localStorage.getItem('sahra_h0')}catch(e){}if(h0&&HEROES[h0]){S.hero0=h0;S.heroes=[h0];S.team=[h0]}}try{localStorage.removeItem('sahra_h0')}catch(e){}S.blds=S.blds.filter(b=>T[b.t]);S.jobs=(S.jobs||[]).filter(j=>!String(j.bid).match(/^\d+$/)||S.blds.some(b=>b.id==j.bid)||j.bid==="wall");if(S.jobs.some(j=>j.bid==='wall')){/* كان يرقّي السور: نرجّع له موارده */const c=costUp('wall',Math.max(1,S.wall|0));for(const k in c)S.res[k]=(S.res[k]||0)+c[k];S.jobs=S.jobs.filter(j=>j.bid!=='wall')}
 S.wounded=S.wounded||{inf:0,arc:0,cav:0,sie:0};S.reports=S.reports||[];/* ترجيع جيش الحاكم اللي ضاع بخطأ تعدد الجيوش (٢٥ نوفمبر) — مرة وحدة لحسابه بس */
 if(!S.fix1&&S.name==='الحاكم238489929'){S.troops={inf:96693,arc:149899,cav:66149,sie:28195};S.away=null;S.fix1=1}
 if(!S.fix3&&S.name==='الحاكم238489929'){S.tiers={};for(const u in S.troops)S.tiers[u]=[0,0,0,0,S.troops[u]];S.fix3=1;S.fix2=1}
 if(!S.fix2&&S.name==='الحاكم238489929'){S.tiers={};for(const u in S.troops)S.tiers[u]=[0,0,0,0,S.troops[u]];S.fix2=1}
 if(S.away){/* ٢١ ديسمبر: الجيوش اللي تجمع تبقى برا لين يخلص الجمع (الخريطة ترجّعها)، والباقي يرجع */let keep={};try{for(const e of JSON.parse(localStorage.getItem('sahra_gat')||'[]'))for(const u in (e&&e.T)||{})keep[u]=(keep[u]||0)+e.T[u]}catch(e){}/* جيوش الحشد تبقى برا بعد (كانت ترجع وتنحسب مرتين) */try{for(const p of (S.rl&&S.rl.parts)||[])for(const u in p[1]||{})keep[u]=(keep[u]||0)+p[1][u]}catch(e){}/* التعزيز عند أعضاء التحالف يبقى برا */for(const q of Object.values(S.rfo||{}))for(const u in q.T)keep[u]=(keep[u]||0)+q.T[u];
 const left={};for(const u in S.away){const k=Math.min(S.away[u]||0,keep[u]||0);left[u]=k;syncTiers();awayBack(u,S.away[u]-k,true);S.troops[u]=(S.troops[u]||0)+(S.away[u]-k)}S.away=Object.values(left).some(v=>v>0)?left:null}
 if(S.v<2){for(const b of S.blds){const n=T[b.t].n;if(b.i+n>18&&b.j+n>18){const sp=freeSpot({...b,i:8,j:8});if(sp){b.i=sp.i;b.j=sp.j}}}S.v=2}
 if(S.v<4){for(const b of S.blds){const n=T[b.t].n;if(b.i+n>N-5&&b.j<GJ+3&&b.j+n>GJ-3){const sp=freeSpot({...b,i:10,j:10});if(sp){b.i=sp.i;b.j=sp.j}}}S.v=4}
 if(S.v<3){for(const b of S.blds){const n=T[b.t].n;if(GROVES.some(([a0,a1,b0,b1])=>b.i<a1&&b.i+n>a0&&b.j<b1&&b.j+n>b0)){const sp=freeSpot({...b,i:10,j:12});if(sp){b.i=sp.i;b.j=sp.j}}}S.v=3}
 if((S.grid|0)!==N){const d=Math.round((N-((S.grid|0)||26))/2);for(const b of S.blds){b.i+=d;b.j+=d}S.grid=N}
 if((S.thBig|0)<2){const t=S.blds.find(b=>b.t==='th'),d=2-(S.thBig|0);if(t){t.i=Math.max(2,t.i-d);t.j=Math.max(2,t.j-d);for(const b of S.blds){if(b===t)continue;if(occTh(b,t)){const sp=freeSpot({...b,i:b.i,j:b.j});if(sp){b.i=sp.i;b.j=sp.j}}}}S.thBig=2}
 if((S.thBig|0)<3){const t=S.blds.find(b=>b.t==='th');if(t){t.i-=1;t.j-=1;for(const b of S.blds){if(b===t||!occTh(b,t))continue;const k=S.blds.indexOf(b);S.blds.splice(k,1);const sp=freeSpot({...b});if(sp){b.i=sp.i;b.j=sp.j}S.blds.splice(k,0,b)}}S.thBig=3}
 if((S.thBig|0)<4){const t=S.blds.find(b=>b.t==='th');if(t){t.i=11;t.j=11;for(const b of S.blds){if(b===t||!occTh(b,t))continue;const k=S.blds.indexOf(b);S.blds.splice(k,1);const sp=freeSpot({...b});if(sp){b.i=sp.i;b.j=sp.j}S.blds.splice(k,0,b)}}S.thBig=4}
 if((S.thBig|0)<5){const t=S.blds.find(b=>b.t==='th');if(t){t.i=Math.round(N/2-7.5);t.j=Math.round(N/2-7.5);for(const b of S.blds){if(b===t||!occTh(b,t))continue;const k=S.blds.indexOf(b);S.blds.splice(k,1);const sp=freeSpot({...b});if(sp){b.i=sp.i;b.j=sp.j}S.blds.splice(k,0,b)}}S.thBig=5}
 if((S.thBig|0)<6){const t=S.blds.find(b=>b.t==='th');if(t){t.i=Math.max(1,t.i-2);t.j=Math.max(1,t.j-2);if(!fits(t,t)){t.i=Math.round(N/2-9.5);t.j=Math.round(N/2-9.5)}for(const b of S.blds){if(b===t||!occTh(b,t))continue;const k=S.blds.indexOf(b);S.blds.splice(k,1);const sp=freeSpot({...b});if(sp){b.i=sp.i;b.j=sp.j}S.blds.splice(k,0,b)}}S.thBig=6}
 if(!S.acaBig){const a=S.blds.find(b=>b.t==='aca');if(a){a.i=Math.max(1,a.i-6);a.j=Math.max(1,a.j-6)}S.acaBig=1}
 /* تصغير الأكاديمية (١٧) ومركز التجارة (١٥) لـ١٢ — نفس مكان الوسط */
 if(!S.smB1){for(const [k,o] of [['aca',17],['trade',15]]){const b=S.blds.find(x=>x.t===k);if(b){const d=Math.floor((o-12)/2);b.i+=d;b.j+=d}}S.smB1=1}
 /* تكبير الثكنات ومباني الجمع ٥←٨ — نفس الوسط، واللي يتداخل يتنقل لمكان فاضي (fixAll) */
 if(!S.bigB1){for(const b of S.blds)if(["bar", "arc", "sta", "sie", "farm", "saw", "qua", "gold"].includes(b.t)){b.i=Math.max(1,b.i-1);b.j=Math.max(1,b.j-1)}S.bigB1=1}
 /* ١١ ديسمبر ٨:٣٨ م: الأكاديمية ومركز التجارة ١٢←١٠، الثكنات والجمع ٨←١١، الحانة والمستشفى والمستودع ٥←١١ (نفس الوسط) */
 if(!S.szB2){for(const b of S.blds){const d=['aca','trade'].includes(b.t)?1:["bar", "arc", "sta", "sie", "farm", "saw", "qua", "gold"].includes(b.t)?-1:['tav','hos','sto'].includes(b.t)?-3:0;if(d){b.i=Math.max(1,b.i+d);b.j=Math.max(1,b.j+d)}}S.szB2=1}
 /* ٨:٤٤ م: المباني ١١←٩، والقاعة ١٩←٢٣ (نفس الوسط، واللي يتداخل مع القاعة يتنقل) */
 if(!S.szB3){for(const b of S.blds)if(["bar", "arc", "sta", "sie", "farm", "saw", "qua", "gold", "tav", "hos", "sto"].includes(b.t)){b.i+=1;b.j+=1}
  const t=S.blds.find(b=>b.t==='th');if(t){t.i=Math.max(1,t.i-2);t.j=Math.max(1,t.j-2);for(const b of S.blds){if(b===t||!occTh(b,t))continue;const k=S.blds.indexOf(b);S.blds.splice(k,1);const sp=freeSpot({...b});if(sp){b.i=sp.i;b.j=sp.j}S.blds.splice(k,0,b)}}S.szB3=1}
 /* ٨:٥١ م: الثكنات والمباني ٩←٧ (نفس الوسط) */
 if(!S.szB4){for(const b of S.blds)if(["bar", "arc", "sta", "sie", "farm", "saw", "qua", "gold", "tav", "hos", "sto"].includes(b.t)){b.i+=1;b.j+=1}S.szB4=1}
 /* ٩:١٥ م: القاعة ٢٣←٢٥ (نفس الوسط، واللي يتداخل معها يتنقل) */
 if(!S.szB5){const t=S.blds.find(b=>b.t==='th');if(t){t.i=Math.max(1,t.i-1);t.j=Math.max(1,t.j-1);for(const b of S.blds){if(b===t||!occTh(b,t))continue;const k=S.blds.indexOf(b);S.blds.splice(k,1);const sp=freeSpot({...b});if(sp){b.i=sp.i;b.j=sp.j}S.blds.splice(k,0,b)}}S.szB5=1}
 /* ١٢ ديسمبر: تمثال الحاكم ٣←٧ بحجم الثكنات (نفس الوسط، ولو ما يركب يتنقل التمثال لأقرب مكان فاضي) */
 if(!S.stB7){for(const b of S.blds)if(b.t==='statue'){b.i=Math.max(1,b.i-2);b.j=Math.max(1,b.j-2);const k=S.blds.indexOf(b);S.blds.splice(k,1);if(!fits(b)){const sp=freeSpot({...b});if(sp){b.i=sp.i;b.j=sp.j}}S.blds.splice(k,0,b)}S.stB7=1}
if(!S.stB9){for(const b of S.blds)if(b.t==='statue'){b.i=Math.max(1,b.i-1);b.j=Math.max(1,b.j-1);const k=S.blds.indexOf(b);S.blds.splice(k,1);if(!fits(b)){const sp=freeSpot({...b});if(sp){b.i=sp.i;b.j=sp.j}}S.blds.splice(k,0,b)}S.stB9=1}
 if(!S.shieldInit){S.shield=Date.now()+3*864e5;S.shieldInit=1}
 S.blds=S.blds.filter(b=>T[b.t]);fixSlots();fixAll();
 /* إنتاج وقت الغياب */
 S.items=S.items||{};itMigrate();if(S.ar)delete S.ar;setTimeout(skLoad,1500);if(!S.name){let pn=null;try{pn=localStorage.getItem('sahra_nm');localStorage.removeItem('sahra_nm')}catch(e){}S.name=(pn&&pn.trim())||('الحاكم'+(238480000+Math.floor(Math.random()*9999)))}S.heroes=(S.heroes||[]).filter(k=>HEROES[k]);S.tav=S.tav||{};
 S.tickAt=S.last||Date.now();S._n=0;
 setTimeout(async()=>{try{if(window.CloudSave&&CloudSave.ensureName){const n=await CloudSave.ensureName(S.name);if(n!==S.name){S.name=n;save();hud();G.toast('اسمك كان مستخدم، صار اسمك '+n)}
  if(S.ally&&S.ally.nm&&!S.ally.aid){await CloudSave.claim('anames',S.ally.nm);await CloudSave.claim('atags',S.ally.tg)}raStart();dvCfg(CloudSave.cfg());CloudSave.pubPush(true)}}catch(e){}},2500);
 root=$('city');
 root.innerHTML=`<div class="vp" id="cvp"><div class="world" id="cworld" style="width:${WW}px;height:${WH}px"></div></div>
 <div class="hud"><div class="me" id="cme" role="button" aria-label="الملف الشخصي"><div class="mav"><div class="mavi"><img id="cmeav" src="${myAv()}" alt=""></div><button class="vipb ${VIPIC?'img':''}" id="cvip" aria-label="VIP">${VIPIC?`<img src="${VIPIC}" alt="">`:''}<span>VIP</span><b><small>VIP</small><span id="cviplv">1</span></b><i class="bdg" id="cvb"></i></button></div><div><div class="pw"><span id="cpw"></span></div><div class="shd" id="cshd"></div><div class="bsts" id="cbst" role="button" aria-label="التعزيزات الشغّالة" style="display:none"></div></div></div><div class="res" id="cres"></div></div>
 <nav class="cnav" id="cnav"><button class="fab sm hro" id="chro" aria-label="الأبطال">${N9I.hero}<small>الأبطال</small><i class="bdg" id="chb"></i></button><button class="fab sm bag" id="cbag" aria-label="العناصر">${N9I.bag}<small>العناصر</small><i class="bdg" id="cgb"></i></button><button class="fab sm shp" id="cshop" aria-label="المتجر">${N9I.shop}<small>المتجر</small></button><button class="fab sm aly" id="caly" aria-label="التحالف">${N9I.ally}<small>التحالف</small><i class="bdg" id="cab"></i></button><button class="fab mapb" id="cmap" aria-label="الخريطة"><img class="bti" src="bt_map.webp" alt="">${N9I.map}<small>الخريطة</small><i class="bdg" id="cmb"></i></button></nav>
 <div class="cside" id="cside"><button class="fab sm evb" id="cevt" aria-label="الفعاليات"><img class="bti" src="bt_event.webp" alt=""><small>الفعاليات</small><i class="bdg" id="ceb"></i></button></div><div class="n9l"><button class="n9s" id="cmail" aria-label="البريد">${N9I.mail}<i class="bdg" id="cmlb"></i></button></div>
 <button class="n9c" id="cchat" aria-label="دردشة التحالف">${N9CH}</button>
 <div class="qpan" id="cqpan"><button class="qph" id="cqph" aria-label="طي المهام"><b>المهام</b><em id="cqpn"></em><i>▲</i></button><div class="qpl" id="cqpl"></div></div>
 <button class="tqtg" id="csqt" aria-label="الطوابير">◀</button><div class="tqp" id="csq"><div class="tqtabs"><button class="tqtab on" data-t="city">المدينة</button><button class="tqtab" data-t="map">البرية</button><button class="tqtab" data-t="day">يومي</button><button class="tqx" id="csqx" aria-label="إغلاق">✕</button></div><div class="tql" id="csql"></div></div>
 <button class="fab sm qst" id="cqst" aria-label="المهام"><img class="bti" src="bt_quest.webp" alt=""><small>المهام</small><i class="bdg" id="cqb"></i></button>
 <div class="placebar" id="placebar"><button class="hex r" id="pno" aria-label="إلغاء"><svg viewBox="0 0 32 32"><path d="M8 8l16 16M24 8L8 24" stroke="#e3263b" stroke-width="5" stroke-linecap="round"/></svg></button><span id="ptxt"></span><button class="hex g" id="pyes" aria-label="تأكيد"><svg viewBox="0 0 32 32"><path d="M6 17l7 7 13-15" stroke="#1f9d34" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
 <div class="bmenu" id="bmenu"><div class="dim" id="bdim"></div><div class="bpanel"><div class="tabs" id="btabs"></div><div class="cards" id="bcards"></div></div></div>
 <div class="win" id="cwin"></div>`;
 vp=$('cvp');world=$('cworld');try{setTimeout(sqInit,3500)}catch(e){}
 render();bindCam();
 const thb=S.blds.find(b=>b.t==='th');
 /* ١٧ ديسمبر: الكاميرا الأولى — لو الشاشة لسا ما انقاست (مخفية وقت التحميل) ناخذ حجم النافذة، ونعيدها بعد ما تنرسم لو اللاعب ما لمس */
 const cam0=()=>{const w=vp.clientWidth||innerWidth,h=vp.clientHeight||innerHeight;cam.s=h>w?Math.max(minS(),Math.min(1,h*.93/(SQ.bot-SQ.top))):Math.min(1,Math.max(minS(),w/1100));
  if(h>w)center(X(N/2,N/2),Y(N/2,N/2)+(SQ.top+SQ.bot)/2);else center(X(thb.i+14,thb.j+14),Y(thb.i+14,thb.j+14)-200)};
 cam0();{let tch=0;vp.addEventListener('pointerdown',()=>tch=1,{once:true});for(const d of [60,400,1200])setTimeout(()=>{if(!tch)cam0()},d)}
 $('cshd').onclick=e=>{e.stopPropagation();shieldWin()};$('cbst').onclick=e=>{e.stopPropagation();bagWin('bst')};$('cme').onclick=()=>govWin();$('cvip').onclick=e=>{e.stopPropagation();vipWin()};
 $('cmap').onclick=goMap;$('cqst').onclick=()=>questWin();$('cqpl').onclick=()=>questWin();$('cqph').onclick=()=>{S.qpc=S.qpc?0:1;save();qPan()};$('cevt').onclick=()=>evWin();$('cmail').onclick=()=>mailWin();$('cshop').onclick=()=>shopWin();$('cres').onclick=e=>{if(e.target.closest('.gm'))shopWin('gem');else bagWin('res')/* ٢١ ديسمبر: الضغط على الموارد يفتح موارد الحقيبة */};$('chro').onclick=()=>heroesWin();$('cbag').onclick=()=>bagWin();$('caly').onclick=()=>allyWin();$('cchat').onclick=()=>allyWin('chat');$('bdim').onclick=()=>$('bmenu').classList.remove('on');
 $('btabs').onclick=e=>{const t=e.target.closest('.tab');if(t){tabNow=t.dataset.tab;buildMenu()}};
 $('bcards').onclick=e=>{const c=e.target.closest('.cardb');if(c)pick(c.dataset.k)};
 $('pyes').onclick=confirmPlace;$('pno').onclick=cancelPlace;
 $('cwin').onclick=e=>{if(e.target.id==='cwin')closeWin()};
 addEventListener('resize',()=>{cam.s=Math.max(cam.s,minS());apply()});
 clearInterval(loop);loop=setInterval(tick,250);tick();hud();wkStart();
 tutStart();
}
/* ===== القرية اللي برا السور ===== */
const VI=N+8,VJ=-2;
const HUTS=[[0,0],[3,-1.6],[-2.2,2.4],[2.4,2.8],[-3,-1.8]];
function village(){return '';/* انلغت القرية (البيوت والحريق) بطلبه */
 const burnt=S.tut==='done'||S.vburn;
 let h='',fl='';
 const sorted=[...HUTS].sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));
 for(const [di,dj] of sorted){
  const i=VI+di,j=VJ+dj,x=X(i,j),y=Y(i,j);
  h+=`<img class="hut" src="hut.webp" alt="" style="left:${x-62}px;top:${y-118}px;width:124px">`;
  fl+=`<div class="fire" style="left:${x}px;top:${y-95}px"><i></i><i></i><i></i></div>`;
 }
 const fence=[[-5,-4],[5,-4],[5,5],[-5,5],[-5,-4]].map(([a,b])=>`${X(VI+a,VJ+b)},${Y(VI+a,VJ+b)}`).join(' ');
 return `<div class="walls vill ${burnt?'burnt':''}" id="vill"><svg width="${WW}" height="${WH}" style="position:absolute;left:0;top:0"><polyline points="${fence}" fill="none" stroke="#7a5230" stroke-width="4" stroke-dasharray="3 5"/></svg>${h}<div class="fires">${fl}</div></div>`;
}

/* ===== الدرس التعليمي ===== */
const SPK={v:{nm:'الوزير',img:'guide.webp'},p:{nm:'قروي',img:'peasant.webp'},b:{nm:'زعيم البرابرة',img:'boss.webp',enemy:1}};
let tst=null,ti=-1,tWait=null,tArrowT=null,tFn=null;
const ws=(x,y)=>{const r=vp.getBoundingClientRect();return {x:r.left+cam.x+x*cam.s,y:r.top+cam.y+y*cam.s}};
const bldOf=t=>S.blds.find(b=>b.t===t&&b.lv>0);
const ptB=t=>()=>{const b=bldOf(t);if(!b)return null;const e=document.querySelector(`.bld[data-id="${b.id}"]`);if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height*.45}};
const ptE=sel=>()=>{const e=typeof sel==='string'?document.querySelector(sel):sel();if(!e)return null;let r=e.getBoundingClientRect();if(e.closest('.cards')&&(r.left<0||r.right>innerWidth)){e.scrollIntoView({inline:'center',block:'nearest'});r=e.getBoundingClientRect()}if(!r.width)return null;return {x:r.left+r.width/2,y:r.top+r.height*.3}};
function card(){const t=th();for(const k of ['farm','saw']){const d=T[k];if(S.blds.filter(b=>b.t===k).length<d.max(t))return k}return 'farm'}
const STEPS=[
 {say:['v','مرحباً بك يا حاكم! أنا الوزير، وبكون عونك في بناء إمبراطوريتك من أول حجر.']},
 {say:['v','مدينتنا صغيرة وتحتاج طعام عشان تكبر. خلنا نبني مزرعة جديدة.'],pre:()=>{tabNow='eco';focus(N/2,N/2)}},
 {skip:1,pre:()=>goSlot(card())},
 {point:ptE(()=>document.querySelector(`[data-sl="${card()}"]:not(.lk)`)),wait:'pick'},
 {point:ptE('#pyes'),wait:'placed'},
 {wait:'built'},
 {say:['p','النجدة! النجدة يا حاكم! البرابرة ظهروا برا المدينة!']},
 {cine:1},
 {say:['b','هههه! الأرض اللي حولكم صارت لنا… والدور الجاي على مدينتك يا حاكم!']},
 {say:['v','البرابرة عند حدودنا… ما نقدر نسكت عن هذا. لازم نجهز جيش يحمي المدينة.'],pre:()=>{hideBoss();const b=bldOf('bar');if(b)focus(b.i+T[b.t].n/2,b.j+T[b.t].n/2)}},
 {point:ptB('bar'),wait:'sel:bar'},
 {point:ptE('.hex[data-a="train"]'),wait:'trainwin'},
 {point:ptE('#tGo'),wait:'trained'},
 {say:['v','ممتاز! الجنود بدأوا التدريب. لكن دفاع المدينة ضعيف، خلنا نرقّي قاعة المدينة عشان يقوى.'],pre:()=>{const b=bldOf('th');if(b)focus(b.i+14,b.j+14)}},
 {point:ptB('th'),wait:'sel:th'},
 {point:ptE('.hex[data-a="up"]'),wait:'upwin'},
 {point:ptE('#uGo'),wait:'upgraded'},
 {wait:'built:th'},
 {say:['v','القاعة صارت أقوى، ودفاع المدينة زاد معها!'],pre:()=>{sel=null;drawBlds()}},
 {say:['v','الحانة يجتمع فيها القادة الشجعان اللي يبحثون عن حاكم يخدمونه. خلنا نبنيها.'],pre:()=>{tabNow='mil';focus(13,13)}},
 {skip:1,pre:()=>goSlot('tav')},
 {point:ptE('[data-sl="tav"]'),wait:'pick'},
 {point:ptE('#pyes'),wait:'placed'},
 {wait:'built:tav'},
 {say:['v','هذا مفتاح ذهبي هدية مني. افتح فيه الصندوق الذهبي، وبيطلع لك قائد.'],pre:()=>{if(!S.items.gift){S.items.gift=1;S.items.gkey=(S.items.gkey||0)+1;save()}const b=bldOf('tav');if(b)focus(b.i+T[b.t].n/2,b.j+T[b.t].n/2)}},
 {point:ptB('tav'),wait:'sel:tav'},
 {point:ptE('.hex[data-a="chest"]'),wait:'chestwin'},
 {point:ptE('#cGoldK'),wait:'herook'},
 {say:['h','يا حاكم! سلاحي تحت أمرك من اليوم. سمعت عن البرابرة اللي برا المدينة… خلنا نلاحقهم ونهاجمهم!']},
 {say:['v','أحسنت يا حاكم! صار عندك جيش وقائد. قريباً نطلع للخريطة ونرد لهم الصاع، وأنا معك دايم.']},
];
function tutStart(){if(CLR)return;
 if(S.tut==='done')return;
 /* إذا وصل آخر الدرس أو عنده قائد من الحانة، الدرس خلص وما يرجع له */
 if((S.tutI|0)>=STEPS.length-3||(S.heroes&&S.heroes.length&&S.blds.some(b=>b.t==='tav'))){S.tut='done';delete S.tutI;save();return}
 if(!$('tdlg')){
  root.insertAdjacentHTML('beforeend',`<div class="tblock" id="tblock"></div>
  <div class="tdlg" id="tdlg"><img class="tport" id="tport" alt=""><div class="tbox"><b class="tnm" id="tnm"></b><p id="ttx"></p><span class="tnext">▼</span></div></div>
  <div class="tarr" id="tarr"><svg viewBox="0 0 60 110"><defs><linearGradient id="spg" x1="0" x2="1"><stop offset="0" stop-color="#eef3f8"/><stop offset=".5" stop-color="#b9c4cf"/><stop offset="1" stop-color="#7d8996"/></linearGradient></defs><rect x="25" y="0" width="10" height="34" rx="3" fill="#c98b4e"/><rect x="23" y="10" width="14" height="6" fill="#f1e1c1"/><path d="M30 106L4 40l26 10 26-10z" fill="url(#spg)" stroke="#5d6772" stroke-width="2"/></svg></div>`);
  $('tdlg').onclick=next;$('tblock').onclick=next;
 }
 let k=Math.min(S.tutI|0,STEPS.length-1);while(k>0&&!STEPS[k].say)k--;ti=k-1;
 next();
}
function next(){
 if(tst==='cine')return;
 ti++;S.tutI=ti;save();
 const st=STEPS[ti];
 $('tdlg').classList.remove('on');$('tblock').classList.remove('on');arrow(null);tWait=null;
 if(!st){S.tut='done';delete S.tutI;save();tst=null;return}
 if(st.pre)st.pre();if(st.skip)return next();
 if(st.say){
  const [k,tx]=st.say,P=k==='h'?{nm:S.hero0?HEROES[lead0()].nm:civ.fd,img:`lead_${HX(lead0())}.webp`}:SPK[k];tst='say';
  $('tport').src=P.img;$('tport').className='tport'+(P.enemy?' en':'')+(k==='h'?' hero':'');$('tnm').textContent=P.nm;$('tnm').className='tnm'+(P.enemy?' en':'');$('ttx').textContent=tx;
  $('tdlg').classList.add('on');$('tblock').classList.add('on');
 }else if(st.cine){cine()}
 else{tst='wait';tWait=st.wait;if(st.point)arrow(st.point)}
}
function tev(e,d){
 if(e==='trained')qAdd('train');else if(e==='upgraded')qAdd('up');if(e==='upgraded')try{evAdd('war',50)}catch(x){}
 if(tst!=='wait'||!tWait)return;
 const [w,arg]=tWait.split(':');
 if(e!==w)return;if(arg&&d!==arg)return;
 setTimeout(next,e==='built'?500:150);tWait=null;arrow(null);
}
function arrow(fn){
 tFn=fn;clearInterval(tArrowT);const a=$('tarr');if(!a)return;
 if(!fn){a.classList.remove('on');return}
 const up=()=>{const p=tFn&&tFn();if(!p){a.classList.remove('on');return}a.classList.add('on');a.style.left=p.x+'px';a.style.top=p.y+'px'};
 up();tArrowT=setInterval(up,120);
}
function focus(i,j,ms=700){return focusXY(X(i,j),Y(i,j),ms)}
let FXN=0;/* آخر حركة كاميرا بس هي اللي تكمل */
function focusXY(wx,wy,ms=700){
 const fn=++FXN,r=vp.getBoundingClientRect(),tx=r.width/2-wx*cam.s,ty=r.height/2-wy*cam.s,sx=cam.x,sy=cam.y,t0=performance.now();
 return new Promise(res=>{const f=t=>{if(fn!==FXN)return res();const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;cam.x=sx+(tx-sx)*e;cam.y=sy+(ty-sy)*e;apply();overlay();k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function showBoss(){
 hideBoss();const x=X(VI+1,VJ+5.5),y=Y(VI+1,VJ+5.5);
 world.insertAdjacentHTML('beforeend',`<img class="boss" id="tboss" src="boss.webp" alt="" style="left:${x-75}px;top:${y-150}px">`);
}
function hideBoss(){const b=$('tboss');if(b)b.remove()}
async function cine(){
 tst='cine';$('tblock').classList.add('on');root.classList.add('cine');
 {const r=vp.getBoundingClientRect(),dy=r.height*.18/cam.s;await focusXY(X(VI,VJ),Y(VI,VJ)+dy,1400)}
 showBoss();await wait(900);
  await wait(2600);
 root.classList.remove('cine');tst='say';next();
}

/* وضع التجربة صار للمطوّر بس (من لوحة المطوّر) */
function devOn(){return isDev()&&!!S&&S.dvT!==0}

/* صورة مصغّرة لمدينتك عشان تبان في الخريطة نفس ما هي (عالم واحد) */
function snapshot(){const cx=X(N/2,N/2),cy=Y(N/2,N/2),L=[];
 for(const b of [...S.blds].sort((a,c)=>(a.i+a.j+2*T[a.t].n)-(c.i+c.j+2*T[c.t].n))){const n=T[b.t].n,a=art(b.t,b.lv,civ.roof);if(!a.src)continue;
  L.push({src:NSRC(a.src),x:X(b.i+n,b.j+n)-cx,y:Y(b.i+n,b.j+n)-cy,w:a.iw,h:a.ih})}
 return {ring:(()=>{const k=wKey(),B=WSQ[k].b,F=WSQ[k].f;return {b:wSrc(k,'b'),f:wSrc(k,'f'),x:B[0],y:B[1],w:B[2],h:B[3],fx:F[0],fy:F[1],fw:F[2],fh:F[3]}})(),blds:L,W:SQ.W*.79}}

/* ===== التحالف (مدن اللعبة الحين، لاعبين حقيقيين بعد الإطلاق الرسمي) ===== */
const ALY_MAX=20,alyMax=()=>ALY_MAX+(typeof tv==='function'&&S&&S.ally?tv('mem'):0),ALY_SUP_H=8,ALY_RES_CD=4*3600e3,ALY_TR_CD=2*3600e3;
const escA=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function alyCands(){S.ally.cs=S.ally.cs||[];const have=new Set(S.ally.mem.map(m=>m.id));let c=S.ally.cs.filter(x=>!have.has(x.id));
 while(c.length<8){const lv=5+Math.floor(Math.random()*Math.random()*21),n=238400000+Math.floor(Math.random()*99999),t=Math.random();
  c.push({id:'a'+n,nm:(t<.5?'الحاكم':t<.65?'حاكم':t<.8?'Governor':t<.9?'Vali':'Gobernador')+n,civ:['fr','es','mn','ar','vk'][Math.floor(Math.random()*5)],lv,pw:lv*lv*1500+Math.floor(Math.random()*20000)})}
 S.ally.cs=c;return c}
function alySup(k){const x=S.ally&&S.ally.sup&&S.ally.sup[k];if(!x)return null;if(x.until&&Date.now()>=x.until){delete S.ally.sup[k];save();G.toast(k==='atk'?'الأعضاء سحبوا دعم الهجوم':'الأعضاء سحبوا دعم الدفاع');return null}return x}
function alyPow(){if(!S||!S.ally||!S.ally.sup)return 0;let p=0;const n=Date.now();for(const k of ['atk','def']){const x=S.ally.sup[k];if(x&&n<x.until)p+=x.pw}return p}
function alyTick(){if(!S.ally||!S.ally.sup)return;const r=S.ally.sup.res;if(r&&Date.now()>=r.at){for(const k in r.g)S.res[k]=(S.res[k]||0)+r.g[k];delete S.ally.sup.res;G.toast('وصل دعم الموارد من التحالف 🤝');hud();save()}alySup('atk');alySup('def')}
setInterval(()=>{try{alyTick()}catch(e){}},5000);
/* مساعدة التحالف: كل مساعدة تنقص ١٪ من وقت الشغل كامل (أقل شي دقيقة)، وعدد المساعدات = عدد الأعضاء (حد ٣٠) */
const ALY_HELP_MAX=30;
const alyHelpMax=()=>S.ally?Math.min(S.ally.mem.length,ALY_HELP_MAX)+(typeof tv==='function'?tv('help'):0):0;
const alyCanHelp=j=>!!(S.ally&&S.ally.mem.length&&!j.hlp&&j.end>Date.now()&&!(j.isNew&&j.dur<10));
const jobName=j=>{const b=j.bid==='wall'?null:S.blds.find(x=>x.id===j.bid),nm=j.bid==='wall'?T.wall.nm:b?T[b.t].nm:'';
 return j.kind==='train'?`تدريب ${UNITS[j.u].nm}`:j.kind==='heal'?'علاج الجرحى':j.kind==='res'?`بحث ${AK[j.rid]?AK[j.rid].nm:''}`:`${j.isNew?'بناء':'ترقية'} ${nm}`};
function alyAsk(key){const all=key==='*',L=S.jobs.filter(j=>(all||j.key===key)&&alyCanHelp(j));if(!L.length)return;const mx=alyHelpMax(),now=Date.now();
 if(S.ally.aid){L.forEach(j=>j.hlp={n:0,max:mx});save();overlay();alyHelpRe();raSrv('ask',{jobs:L.map(j=>({k:raK(j.key),jn:jobName(j),end:j.end,dur:j.dur,mx}))}).then(()=>G.toast(L.length>1?`طلبت مساعدة التحالف لـ ${L.length} شغلات 🤝`:'طلبت مساعدة التحالف 🤝')).catch(e=>{L.forEach(j=>delete j.hlp);save();overlay();G.toast(raErr(e))});return}
 L.forEach((j,i)=>j.hlp={n:0,max:mx,next:now+1500+i*400});G.toast(L.length>1?`طلبت مساعدة التحالف لـ ${L.length} شغلات 🤝`:'طلبت مساعدة التحالف 🤝');save();overlay();alyHelpRe()}
function alyHelpRe(){const W=$('cwin');if(!W.classList.contains('on')||!W.querySelector('.abox[data-v="help"]'))return;const sc=W.querySelector('.ain').scrollTop;allyWin('help');W.querySelector('.ain').scrollTop=sc}
function alyHelpTick(){if(!S||!S.jobs||(S.ally&&S.ally.aid))return;const now=Date.now();let ch=0;
 for(const j of S.jobs){const H=j.hlp;if(!H||H.n>=H.max||now<H.next||j.end<=now)continue;
  const k=Math.min(H.max-H.n,1+Math.floor(Math.random()*3));for(let i=0;i<k;i++){j.end=Math.max(now,j.end-Math.max(60e3,j.dur*10));H.n++}
  H.next=now+1200+Math.random()*2500;ch=1;if(H.n>=H.max)G.toast(`التحالف ساعدك ${H.n} مرة في ${jobName(j)} 🤝`)}
 if(ch){overlay();alyHelpRe();if(++alyHelpTick.n%3===0)save()}}
alyHelpTick.n=0;setInterval(()=>{try{alyHelpTick()}catch(e){}},1000);
/* ===== هدايا التحالف ===== */
const GIFT_EXP=24*3600e3,GIFT_MAX=60,GK_MAX=20;
const GIFT_PIC=['gf_c','gf_r','gf_big'],GIFT_EMO=['🎁','💎','🏆'];
const giftImg=(r,cls)=>`<img class="${cls||'gimg'}" src="${GIFT_PIC[r]}.webp?v=2" alt="" onerror="this.outerHTML='<span class=&quot;${cls||'gimg'} gemo&quot;>${GIFT_EMO[r]}</span>'">`;
const GW_C=['هزم برابرة','هزم حصن برابرة','هزم برابرة','جمع موارد من الخريطة'],GW_R=['اشترى حزمة','فتح صندوق ذهبي'];
function giftGen(){const A=S.ally;if(!A||!A.mem.length||A.aid)return;const now=Date.now();A.gifts=(A.gifts||[]).filter(g=>g.exp>now);
 if(!A.gNext){A.gNext=now+20e3;return}
 let n=0;const gap=()=>Math.max(90e3,(30*60e3)/A.mem.length)*(0.6+Math.random()*0.8);
 while(A.gNext<=now&&n<GIFT_MAX){const m=A.mem[Math.floor(Math.random()*A.mem.length)],r=Math.random()<.15?1:0;
  A.gifts.push({id:(A.gid=(A.gid|0)+1),r,from:m.nm,why:(r?GW_R:GW_C)[Math.floor(Math.random()*(r?GW_R:GW_C).length)],at:A.gNext,exp:A.gNext+GIFT_EXP});A.gNext+=gap();n++}
 if(A.gNext<=now)A.gNext=now+gap();
 if(A.gifts.length>GIFT_MAX)A.gifts=A.gifts.slice(-GIFT_MAX);
 if(n){save();alyGiftRe()}}
setInterval(()=>{try{if(S)giftGen()}catch(e){}},5000);
function giftRoll(r){const L=th(),g={};
 if(r===2){g.food=L*40000;g.wood=L*40000;g.stone=L*20000;g.gold=L*10000;g.gems=500;g.gkey=2;return g}
 if(r===1){g.gems=50+Math.floor(Math.random()*101);if(Math.random()<.25)g.gkey=1;
  const own=(S.heroes||[]).filter(k=>HEROES[k]);if(own.length&&Math.random()<.2){g.hk=own[Math.floor(Math.random()*own.length)];g.hn=1+Math.floor(Math.random()*3)}return g}
 const rs=['food','wood','stone','gold'][Math.floor(Math.random()*4)],base={food:3000,wood:3000,stone:1500,gold:800}[rs];g[rs]=base*L*(1+Math.floor(Math.random()*3));if(Math.random()<.1)g.gems=5+Math.floor(Math.random()*16);return g}
function giftApply(g,sum){for(const k in g){if(k==='hk'||k==='hn')continue;if(k==='gems')S.gems+=g[k];else if(k==='gkey')S.items.gkey=(S.items.gkey||0)+g[k];else S.res[k]=(S.res[k]||0)+g[k];sum[k]=(sum[k]||0)+g[k]}
 if(g.hk){S.hsh=S.hsh||{};S.hsh[g.hk]=(S.hsh[g.hk]||0)+g.hn;sum.h=(sum.h||'')+` · ${g.hn} شارة ${HEROES[g.hk].nm}`}}
function giftSum(sum){const nm={food:IC.food,wood:IC.wood,stone:IC.stone,gold:IC.gold,gems:IC.gem,gkey:IC.gkey};return Object.keys(nm).filter(k=>sum[k]).map(k=>`<span class="gch">${nm[k]}<b>${fmt(sum[k])}</b></span>`).join('')+(sum.h?`<span class="gch">⭐<b>${sum.h.replace(/^ · /,'').replace(/ · /g,' ، ')}</b></span>`:'')}
function giftClaim(ids){const A=S.ally,now=Date.now(),sum={};let n=0;
 for(const g of A.gifts.filter(g=>ids.includes(g.id)&&g.exp>now)){giftApply(giftRoll(g.r),sum);A.gk=(A.gk|0)+1;n++}
 A.gifts=A.gifts.filter(g=>!ids.includes(g.id));if(A.aid)A.gotG=(A.gotG||[]).concat(ids).slice(-300);if(!n)return null;
 let big=0;while((A.gk|0)>=GK_MAX){A.gk-=GK_MAX;A.big=(A.big|0)+1;big++}
 hud();save();return {n,sum,big}}
function alyGiftRe(){const W=$('cwin');if(!W.classList.contains('on')||!W.querySelector('.abox[data-v="gift"]'))return;const sc=W.querySelector('.ain').scrollTop;allyWin('gift');W.querySelector('.ain').scrollTop=sc}
function giftPop(t,html){const d=document.createElement('div');d.className='gpop';d.innerHTML=`<div class="gpbox"><b>${t}</b><div class="gpres">${html}</div><button class="abt">تمام</button></div>`;document.body.appendChild(d);d.querySelector('button').onclick=()=>d.remove()}
let giftTab=0;
/* ===== أبحاث التحالف (نفس رايز: موصى به، تبرّع، ابدأ البحث، بحث واحد بالوقت، نقاط شخصية ومتجر) ===== */
const TECH=[];{const A=(id,tr,t,nm,ic,mx,ef,v,ds,req)=>TECH.push({id,tr,t,nm,ic,mx,ef,v,ds,req});
 A('great1','dev',1,'تحالف عظيم I','👥',5,'mem',1,'عدد أعضاء التحالف +{v}');
 A('build1','dev',2,'بناء المدينة I','🔨',5,'build',.01,'سرعة البناء +{p}');
 A('res1','dev',2,'البحث التقني I','📜',5,'res',.01,'سرعة أبحاث الأكاديمية +{p}');
 A('army1','dev',2,'الجيش النظامي I','🛡️',5,'army',.02,'سعة التدريب +{p}');
 A('cmd1','dev',2,'القائد الموهوب I','👑',5,'cmd',.01,'سعة جيش القادة +{p}');
 A('together','dev',3,'نحن ننهض معاً','🤝',5,'help',1,'عدد مساعدات التحالف +{v}');
 for(const [r,n,ic] of [['food','الطعام','🌾'],['wood','الخشب','🪵'],['stone','الحجر','🪨'],['gold','الذهب','🪙']])A('g'+r+'1','dev',4,'جمع '+n+' I',ic,5,'g_'+r,.02,'سرعة جمع '+n+' +{p}');
 A('heal','dev',5,'علاج الجنود','⛑️',5,'heal',.03,'سرعة العلاج +{p}');
 A('build2','dev',6,'بناء المدينة II','🔨',5,'build',.02,'سرعة البناء +{p}','build1');
 A('res2','dev',6,'البحث التقني II','📜',5,'res',.02,'سرعة أبحاث الأكاديمية +{p}','res1');
 A('army2','dev',6,'الجيش النظامي II','🛡️',5,'army',.03,'سعة التدريب +{p}','army1');
 A('cmd2','dev',6,'القائد الموهوب II','👑',5,'cmd',.02,'سعة جيش القادة +{p}','cmd1');
 A('great2','dev',7,'تحالف عظيم II','👥',5,'mem',1,'عدد أعضاء التحالف +{v}','great1');
 for(const [r,n,ic] of [['food','الطعام','🌾'],['wood','الخشب','🪵'],['stone','الحجر','🪨'],['gold','الذهب','🪙']])A('g'+r+'2','dev',8,'جمع '+n+' II',ic,5,'g_'+r,.03,'سرعة جمع '+n+' +{p}','g'+r+'1');
 const U4=[['inf','المشاة'],['arc','الرماة'],['cav','الفرسان'],['sie','المجانيق']];
 for(const [u,n] of U4)A('atk_'+u,'war',1,'هجوم '+n,'⚔️',5,'atk_'+u,.01,'هجوم '+n+' +{p}');
 for(const [u,n] of U4)A('def_'+u,'war',2,'دفاع '+n,'🛡️',5,'def_'+u,.01,'دفاع '+n+' +{p}');
 A('rally','war',3,'هجوم الحشد','🚩',5,'rally',.02,'قوة الهجوم الجماعي (قائدين أو أكثر) +{p}');
 A('load','war',3,'الحمولة الكاملة','🎒',5,'load',.03,'حمولة الجنود بالجمع +{p}');
 for(const [u,n] of U4)A('hp_'+u,'war',4,'صحة '+n,'❤️',5,'hp_'+u,.01,'صحة '+n+' +{p}');
 A('archi1','ter',1,'العمارة I','🏗️',5,'tbuild',.05,'سرعة بناء الحصن والرايات +{p}');A('store1','ter',1,'توسعة المخزن I','📦',5,'ares',.05,'إنتاج موارد التحالف +{p}');
 A('flags1','ter',2,'عدد الرايات I','🚩',5,'flags',1,'عدد الرايات +{v}');
 A('guard1','ter',3,'حارس الأرض I','🛡️',5,'tatk',.01,'هجوم الجيش داخل أرض التحالف +{p}');A('craft','ter',3,'الحرفي الماهر','🔨',5,'tbuild',.05,'سرعة بناء الحصن والرايات +{p}');
 A('artisan','ter',4,'روح الحرفي','🌾',5,'tgather',.02,'سرعة الجمع داخل أرض التحالف +{p}');
 A('flags2','ter',5,'عدد الرايات II','🚩',5,'flags',2,'عدد الرايات +{v}','flags1');
 A('guard2','ter',6,'حارس الأرض II','🛡️',5,'tatk',.02,'هجوم الجيش داخل أرض التحالف +{p}','guard1')}
const TK=Object.fromEntries(TECH.map(x=>[x.id,x]));
const tIc=x=>`<img src="at_${x.id.replace(/[12]$/,'')}.webp" alt="">`;
/* صلاحيات التحالف: البحث والبناء لـ R4 وR5 بس (التحالف الوهمي = أنت القائد) */
const aBoss=()=>!(S&&S.ally&&S.ally.aid)||(RA.myR|0)>=4;const aLead=()=>!(S&&S.ally&&S.ally.aid)||(RA.myR|0)>=5;const A_NOR='بدء الأبحاث والتوصية والبناء للقائد R5 والنواب R4 بس';
const TDN_MAX=20,TDN_CD=30*60e3;
const tAt=()=>{const A=S&&S.ally;if(!A)return null;A.tech=A.tech||{lv:{},pts:{},rs:{}};return A.tech};
const tLv=id=>{const t=tAt();return t?(t.lv[id]|0):0};
function tv(ef){const t=tAt();if(!t)return 0;let s=0;for(const x of TECH)if(x.ef===ef)s+=(t.lv[x.id]|0)*x.v;return s}
const tNeed=(x,l)=>600*x.t*l;
const tCost=(x,l)=>{const t=tAt(),r=t.rs[x.id]||(t.rs[x.id]=['food','wood','stone','gold'][Math.floor(Math.random()*4)]),k={food:1,wood:1,stone:.5,gold:.25}[r];return {r,n:Math.round(1500*x.t*l*k/10)*10}};
const tLvlDone=(tr,ti)=>TECH.filter(y=>y.tr===tr&&y.t===ti).every(y=>tLv(y.id)>=y.mx);
function tOpen(x){const t=tAt();if(!t)return false;if(x.req&&tLv(x.req)<TK[x.req].mx)return false;if(x.t===1)return true;
 return tLvlDone(x.tr,x.t-1)}
const tFull=x=>{const t=tAt(),l=tLv(x.id);return l<x.mx&&(t.pts[x.id]|0)>=tNeed(x,l+1)};
const tCanDon=x=>{const t=tAt();return tOpen(x)&&tLv(x.id)<x.mx&&!tFull(x)&&!(t.run&&t.run.id===x.id)};
function tDn(){const A=S.ally;if(A.dn==null){A.dn=TDN_MAX;A.dnT=Date.now()}const now=Date.now();if(A.dn<TDN_MAX){const k=Math.floor((now-A.dnT)/TDN_CD);if(k>0){A.dn=Math.min(TDN_MAX,A.dn+k);A.dnT+=k*TDN_CD}}else A.dnT=now;return A.dn}
function tTarget(){const t=tAt();const r=t.rec&&TK[t.rec];if(r&&tCanDon(r))return r;return TECH.find(tCanDon)}
function techTick(){const A=S&&S.ally;if(!A)return;const t=tAt(),now=Date.now();let ch=0;
 if(t.run&&now>=t.run.end){const x=TK[t.run.id];t.lv[x.id]=(t.lv[x.id]|0)+1;t.pts[x.id]=0;delete t.rs[x.id];t.run=null;ch=1;G.toast(`خلص بحث ${x.nm} — صار مستوى ${t.lv[x.id]} 📜`);chatSys(`اكتمل بحث التحالف «${x.nm}» — مستوى ${t.lv[x.id]}`)}
 /* الأعضاء يتبرعون من نفسهم للبحث الموصى به */
 const dt=Math.min(8*3600,(now-(t.at||now))/1000);t.at=now;let pool=A.mem.length*.1*dt;
 while(pool>=1&&A.mem.length){const x=tTarget();if(!x)break;const need=tNeed(x,tLv(x.id)+1)-(t.pts[x.id]|0),g=Math.min(need,Math.floor(pool));t.pts[x.id]=(t.pts[x.id]|0)+g;pool-=g;ch=1;if(g<=0)break}
 if(ch){save();techRe()}}
setInterval(()=>{try{techTick()}catch(e){}},5000);
const techReadyN=()=>{const t=tAt();if(!t||t.run)return 0;return TECH.filter(x=>tOpen(x)&&tFull(x)).length};
function techRe(){const W=$('cwin');if(!W.classList.contains('on'))return;const bx=W.querySelector('.abox');if(!bx)return;const v=bx.dataset.v;if(v!=='tech'&&!/^td:/.test(v))return;const sc=W.querySelector('.ain').scrollTop;allyWin(v);W.querySelector('.ain').scrollTop=sc}
setInterval(()=>{try{const t=S&&S.ally&&tAt();if(t&&t.run)techRe()}catch(e){}},1000);
let techTab='dev';
/* ===== دردشة التحالف ===== */
const CH_MAX=100;
const CH_LINES=['السلام عليكم يا شباب 👋','أحد يساعدني في البناء؟ 🔨','شكراً على المساعدة 🤝','يلا حشد على حصن قريب! 🚩','مين صاحي؟ 😂','الهدايا اليوم كثيرة 🎁','تبرعوا للبحث الموصى به 📜','قوة التحالف تكبر 🔥','أحد عنده موارد زايدة؟','انتبهوا للبرابرة حول الحصن ⚔️','تمام، بطلع أجمع ذهب 🪙','الله يعطيكم العافية 💪','أبي نوسّع الأرض براية جديدة','تحالفنا أقوى تحالف بالمملكة 👑'];
const CH_REP=[[/سلام|هلا|مرحب/,['وعليكم السلام 👋','هلا والله','هلا بالقائد 👑']],[/حشد|هجوم/,['معك! 🚩','جاهزين ⚔️','أرسل جيشي الحين']],[/مساعد|ساعد/,['ساعدتك 🤝','أبشر']],[/شكر/,['العفو 🌹','واجبنا']],[/موارد|طعام|خشب/,['بأرسل لك دعم موارد 🌾']]];
const CH_GEN=['أبشر 👍','تمام','😂😂','👍','إن شاء الله','كلامك صح 🔥','يلا'];
const chatUnread=()=>{const A=S&&S.ally;if(!A||!A.chat)return 0;return A.chat.filter(m=>m.f!=='me'&&m.t>(A.chSeen||0)).length};
function chatAdd(m){const A=S&&S.ally;if(!A)return;A.chat=A.chat||[];A.chat.push(m);if(A.chat.length>CH_MAX)A.chat=A.chat.slice(-CH_MAX);chatBar();chatRe();save()}
function chatSys(txt){const A=S&&S.ally;if(A&&A.aid){A.sysL=(A.sysL||[]).concat({sys:1,txt,t:Date.now()}).slice(-20);raChat();return}chatAdd({sys:1,txt,t:Date.now()})}
function chatMem(txt,m){const A=S.ally;m=m||A.mem[Math.floor(Math.random()*A.mem.length)];if(!m)return;chatAdd({f:m.nm,civ:m.civ,txt,t:Date.now()})}
/* ٢٤ ديسمبر (من صورته): أيقونات مسطحة للشريط السفلي والأزرار، نفسها بالمدينة والخريطة */
const N9I={map:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 7.5l8-3.5v20.5l-8 3.5zM12.5 4l7 3.5V28l-7-3.5zM21 7.5l8-3.5v20.5L21 28z"/></svg>',city:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M3 8h2.500v3H7V8h2.500v7H12v-5h2V6h1.500v2h1V6H18v4h2v5h2.500V8H25v3h1.500V8H29v20H19v-5c0-4-6-4-6 0v5H3z"/></svg>',build:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor" transform="rotate(40 16 16)"><path d="M7 3h15c3 0 5 2 6 5h-6v3H7c-1 0-1.7-.7-1.7-1.7V4.7C5.300 3.7 6 3 7 3z"/><rect x="12.5" y="12.5" width="5.5" height="18.5" rx="2.2"/></g></svg>',hero:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M16 3.500c-6.600 0-10.500 4.600-10.500 10.800V22l4.200 5.500h3.500l-1.600-8.200h2.700L16 22.500l1.700-3.200h2.700l-1.600 8.200h3.500l4.200-5.500v-7.700C26.500 8.100 22.600 3.500 16 3.500zm-7 12.300l6-1.500v3.200l-6 .6zm14 0v2.300l-6-.6v-3.200z" fill-rule="evenodd"/><path d="M15 1h2v8h-2z"/></g></svg>',bag:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M11.200 3.200c2 1.200 3.200.2 4.800.2s2.800 1 4.800-.2c1.100-.6 2 .5 1.500 1.500l-2 3.800h-8.600l-2-3.800c-.5-1 .4-2.100 1.500-1.500zM11 10h10c4.500 3.600 7 8.200 7 12.300 0 4.600-3.200 6.700-7 6.700H11c-3.800 0-7-2.100-7-6.700C4 18.200 6.500 13.600 11 10z"/></g></svg>',shop:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M6 4h20l3.500 8.500c0 2-1.400 3.500-3.200 3.500S23 14.700 23 12.700c0 2-1.500 3.300-3.400 3.300S16 14.700 16 12.700c0 2-1.600 3.300-3.600 3.300S9 14.700 9 12.700c0 2-1.500 3.300-3.300 3.300s-3.200-1.500-3.200-3.500z"/><path d="M5.500 18h21v10.500h-21zm3 2.800v5h6v-5zm9 0v7.700h5v-7.700z" fill-rule="evenodd"/></g></svg>',ally:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M4 3h24v3.200H4z"/><path d="M6.500 7.700h19V28L16 23.300 6.500 28zM16 9.700l-1.700 3.700-4 .5 2.900 2.800-.7 4L16 18.800l3.500 1.900-.7-4 2.900-2.800-4-.5z" fill-rule="evenodd"/></g></svg>',mail:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M4 7h24c.7 0 1.200.3 1.500.8L16 18.200 2.500 7.800C2.800 7.300 3.300 7 4 7zM2 10.700l14 10.700 14-10.700V24c0 1.200-.8 2-2 2H4c-1.200 0-2-.8-2-2z"/></g></svg>',globe:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M16 2.500a13.500 13.500 0 1 0 0 27 13.500 13.500 0 0 0 0-27zM15 5.400v4.800h-3.600c.9-2.600 2.200-4.300 3.600-4.800zm2 0c1.400.5 2.700 2.200 3.600 4.800H17zM9.400 6.700c-.6 1-1.100 2.200-1.500 3.500H6.200a11 11 0 0 1 3.200-3.500zm13.200 0a11 11 0 0 1 3.200 3.500h-1.700a16 16 0 0 0-1.500-3.500zM5 12.700h2.300a24 24 0 0 0 0 6.600H5a11 11 0 0 1 0-6.600zm4.900 0H15v6.600H9.900a22 22 0 0 1 0-6.600zm7.100 0h5.100a22 22 0 0 1 0 6.600H17zm7.700 0H27a11 11 0 0 1 0 6.600h-2.300a24 24 0 0 0 0-6.600zM6.200 21.800h1.700c.4 1.300.9 2.500 1.500 3.500a11 11 0 0 1-3.200-3.500zm5.200 0H15v4.800c-1.400-.5-2.700-2.200-3.600-4.800zm5.600 0h3.600c-.9 2.600-2.200 4.300-3.600 4.800zm7.100 0h1.700a11 11 0 0 1-3.200 3.500c.6-1 1.100-2.200 1.500-3.500z" fill-rule="evenodd"/></g></svg>',find:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M13.500 3a10.500 10.500 0 1 0 5.900 19.200l6.300 6.300c.8.800 2 .8 2.800 0s.8-2 0-2.800l-6.300-6.300A10.500 10.500 0 0 0 13.500 3zm0 4a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13z" fill-rule="evenodd"/></g></svg>',pal:'<svg class="n9i" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor"><path d="M12.500 4a5.800 5.800 0 1 0 0 11.600 5.800 5.800 0 0 0 0-11.600zM2 27c0-6 4.300-9.700 10.500-9.700 1.500 0 2.900.2 4.100.6a7.600 7.600 0 0 0-1.400 9.100zM22 16.500a5.500 5.500 0 1 0 2.700 10.300l2.600 2.600 1.900-1.900-2.600-2.600A5.500 5.500 0 0 0 22 16.500zm0 2.700a2.800 2.800 0 1 1 0 5.600 2.800 2.800 0 0 1 0-5.600z" fill-rule="evenodd"/></g></svg>'};window.N9I=N9I;
const N9CH=`<span class="n9g">${N9I.globe}<i class="bdg"></i></span><span class="n9t"><b></b><b></b></span>`;
function chatTick(){const A=S&&S.ally;if(!A||!A.mem.length||A.aid)return;const now=Date.now();
 if(!A.chNext){A.chNext=now+20e3;return}
 if(now>=A.chNext){chatMem(CH_LINES[Math.floor(Math.random()*CH_LINES.length)]);A.chNext=now+(60+Math.random()*180)*1e3}
 chatBar()}
setInterval(()=>{try{chatTick()}catch(e){}},4000);
/* شريط الدردشة: سطرين (آخر كلام من عضو، وآخر خبر من النظام) — بالمدينة والخريطة */
function chatBar(){if(!S)return;const A=S.ally,C=A?A.chat||[]:[],n=A?chatUnread():0,bk=f=>[...C].reverse().find(f),u=bk(q=>!q.sys),s=bk(q=>q.sys),tg=A&&A.tg?`[${A.tg}] `:'';
 const l1=!A?'💬 الشات العالمي':u?`${tg}${u.f==='me'?S.name+(isDev()&&S.dvB!==0?' 👑':''):u.f}: ${u.txt}`:'💬 اكتب أول رسالة لتحالفك',l2=!A?'سولف مع كل لاعبي المملكة':s?`أخبار التحالف: ${s.txt}`:'أخبار التحالف تطلع هنا';
 for(const id of ['cchat','mchat']){const b=$(id);if(!b||!b.querySelector('.n9t'))continue;const [x,y]=b.querySelectorAll('.n9t b'),d=b.querySelector('.bdg');setTx(x,l1);setTx(y,l2);const v=n>0?'grid':'none';if(d.style.display!==v)d.style.display=v;setTx(d,n>99?'99+':n||'')}}
/* أرقام الشريط السفلي والمهمة تتنقل لنسخة الخريطة */
function n9Sync(){const M=$('mnav');if(!M||!S)return;for(const [a,b] of [['cbb','nbb'],['chb','nhb'],['cgb','ngb'],['cab','nab'],['cqb','nqb']]){const x=$(a),y=$(b);if(x&&y){if(y.style.display!==x.style.display)y.style.display=x.style.display;setTx(y,x.textContent)}}}
setInterval(()=>{try{n9Sync();chatBar()}catch(e){}},1500);
let chKeep=-1;function chatRe(){const W=$('cwin');if(!W.classList.contains('on'))return;const bx=W.querySelector('.abox[data-v="chat"]');if(!bx)return;if(bx.querySelector('.chpf'))return;const inp=$('chIn'),v=inp?inp.value:'',f=document.activeElement===inp;const L0=$('chList');chKeep=L0&&L0.scrollHeight-L0.scrollTop-L0.clientHeight>60?L0.scrollTop:-1;try{allyWin('chat')}finally{chKeep=-1}const i2=$('chIn');if(i2){i2.value=v;if(f)i2.focus()}}
function chatSend(txt){txt=String(txt||'').trim().slice(0,200);if(!txt)return;if(wcOn()){wcSay(txt);return}if(!S.ally)return;if(S.ally.aid){raSay(txt);return}chatAdd({f:'me',civ:civ.id,txt,t:Date.now()});
 const A=S.ally;if(!A.mem.length)return;let rep=null;for(const [re,arr] of CH_REP)if(re.test(txt)){rep=arr[Math.floor(Math.random()*arr.length)];break}
 if(!rep&&Math.random()<.45)rep=CH_GEN[Math.floor(Math.random()*CH_GEN.length)];if(rep)setTimeout(()=>{try{chatMem(rep)}catch(e){}},2500+Math.random()*4000)}
const CHAV=['fr','es','mn','ar','vk','joan','roland','diego','ramon','batu','subutai','othman','bjorn'];
/* ١ يناير (طلبه): الحاكم اللي يطلع بالملف يختاره اللاعب من قادته (الشكل بس) */
const gov0=()=>S&&S.gov&&HEROES[S.gov]&&(S.heroes||[]).includes(S.gov)?S.gov:lead0();
const myAv=()=>(S&&S.av)||`lf_${HX(gov0())}.webp`;
function govPick(){const W=$('cwin'),c=gov0(),L=S.heroes.filter(k=>HEROES[k]);if(!L.includes(c))L.unshift(c);
 W.innerHTML=`<div class="abox gbox pfset" data-v="gvp" role="dialog" aria-label="اختر الحاكم"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>اختر الحاكم</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain"><div class="frgr gvgr">${L.map(k=>`<button class="frc ${HRAR[HEROES[k].rar]||'lg'} ${k===c?'on':''}" data-gv="${k}"><img src="lf_${HX(k)}.webp" alt=""><small>${HEROES[k].nm}</small>${k===c?'<u>✓</u>':''}</button>`).join('')}</div></div></div>`;
 W.classList.add('on');W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>govWin();
 W.querySelectorAll('[data-gv]').forEach(b=>b.onclick=()=>{S.gov=b.dataset.gv;save();avApply();govWin();G.toast('حاكمك الحين '+HEROES[S.gov].nm)})}
function avOfName(nm){try{for(const u in RA.mem){const d=(RA.pubC[u]||{}).d;if(d&&d.nm===nm&&d.av&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(d.av))return d.av}}catch(e){}return ''}
function avApply(){frApply();const e=$('cmeav');if(e&&e.getAttribute('src')!==myAv())e.src=myAv();document.querySelectorAll('#cwin .pfa img').forEach(i=>i.src=myAv())}
/* ١٧ ديسمبر ١١:٤٦ م: الصورة ما كانت تطلع بالآيفون — حقل اختيار الملف كان برا الصفحة فسفاري أحياناً يرميه قبل ما يرجع بالصورة. الحين داخل الصفحة، ولو الصورة ما فتحت (HEIC) نجرب createImageBitmap */
function avPick(){let inp=document.getElementById('avInp');if(inp)inp.remove();inp=document.createElement('input');inp.id='avInp';inp.type='file';inp.accept='image/*';inp.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';document.body.appendChild(inp);let done=0;const go=()=>{if(done)return;const f=inp.files&&inp.files[0];if(!f)return;done=1;setTimeout(()=>inp.remove(),1500);const draw=(im,w,h)=>{const N=112,cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d'),s=Math.min(w,h);x.imageSmoothingQuality='high';x.drawImage(im,(w-s)/2,(h-s)/2,s,s,0,0,N,N);let q=.8,d=cv.toDataURL('image/jpeg',q);while(d.length>14000&&q>.3){q-=.1;d=cv.toDataURL('image/jpeg',q)}S.av=d;save();avApply();try{if($('cwin').querySelector('.pfa'))govWin()}catch(e){}try{CloudSave.pubPush(true)}catch(e){}G.toast('تغيّرت صورتك 📷')};
 const bmp=()=>{if(window.createImageBitmap)createImageBitmap(f).then(b=>draw(b,b.width,b.height)).catch(()=>G.toast('ما قدرت أفتح الصورة — جرّب صورة ثانية'));else G.toast('ما قدرت أفتح الصورة')};
 const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{draw(im,im.naturalWidth,im.naturalHeight);URL.revokeObjectURL(u)};im.onerror=()=>{URL.revokeObjectURL(u);bmp()};im.src=u};inp.addEventListener('change',go);inp.addEventListener('input',go);inp.click()}
function avReset(){if(!S.av)return;delete S.av;save();avApply();try{if($('cwin').querySelector('.pfa'))govWin()}catch(e){}try{CloudSave.pubPush(true)}catch(e){}G.toast('رجعت صورة الحاكم')}
/* ١ يناير (طلبه): سهم واحد بكل صفحة بدل سهمين */
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('#cwin .ahead .ax:not(.bk)');if(!x||!document.documentElement.classList.contains('tall'))return;const k=x.parentNode.querySelector('.ax.bk,.aback');if(!k||k.dataset.v==='castle')return;e.stopPropagation();e.preventDefault();k.click()},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-av]');if(!b)return;e.stopPropagation();if(b.dataset.av==='0')avReset();else avPick()},true);
function chAv(nm,cv){let h=0;for(const ch of String(nm))h=(h*31+ch.charCodeAt(0))|0;return 'lf_'+HX(CHAV[Math.abs(h)%CHAV.length])+'.webp'}
/* ===== ٣١ ديسمبر (طلبه): الشات العالمي + زر «ترجمة» تحت كلام غيرك يترجم للغتك ===== */
const LNGS=[['ar','العربية'],['en','English'],['ko','한국어'],['ja','日本語'],['zh-TW','繁體中文'],['zh-CN','简体中文'],['de','Deutsch'],['fr','Français'],['ru','Русский'],['tr','Türkçe'],['es','Español'],['it','Italiano'],['pl','Polski'],['pt','Português'],['th','ไทย'],['id','Indonesia']];
/* [ترجمة، جاري الترجمة، ما ضبطت جرّب] بلغة اللاعب نفسه */
const TRW={ar:['ترجمة','جاري الترجمة…','ما ترجمت، اضغط مرة ثانية'],en:['Translate','Translating…','Failed, tap to retry'],ko:['번역','번역 중…','실패, 다시 시도'],ja:['翻訳','翻訳中…','失敗、もう一度'],'zh-TW':['翻譯','翻譯中…','失敗，請重試'],'zh-CN':['翻译','翻译中…','失败，请重试'],de:['Übersetzen','Wird übersetzt…','Fehler, erneut tippen'],fr:['Traduire','Traduction…','Échec, réessayer'],ru:['Перевести','Перевод…','Ошибка, повторить'],tr:['Çevir','Çevriliyor…','Olmadı, tekrar dene'],es:['Traducir','Traduciendo…','Error, reintentar'],it:['Traduci','Traduzione…','Errore, riprova'],pl:['Przetłumacz','Tłumaczenie…','Błąd, ponów'],pt:['Traduzir','Traduzindo…','Falhou, tentar de novo'],th:['แปล','กำลังแปล…','ไม่สำเร็จ ลองอีกครั้ง'],id:['Terjemahkan','Menerjemahkan…','Gagal, coba lagi']};
const lngDev=()=>{for(const l of (navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'ar'])){const q=String(l).toLowerCase();if(q.startsWith('zh'))return /tw|hk|mo|hant/.test(q)?'zh-TW':'zh-CN';const k=q==='in'?'id':q.split('-')[0];if(TRW[k])return k}return 'en'};
const lngMe=()=>S&&TRW[S.trl]?S.trl:lngDev();
/* هل الكلام أصلاً بلغتي؟ (من الحروف) — اللغات اللاتينية ما تنعرف من حروفها فالزر يطلع */
const LNRE={ar:/[\u0600-\u06ff]/,ru:/[\u0400-\u04ff]/,ko:/[\uac00-\ud7af]/,ja:/[\u3040-\u30ff]/,th:/[\u0e00-\u0e7f]/};
function trNeed(t){const L=String(t).match(/\p{L}/gu);if(!L||L.length<2)return false;const re=LNRE[lngMe()];return !re||L.filter(c=>re.test(c)).length<L.length*.6}
const TRX={};const trKey=t=>lngMe()+'|'+t;
function trBox(t){if(!trNeed(t))return '';const r=TRX[trKey(t)],w=TRW[lngMe()];if(r&&r.t)return `<span class="chtx" dir="auto">${escA(r.t)}</span>`;return `<button class="chtr" data-a="chtr" dir="auto" ${r&&r.s==='l'?'disabled':''}>🌐 ${r?r.s==='l'?w[1]:w[2]:w[0]}</button>`}
async function trsGo(b){const el=b.closest('.chb'),t=el&&el.dataset.t;if(!t)return;const k=trKey(t),to=lngMe();if(TRX[k]&&TRX[k].s==='l')return;
 const show=()=>document.querySelectorAll('#cwin .chb').forEach(e=>{if(e.dataset.t!==t)return;const o=e.querySelector('.chtr,.chtx');if(!o)return;const L=$('chList'),end=L&&L.scrollHeight-L.scrollTop-L.clientHeight<30;o.outerHTML=trBox(t);if(end)L.scrollTop=L.scrollHeight});
 TRX[k]={s:'l'};show();try{const j=await raSrv('/wc/tr',{tx:t,to});TRX[k]={t:j.tx}}catch(e){TRX[k]={s:'e'};G.toast(raErr(e))}show()}
/* الشات العالمي: نسمع له بس وهو مفتوح */
const WCH={l:null,un:null,t:0};let chTab='';
const wcOn=()=>!S.ally||chTab==='w';
function wcSub(){if(WCH.un)return;const db=raDB();if(!db)return;WCH.un=db.collection('config').doc('wchat').onSnapshot(d=>{WCH.l=(d.exists&&d.data().m)||[];if(wcOn())chatRe()},()=>{WCH.l=WCH.l||[];WCH.un=null})}
setInterval(()=>{if(!WCH.un)return;const W=$('cwin');if(W&&W.classList.contains('on')&&W.querySelector('.abox[data-v="chat"]')&&wcOn())return;try{WCH.un()}catch(e){}WCH.un=null},3000);
function wcSay(tx){if(th()<5&&!isDev())return G.toast(RA_ERR.wc_lv);const n=Date.now();if(n-WCH.t<10e3){G.toast(RA_ERR.wc_wait);const i=$('chIn');if(i&&!i.value)i.value=tx;return}WCH.t=n;raSrv('/wc/say',{tx}).catch(e=>{WCH.t=0;G.toast(raErr(e));const i=$('chIn');if(i&&!i.value)i.value=tx})}
const chAgo=t=>{const d=Math.floor((Date.now()-t)/60e3);return d<1?'الحين':d<60?`${d}د`:d<1440?`${Math.floor(d/60)}س`:`${Math.floor(d/1440)}ي`};
const chBub=(t,me)=>`<div class="chb" data-t="${escA(t)}"><span dir="auto">${escA(t)}</span>${me?'':trBox(t)}</div>`;
const wcAv=m=>{const c=RA.pubC[m.u],d=c&&c.d;return d&&d.av&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(d.av)?d.av:chAv(m.nm,m.civ)};
function wcList(){const me=raUid(),B=S.wblk||{};if(!WCH.l)return '<p class="anote">جاري التحميل…</p>';if(!WCH.l.length)return '<p class="anote">ما فيه رسائل للحين، ابدأ السوالف 👋</p>';
 /* صور اللاعبين: نجيبها مرة وحدة لكل لاعب */
 for(const u of new Set(WCH.l.slice(-25).map(m=>m.u)))if(u!==me&&!RA.pubC[u]&&!(WCH.pb=WCH.pb||{})[u]){WCH.pb[u]=1;raPub(u).then(()=>document.querySelectorAll('#cwin .chav[data-u]').forEach(b=>{if(b.dataset.u===u){const m=(WCH.l||[]).find(x=>x.u===u);if(m)b.firstElementChild.src=wcAv(m)}})).catch(()=>{})}
 return WCH.l.map(m=>{const my=m.u===me;if(B[m.u])return `<button class="chhid" data-a="wcpf" data-i="${escA(m.i)}">رسالة من لاعب أخفيته</button>`;
  return `<div class="chm ${my?'me':''}"><button class="chav" data-a="${my?'chpf':'wcpf'}" data-n="" data-u="${escA(m.u)}" data-i="${escA(m.i)}" aria-label="ملف ${escA(m.nm)}"><img src="${my?myAv():wcAv(m)}" alt=""></button><div class="chc"><div class="chn"><b>${m.tg?'['+escA(m.tg)+'] ':''}${escA(m.nm)}</b><small>${chAgo(m.t)}</small></div>${chBub(m.tx,my)}</div></div>`}).join('')}
/* ملف لاعب من الشات العالمي: معلوماته + بلاغ + إخفاء */
function wcProfile(i){const m=(WCH.l||[]).find(x=>x.i===i),bx=$('cwin').querySelector('.abox');if(!m||!bx)return;const hid=!!(S.wblk||{})[m.u];
 const o=document.createElement('div');o.className='chpf';o.innerHTML=`<div class="chpfb" role="dialog" aria-label="ملف ${escA(m.nm)}"><button class="ax chpx" aria-label="إغلاق">✕</button><div class="chpft"><div class="chpfa"><img src="${wcAv(m)}" alt=""></div><div class="chpfi"><b>${m.tg?'['+escA(m.tg)+'] ':''}${escA(m.nm)}</b></div></div><div class="chpfs"><div><small><img class="tic" src="ic_power.webp" alt=""> القوة</small><b data-x="pw">…</b></div><div><small><img class="tic" src="ic_th.webp" alt=""> مستوى القاعة</small><b data-x="th">…</b></div><div><small><img class="tic" src="ic_kp.webp" alt=""> نقاط القتل</small><b data-x="kp">…</b></div></div><div class="wcbt"><button class="abt" data-w="hid">${hid?'أظهر رسائله':'أخفِ رسائله'}</button><button class="abt off" data-w="rep">🚩 بلّغ عن الرسالة</button>${isDev()?'<button class="abt off" data-w="del">🗑 احذف الرسالة</button>':''}</div></div>`;
 raPub(m.u).then(p=>{if(!p)return;for(const k of ['pw','th','kp']){const e=o.querySelector(`[data-x="${k}"]`);if(e)e.textContent=k==='th'?p.th|0:fmt(+p[k]||0)}const a=o.querySelector('.chpfa');if(a&&frGet(p.frm)){a.classList.add('fr');a.insertAdjacentHTML('beforeend',frImg(p.frm))}}).catch(()=>{});
 o.onclick=e=>{const w=e.target.closest('[data-w]');e.stopPropagation();if(e.target===o||e.target.closest('.chpx'))return o.remove();if(!w)return;const k=w.dataset.w;
  if(k==='hid'){S.wblk=S.wblk||{};if(hid)delete S.wblk[m.u];else S.wblk[m.u]=1;save();o.remove();chatRe();return G.toast(hid?'رجعت رسائله':'ما راح تشوف رسائله')}
  w.disabled=true;raSrv('/wc/'+k,{i:m.i}).then(()=>{o.remove();G.toast(k==='rep'?'وصل بلاغك، شكراً لك':'انحذفت الرسالة')}).catch(e=>{w.disabled=false;G.toast(raErr(e))})};bx.appendChild(o)}
/* اختيار اللغة اللي تنترجم لها الرسائل */
function langWin(bk){const W=$('cwin'),me=lngMe();W.innerHTML=`<div class="abox gbox" data-v="lang" role="dialog" aria-label="لغة الترجمة"><div class="ahead"><button class="ax" aria-label="رجوع">✕</button><b>لغة الترجمة</b></div><div class="ain"><p class="anote">زر الترجمة بالدردشة يترجم لك الكلام لهذي اللغة</p><div class="lnl">${LNGS.map(([k,n])=>`<button class="lnb ${k===me?'on':''}" data-l="${k}"><span>${n}</span><i>${k===me?'✔':''}</i></button>`).join('')}</div></div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=()=>bk==='set'?setWin():allyWin('chat');W.querySelectorAll('.lnb').forEach(b=>b.onclick=()=>{S.trl=b.dataset.l;save();const y=W.querySelector('.ain').scrollTop;langWin(bk);W.querySelector('.ain').scrollTop=y})}
function chatHtml(){const A=S.ally,w=wcOn(),n=A?chatUnread():0;
 const tabs=`<div class="chtabs"><button class="${w?'on':''}" data-a="chtab" data-v="w">العالم</button><button class="${w?'':'on'}" data-a="chtab" data-v="a">التحالف${w&&n?`<em>${n>99?'99+':n}</em>`:''}</button><button class="chlg" data-a="chlang" aria-label="لغة الترجمة">🌐 ${(LNGS.find(l=>l[0]===lngMe())||LNGS[0])[1]}</button></div>`;
 const foot=(Q,ph)=>`<div class="chq">${Q.map(q=>`<button data-a="chq" data-v="${q}">${q}</button>`).join('')}</div>
 <div class="chin"><input id="chIn" maxlength="200" placeholder="${ph}" autocomplete="off"><button class="chsend" data-a="chs" aria-label="إرسال">إرسال</button></div>`;
 if(w){wcSub();return tabs+`<div class="chlist" id="chList">${wcList()}</div>`+foot(['👍','😂','🔥','السلام عليكم 👋','مين يبي تحالف؟'],'اكتب رسالة للعالم…')}
 const L=A.chat||[];A.chSeen=Date.now();setTimeout(chatBar,0);const tg=A.tg?`[${escA(A.tg)}]`:'';
 const av=(m)=>{const me=m.f==='me',nm=me?S.name+(isDev()&&S.dvB!==0?' 👑':''):m.f,cv=me?civ.id:(m.civ||'fr');return `<button class="chav" data-a="chpf" data-n="${me?'':escA(nm)}" aria-label="ملف ${escA(nm)}"><img src="${me?myAv():(avOfName(nm)||chAv(nm,cv))}" alt=""></button>`};
 return tabs+`<div class="chtop"><span class="chtg">${tg}</span><b>${escA(A.nm)}</b><span class="chon"><img class="tic" src="ic_mem.webp" alt=""> ${A.mem.length+1}</span></div>
 <div class="chlist" id="chList">${L.length?L.map(m=>m.sys?`<div class="chsys"><span>${escA(m.txt)}</span><small>${chAgo(m.t)}</small></div>`:`<div class="chm ${m.f==='me'?'me':''}">${av(m)}<div class="chc"><div class="chn"><b>${tg} ${escA(m.f==='me'?S.name:m.f)}</b><small>${chAgo(m.t)}</small></div>${chBub(m.txt,m.f==='me')}</div></div>`).join(''):'<p class="anote">ما فيه رسائل للحين، ابدأ السوالف 👋</p>'}</div>`+foot(['👍','😂','🔥','يلا حشد! 🚩','شكراً على المساعدة 🤝'],'اكتب رسالة للتحالف…')}
/* ملف اللاعب لما تضغط صورته بالدردشة */
function chatProfile(n){const A=S.ally||{mem:[]},W=$('cwin'),bx=W.querySelector('.abox');if(!bx)return;const me=!n,m=me?null:A.mem.find(x=>x.nm===n);
 const cv=me?civ.id:(m?m.civ:'fr');
 const nm=me?S.name+(isDev()&&S.dvB!==0?' 👑':''):n,pw=me?power():(m?m.pw:0),lv=me?((S.blds.find(b=>b.t==='th')||{}).lv||1):(m?m.lv:'—'),kp=me?((S.st&&S.st.kp)|0):(m?(m.kp||Math.round(m.pw*.12)):0);
 const o=document.createElement('div');o.className='chpf';o.innerHTML=`<div class="chpfb" role="dialog" aria-label="ملف ${escA(nm)}"><button class="ax chpx" aria-label="إغلاق">✕</button>
  <div class="chpft"><div class="chpfa ${me&&myFr()?'fr':''}"><img src="${me?myAv():(avOfName(n)||chAv(nm,cv))}" alt="">${me?frImg(myFr()):''}</div><div class="chpfi"><b>${A.tg?'['+escA(A.tg)+'] ':''}${escA(nm)}</b><span class="chpfr">${me?(!S.ally?'بدون تحالف':S.ally.aid?raRk(RA.myR):'R5 · قائد التحالف'):m?(m.r?raRk(m.r):'R1 · عضو'):'لاعب سابق بالتحالف'}</span></div></div>
  <div class="chpfs"><div><small><img class="tic" src="ic_power.webp" alt=""> القوة</small><b>${fmt(pw)}</b></div><div><small><img class="tic" src="ic_th.webp" alt=""> مستوى القاعة</small><b>${lv}</b></div><div><small><img class="tic" src="ic_kp.webp" alt=""> نقاط القتل</small><b>${fmt(kp)}</b></div></div><div class="gtro chtro"><div class="gtroh"><b>🏆 الإنجازات</b></div><div class="chtrb">${me?trRow(null,0):'<p class="trnote">…</p>'}</div></div></div>`;
 if(!me&&m&&m.id&&typeof raPub==='function')raPub(m.id).then(p=>{const pa=o.querySelector('.chpfa');if(pa&&p&&frGet(p.frm)){pa.classList.add('fr');pa.insertAdjacentHTML('beforeend',frImg(p.frm))}const el=o.querySelector('.chtrb');if(el)el.innerHTML=p&&p.tro?trRow(p.tro,0):'<p class="trnote">ما فيه إنجازات للحين</p>'}).catch(()=>{});
 o.onclick=e=>{if(e.target===o||e.target.closest('.chpx'))o.remove()};bx.appendChild(o)}
/* أرض التحالف الحقيقي من السيرفر (RA.terrRaw)، ونحسب الحالة وموارد التحالف من الوقت */
function tView(R,now){const st=o=>o?Object.assign({},o,{st:o.end<=now?'done':'build'}):null;if(!R||!R.fort)return {flags:[],farm:null,traps:[],ar:0,srv:1};
 const T={fort:st(R.fort),flags:(R.flags||[]).map(st),farm:st(R.farm),traps:(R.traps||[]).map(st),ar:+R.ar||0,at:+R.at||now,srv:1};
 if(T.fort.st==='done'){const from=Math.max(T.at,T.fort.end),dt=Math.min(24*3600,Math.max(0,(now-from)/1000));T.ar+=(2000+500*T.flags.filter(f=>f.st==='done').length)*(1+(+R.rb||0))*dt/3600}return T}
function tDoneMsg(P,T){if(!P||!T)return;if(P.fort&&P.fort.st!=='done'&&T.fort&&T.fort.st==='done'){G.toast('🏰 اكتمل حصن التحالف! صارت لكم أرض');chatSys('اكتمل حصن التحالف 🏰')}
 const n=L=>(L||[]).filter(f=>f.st==='done').length;if(P.fort&&T.fort&&n(T.flags)>n(P.flags)){G.toast('🚩 اكتملت راية جديدة');chatSys('اكتملت راية تحالف جديدة 🚩')}
 if(P.farm&&P.farm.st!=='done'&&T.farm&&T.farm.st==='done'){const n=NODES[T.farm.t||'food'][0];G.toast(`✅ اكتملت ${n}! الأعضاء يقدرون يجمعون منها`);chatSys(`اكتملت ${n} للتحالف`)}
 if((T.traps||[]).filter(f=>f.st==='done').length>(P.traps||[]).filter(f=>f.st==='done').length){G.toast('👹 اكتمل فخ الصيد');chatSys('اكتمل فخ صيد الغول 👹')}
 (T.traps||[]).forEach((f,i)=>{const o=(P.traps||[])[i];if(f.ev&&(!o||!o.ev||o.ev.s!==f.ev.s)&&Date.now()<f.ev.e){G.toast('👹 بدأ صيد الغول! هاجموه قبل ما يخلص الوقت');chatSys('👹 بدأ صيد الغول — ٣٠ دقيقة')}})}
function terrTick(){const A=S&&S.ally;if(!A)return;const now=Date.now();try{bearClaim()}catch(e){}
 if(A.aid){if(!RA.meta)return;
  if(RA.terrRaw){const T=tView(RA.terrRaw,now);tDoneMsg(A.terr,T);A.terr=T;return}
  /* أرض قديمة محفوظة بالجوال: القائد أو النائب ينقلها للسيرفر مرة وحدة */
  if(A.terr&&A.terr.fort&&!A.terr.srv){if(RA.myR>=4&&!RA.migT){RA.migT=1;const L=A.terr;raSrv('tmig',{fort:L.fort,flags:L.flags||[],ar:L.ar||0,rb:bon('ares')}).then(j=>{if(j.terr!==undefined)RA.terrRaw=j.terr;terrTick()}).catch(()=>{RA.migT=0})}if(RA.myR>=4||!RA.myR)return}
  A.terr=tView(null,now);return}
 if(!A.terr)return;const T=A.terr;let ch=0;
 for(const o of [T.fort,...(T.flags||[]),T.farm,...(T.traps||[])])if(o&&o.st!=='done'&&now>=o.end){o.st='done';ch=1;G.toast(o===T.fort?'🏰 اكتمل حصن التحالف! صارت لكم أرض':o===T.farm?'🌾 اكتملت مزرعة التحالف':'🚩 اكتملت راية جديدة');chatSys(o===T.fort?'اكتمل حصن التحالف 🏰':o===T.farm?'اكتملت مزرعة التحالف 🌾':'اكتملت راية تحالف جديدة 🚩')}
 if(T.fort&&T.fort.st==='done'){const dt=Math.min(24*3600,(now-(T.at||now))/1000);const rate=(2000+500*(T.flags||[]).filter(f=>f.st==='done').length)*(1+bon('ares'));T.ar=(T.ar||0)+rate*dt/3600}T.at=now;
 if(ch)save()}
setInterval(()=>{try{terrTick()}catch(e){}},2000);
setInterval(()=>{try{const W=$('cwin'),bx=W&&W.classList.contains('on')&&W.querySelector('.abox');if(bx&&bx.dataset.v==='land'){const q=W.querySelector('.ain'),sc=q?q.scrollTop:0;allyWin('land');const q2=W.querySelector('.ain');if(q2)q2.scrollTop=sc}}catch(e){}},1000);
const flagCap=()=>FLAG_BASE+bon('flags');
/* حصن التحالف والرايات: وقت البناء بالثواني، عدد الرايات الأساسي، وسعر الراية من موارد التحالف */
const FORT_T=1800,FLAG_T=600,FLAG_BASE=5,FLAG_COST=10000;
/* أرض التحالف مربعات (نفس المرسوم بالخريطة) */
const tBx=(x,y,a,b)=>(Math.abs(x-a)+Math.abs(y-b))/Math.SQRT2;/* ٢٤ ديسمبر: معيّن بنفس مساحة المربع القديم (مثل صورته) */
/* لون أرض التحالف: القائد يختار، واللي ما اختار ياخذ لون تلقائي ثابت من رقم تحالفه. بدون أحمر (منطقة الحدث والأعداء) ولا أخضر (ما يبان على العشب) */
const ACOL=[['أزرق','#2f86e8'],['سماوي','#17c3d6'],['بنفسجي','#8a4be6'],['وردي','#e8489f'],['برتقالي','#f07c17'],['أصفر','#f2cb1d'],['أبيض','#eef3f8'],['كحلي','#26305c']];
const aColPick=()=>{const A=S&&S.ally,M=A&&A.aid&&RA.meta||{},v=Number.isInteger(M.col)?M.col:A&&Number.isInteger(A.col)?A.col:-1;return ACOL[v]?v:-1};
const aColOf=k=>{let h=7;for(const c of String(k||''))h=(h*31+c.charCodeAt(0))>>>0;return h%ACOL.length},aColAuto=()=>{const A=S&&S.ally;return aColOf(A&&(A.aid||A.tg))};
/* ٢٣ ديسمبر (طلبه): أراضي التحالفات الثانية تطلع على الخريطة بألوانها — تتحدث كل ٥ دقايق، واللي عندهم حصن بس */
const XL={t:0,b:0,L:[]};
function landsSet(L){XL.L=L.filter(a=>a&&a.id&&a.terr&&a.terr.fort).map(a=>({aid:a.id,nm:String(a.nm||'').slice(0,16),tg:String(a.tg||'').slice(0,4),col:ACOL[Number.isInteger(a.col)&&ACOL[a.col]?a.col:aColOf(a.id)][1],terr:{fort:a.terr.fort,flags:Array.isArray(a.terr.flags)?a.terr.flags:[]}}));XL.t=Date.now()}
function landsSync(){const db=raDB();if(!db||!raUid()||XL.b||Date.now()-XL.t<3e5)return Promise.resolve(0);XL.b=1;
 return db.collection('alliances').where('terr.fort.x','>',-1e6).limit(200).get().then(q=>{const L=[];q.forEach(d=>L.push(Object.assign({id:d.id},d.data())));landsSet(L);return 1}).catch(()=>{XL.t=Date.now()-24e4;return 0}).finally(()=>{XL.b=0})}
/* الحالة (مكتمل أو ينبني) تنحسب من الوقت */
const landsNow=()=>{const now=Date.now(),me=S&&S.ally&&S.ally.aid;return XL.L.filter(a=>a.aid!==me).map(a=>{for(const o of [a.terr.fort,...a.terr.flags])o.st=o.end<=now?'done':'build';return a})};
const aCol=()=>{const v=aColPick();return ACOL[v<0?aColAuto():v][1]};
const aColHtml=()=>{if(!aLead())return '';const v=aColPick(),a=aColAuto();return `<div class="gsec acsec"><h5>لون أرض التحالف</h5><div class="acol">${ACOL.map(([n,c],i)=>`<button class="${v===i?'on':''}" data-a="acol" data-v="${i}" aria-label="${n}"><i style="background:${c}"></i><span>${n}</span></button>`).join('')}</div><button class="abt big ${v<0?'off':''}" data-a="acol" data-v="-1">${v<0?'✓ ':''}تلقائي (${ACOL[a][0]})</button><p class="anote">يبان على أرض الحصن والرايات بالخريطة</p></div>`};
const tAt2=()=>S&&S.ally?S.ally.terr||null:null;
function flagNear(x,y){const T=tAt2();if(!T||!T.fort)return false;const C=[[T.fort.x,T.fort.y,20],...(T.flags||[]).map(f=>[f.x,f.y,9])];
 if(Math.hypot(x-T.fort.x,y-T.fort.y)<9||(T.flags||[]).some(f=>Math.hypot(x-f.x,y-f.y)<4))return false;return C.some(([cx,cy,r])=>tBx(x,y,cx,cy)<=r+4)}
/* المزرعة لازم تكون داخل أرض مكتملة، ومو لاصقة بالحصن أو راية */
function farmOk(x,y,trap){const T=tAt2();if(!T||!T.fort||T.fort.st!=='done')return false;if(Math.hypot(x-T.fort.x,y-T.fort.y)<9||(T.flags||[]).some(f=>Math.hypot(x-f.x,y-f.y)<4))return false;
 if((trap&&T.farm&&Math.hypot(x-T.farm.x,y-T.farm.y)<5)||(T.traps||[]).some(f=>Math.hypot(x-f.x,y-f.y)<5))return false;
 return tBx(x,y,T.fort.x,T.fort.y)<=20||(T.flags||[]).some(f=>f.st==='done'&&tBx(x,y,f.x,f.y)<=9)}
/* نقاط جمع التحالف (وحدة بس بالوقت) — صورها من مباني المدينة حقته */
const NODES={food:['المزرعة الكبرى','b_farm3.webp','🌾'],wood:['المنشرة الكبرى','b_saw3.webp','🪵'],stone:['المحجر الكبير','b_qua3.webp','🪨'],gold:['منجم الذهب الكبير','b_gold3.webp','🪙']};
const T_MSG={fort:'🏰 انحط حصن التحالف — أرسلوا جيش من الخريطة يبنيه',flag:'🚩 انحطت الراية — أرسلوا جيش من الخريطة يبنيها',farm:'🔨 بدأ بناء نقطة الجمع',trap:'👹 بدأ بناء فخ الصيد'};
/* ٢٠ ديسمبر: الحصن والرايات تنبني بجيش داخلها — on=1 وصل جيش، on=0 طلع (الوقت يوقف لين يرجع جيش) */
const BW_FAR=1e11;
function tFind(k,x,y){const T=tAt2();if(!T)return null;k=k==='afort'?'fort':k==='aflag'?'flag':k;return k==='fort'?(T.fort&&T.fort.x===(x|0)&&T.fort.y===(y|0)?T.fort:null):(T.flags||[]).find(f=>f.x===(x|0)&&f.y===(y|0))||null}
function tBuildOn(k,x,y,on){const A=S&&S.ally;if(!A)return Promise.resolve();const kk=k==='afort'?'fort':k==='aflag'?'flag':k;
 if(A.aid)return raSrv('tbw',{k:kk,x:x|0,y:y|0,on:on?1:0}).then(j=>{if(j&&j.terr!==undefined){RA.terrRaw=j.terr||null;terrTick()}}).catch(()=>{});
 const o=tFind(kk,x,y),now=Date.now();if(!o||!o.w||o.end<=now)return Promise.resolve();o.bu=o.bu||{};const run0=Object.keys(o.bu).length>0;
 if(on){if(!run0)o.end=now+Math.max(1,+o.rem||o.dur||1)*1000;o.bu.me=1}else{delete o.bu.me;if(run0&&!Object.keys(o.bu).length){o.rem=Math.max(1,Math.round((o.end-now)/1000));o.end=now+BW_FAR}}
 save();return Promise.resolve()}
function terrBuild(k,x,y,nt){const A=S&&S.ally;if(!A)return 'لازم يكون عندك تحالف';if(!aBoss())return 'بناء مباني التحالف للقائد R5 والنواب R4 بس';A.terr=A.terr||{flags:[],ar:0};const T=A.terr,now=Date.now(),sp=1-Math.min(.6,bon('tbuild'));
 if(k==='fort'){if(T.fort)return 'عندكم حصن من قبل'}
 else{if(!T.fort||T.fort.st!=='done')return 'لازم الحصن يكتمل أول';
  if(k==='flag'){if((T.flags||[]).length>=flagCap())return `وصلت حد الرايات (${flagCap()}) — طوّر بحث «عدد الرايات»`;if((T.ar||0)<FLAG_COST)return 'موارد التحالف ما تكفي';if(!flagNear(x,y))return 'الراية لازم تكون لاصقة بأرض التحالف'}
  else if(k==='trap'){if((T.traps||[]).length>=2)return 'عندكم فخين (الحد الأقصى)';if(!farmOk(x,y,1))return 'الفخ لازم يكون داخل أرض التحالف، بعيد شوي عن باقي المباني'}
  else{if(T.farm)return 'عندكم نقطة جمع من قبل — وحدة بس بالوقت';if(!farmOk(x,y))return 'نقطة الجمع لازم تكون داخل أرض التحالف، بعيدة شوي عن باقي المباني'}}
 if(A.aid)return raSrv('terr',{k,x,y,t:nt,sp,cap:flagCap(),rb:bon('ares'),army:k==='fort'||k==='flag'?1:0}).then(j=>{RA.terrRaw=j.terr||null;terrTick();return T_MSG[k]}).catch(raErr);
 if(k==='fort'){const d=Math.round(FORT_T*sp);T.fort={x,y,st:'build',end:now+BW_FAR,dur:d,rem:d,w:1,bu:{}};T.ar=20000;T.at=now}
 else if(k==='flag'){const d=Math.round(FLAG_T*sp);T.ar-=FLAG_COST;T.flags.push({x,y,st:'build',end:now+BW_FAR,dur:d,rem:d,w:1,bu:{}})}
 else if(k==='trap'){const d=Math.round(FLAG_T*sp);(T.traps=T.traps||[]).push({x,y,st:'build',end:now+d*1000,dur:d,cd:0})}
 else{const d=Math.round(FLAG_T*sp);T.farm={x,y,t:NODES[nt]?nt:'food',st:'build',end:now+d*1000,dur:d}}
 save();return T_MSG[k]}
/* هدم مباني التحالف: للقائد R5 بس. هدم الحصن يهدم الرايات والمزرعة معه */
function terrDel(k,ref){const A=S&&S.ally,T=A&&A.terr;if(!T||!T.fort)return 'ما فيه شي ينهدم';if(!aLead())return 'هدم مباني التحالف للقائد R5 بس';
 const kk=k==='afort'?'fort':k==='afarm'?'farm':k==='atrap'?'trap':'flag',msg={fort:'🧨 انهدم حصن التحالف ومبانيه كلها',farm:'🧨 انهدمت نقطة الجمع',trap:'🧨 انهدم الفخ',flag:'🧨 انهدمت الراية'}[kk];
 if(A.aid)return raSrv('tdel',{k:kk,x:ref&&ref.x,y:ref&&ref.y}).then(j=>{RA.terrRaw=j.terr||null;terrTick();return msg}).catch(raErr);
 if(kk==='fort')A.terr={flags:[],ar:T.ar||0};else if(kk==='farm')T.farm=null;else if(kk==='trap'){const i=(T.traps||[]).indexOf(ref);if(i>=0)T.traps.splice(i,1)}else{const i=(T.flags||[]).indexOf(ref);if(i<0)return 'الراية مو موجودة';T.flags.splice(i,1)}
 save();return msg}
/* ===== صيد الغول: فخين، القائد أو النائب يبدأ الصيد ٣٠ دقيقة والفخ يرتاح يومين، والجوائز حسب الضرر ===== */
const BEAR_T=30*60e3,BEAR_CD=2*864e5;
const bearMe=()=>S&&S.ally&&S.ally.aid?raUid():'me';
function bearRank(ev){return Object.entries((ev&&ev.d)||{}).sort((a,b)=>b[1]-a[1]).map(([u,d])=>({u,d,nm:(ev.n||{})[u]||'حاكم'}))}
function bearStart(i){const A=S&&S.ally,T=A&&A.terr,f=T&&(T.traps||[])[i];if(!f)return 'الفخ مو موجود';if(!aBoss())return 'بدء الصيد للقائد R5 والنواب R4 بس';if(f.st!=='done')return 'الفخ للحين ينبني';
 const now=Date.now();if((f.cd||0)>now)return 'الفخ يرتاح — يتاح بعد '+ttlS(f.cd-now);
 if(A.aid)return raSrv('bstart',{i}).then(j=>{RA.terrRaw=j.terr||null;terrTick();return '👹 بدأ صيد الغول!'}).catch(raErr);
 f.ev={s:now,e:now+BEAR_T,d:{},n:{}};f.cd=now+BEAR_CD;save();return '👹 بدأ صيد الغول!'}
function bearHit(i,dmg){const A=S&&S.ally,T=A&&A.terr,f=T&&(T.traps||[])[i];dmg=Math.round(dmg||0);if(!f||!f.ev)return Promise.resolve();
 if(A.aid)return raSrv('bhit',{i,dmg}).then(j=>G.toast(`👹 ضربت الغول ${fmt(j.dmg)} — مجموعك ${fmt(j.tot)}`)).catch(e=>G.toast(raErr(e)));
 const ev=f.ev;ev.d.me=(ev.d.me||0)+dmg;ev.n.me=S.name;save();G.toast(`👹 ضربت الغول ${fmt(dmg)} — مجموعك ${fmt(ev.d.me)}`);return Promise.resolve()}
/* جوائز الصيد حسب الترتيب (العتاد بعدين) */
function bearRw(n){return n===1?{food:300000,wood:300000,stone:150000,gold:80000,sp_g480:3,sp_t480:2,gem:500}:n<=3?{food:200000,wood:200000,stone:100000,gold:50000,sp_g480:2,sp_t480:1,gem:300}:n<=10?{food:120000,wood:120000,stone:60000,gold:30000,sp_g60:5,gem:150}:{food:60000,wood:60000,stone:30000,gold:15000,sp_g60:2,gem:50}}
/* جوائز قصر الملوك: حسب ترتيب المساهمة بالحرب + صندوق للتحالف الفائز (مرة وحدة لكل أسبوع) */
function palClaim(wk,R,msg,i){S.palC=S.palC||{};if(S.palC[wk])return false;S.palC[wk]=1;const ks=Object.keys(S.palC);if(ks.length>40)for(const k of ks.slice(0,ks.length-40))delete S.palC[k];
 evGive(R);G.toast(msg);try{chOpen(i,R)}catch(e){}return true}
function bearClaim(){const A=S&&S.ally,T=A&&A.terr;if(!T||!T.traps)return;const now=Date.now(),me=bearMe();S.bearC=S.bearC||{};
 for(const f of T.traps){const ev=f.ev;if(!ev||now<ev.e+150e3||S.bearC[ev.s])continue;S.bearC[ev.s]=1;const L=bearRank(ev),n=L.findIndex(x=>x.u===me)+1;if(!n){save();continue}
  const R=bearRw(n);evGive(R);G.toast(`👹 خلص صيد الغول — ترتيبك #${n} من ${L.length}`);try{chOpen(n<=3?2:n<=10?1:0,R)}catch(e){}}
 const ks=Object.keys(S.bearC);if(ks.length>20)for(const k of ks.slice(0,ks.length-20))delete S.bearC[k]}
const ttlS=ms=>{const t=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),q=t%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(q).padStart(2,'0')}`};
const trapSt=f=>{const now=Date.now();if(f.st!=='done')return {k:'bld',tx:'ينبني · باقي '+ttlS(f.end-now)};if(f.ev&&now<f.ev.e)return {k:'on',tx:'👹 الصيد شغّال · باقي '+ttlS(f.ev.e-now)};if((f.cd||0)>now)return {k:'cd',tx:'يرتاح: '+ttlS(f.cd-now)};return {k:'ok',tx:'متاح'}};
/* شاشة مباني أرض التحالف (مثل رايز): تبويب مباني الأرض وتبويب المباني الخاصة */
let LTAB='ter';
function landHtml(row,ttl){const A=S.ally,T=A.terr||{},now=Date.now();
 const st=o=>o.st==='done'?'<em class="lok">مكتمل</em>':o.w&&!Object.keys(o.bu||{}).length?`<em class="lbd">⚒️ ينتظر جيش يبنيه · يحتاج ${ttl((+o.rem||o.dur||0)*1000)}</em>`:`<em class="lbd">ينبني · باقي ${ttl(o.end-now)}</em>`;
 const card=(im,nm,o,sub,btn)=>`<div class="lcard"><div class="lim">${im[0]==='<'?im:`<img src="${im}" alt="">`}${o?`<small>X:${Math.round(o.x)} Y:${Math.round(o.y)}</small>`:''}</div><div class="ltx"><b>${nm}</b>${sub}</div>${btn}</div>`;
 const go=o=>`<button class="abt" data-a="tgo" data-x="${Math.round(o.x)}" data-y="${Math.round(o.y)}">اذهب</button>`,put=`<button class="abt" data-a="tgo">ضع</button>`;
 let h=`<div class="gtabs"><button class="${LTAB==='ter'?'on':''}" data-a="ltab" data-v="ter">مباني الأرض</button><button class="${LTAB==='sp'?'on':''}" data-a="ltab" data-v="sp">المباني الخاصة</button></div>`;
 if(!T.fort)return h+card('al_fort.webp?v=2','🏰 حصن التحالف',null,'<span>ما عندكم حصن للحين — افتح الخريطة واضغط أرض فاضية قريبة منك</span>',aBoss()?put:'')+`<p class="anote">الحصن يعطيكم أرض حوله، وبعدها تبنون رايات ومباني خاصة. داخل الأرض: الجمع أسرع ٢٥٪ والهجوم أقوى ٥٪.</p>`;
 const ready=T.fort.st==='done'&&aBoss();
 if(LTAB==='sp'){const tr=T.traps||[],F=T.farm,TI='al_trap.webp?v=3';
  h+=`<div class="lhead"><b>👹 مباني الأحداث</b><span>المبنية ${tr.length}/2</span></div>`;
  h+=tr.map((f,i)=>{const q=trapSt(f),L=f.ev?bearRank(f.ev):[];return card(TI,`فخ الصيد ${i+1}`,f,`<em class="${q.k==='cd'?'lcd':q.k==='on'?'lon':q.k==='bld'?'lbd':'lav'}">${q.tx}</em>${L.length?`<span>🥇 ${escA(L[0].nm)} · ${fmt(L[0].d)}</span>`:''}`,go(f))}).join('');
  if(tr.length<2)h+=card(TI,'فخ الصيد',null,`<span>تقدر تبني: ${2-tr.length}</span><span>كل يومين صيد دب ٣٠ دقيقة، والجوائز حسب الضرر</span>`,ready?put:'');
  h+=`<div class="lhead"><b>⛏️ نقطة جمع التحالف</b><span>المبنية ${F?1:0}/1</span></div>`;
  h+=Object.entries(NODES).map(([k,[nm,im]])=>F&&(F.t||'food')===k?card(im,nm,F,st(F)+'<span>كل الأعضاء يجمعون منها</span>',go(F)):card(im,nm,null,'<span>تقدر تحط نقطة جمع وحدة بس بنفس الوقت</span>',!F&&ready?put:'')).join('');
  return h}
 const fl=T.flags||[],done=fl.filter(f=>f.st==='done').length,rate=Math.round((2000+500*done)*(1+bon('ares'))),can=Math.max(0,Math.min(flagCap()-fl.length,Math.floor((T.ar||0)/FLAG_COST)));
 h+=card('al_fort.webp?v=2','🏰 حصن التحالف',T.fort,st(T.fort),`<div class="lbtns">${go(T.fort)}<button class="abt blue" data-a="tmove" data-x="${Math.round(T.fort.x)}" data-y="${Math.round(T.fort.y)}">🤝 انقل جنب تحالفي</button></div>`);
 h+=`<div class="lhead"><b>🚩 رايات التحالف</b><span>المبنية ${fl.length}/${flagCap()}</span></div>`;
 h+=card('al_flagb.webp','🚩 راية التحالف',null,`<span>تقدر تبني: ${can}</span><span>كل راية ${fmt(FLAG_COST)} من موارد التحالف</span>`,ready?put:'');
 h+=fl.map(f=>card('al_flagb.webp','🚩 راية التحالف',f,st(f),go(f))).join('');
 h+=row('💰 موارد التحالف',`${fmt(Math.floor(T.ar||0))} · +${fmt(rate)} بالساعة`,'','',1,'💰').replace(/<button[^>]*><\/button>/,'');
 return h}

/* ===== حرب التحالف: حشدك + حشود الأعضاء تنضم لها ===== */
const tPow=T=>Math.round(Object.keys(T).reduce((a,u)=>a+(T[u]||0)*UNITS[u].pw*tierF(u),0));
const warN=()=>{const A=S&&S.ally;if(!A)return 0;if(A.aid)return ralFor().length;const n=Date.now();return (A.wr||[]).filter(w=>!w.T&&w.until>n).length+(A.er||[]).filter(w=>!w.T&&w.until>n).length};
function warTick(){const A=S&&S.ally;if(!A||!A.mem.length||A.aid)return;const now=Date.now();A.wr=A.wr||[];let ch=0;
 if(!A.wrNext){A.wrNext=now+45e3;ch=1}
 if(now>=A.wrNext){if(A.wr.filter(w=>w.until>now).length<3){const m=A.mem[Math.floor(Math.random()*A.mem.length)],lv=5+Math.floor(Math.random()*21),n=2+Math.floor(Math.random()*Math.min(6,A.mem.length));
   A.wr.push({id:(A.wid=(A.wid|0)+1),ldr:m.nm,lv,bp:(lv*lv*120+800)*3,pw:Math.round(m.pw*.8)+A.mem.slice(0,n).reduce((a,x)=>a+Math.round(x.pw*.5),0),until:now+(5+Math.floor(Math.random()*11))*60e3});chatSys(`${m.nm} بدأ حشد على حصن برابرة مستوى ${lv} 🚩 — انضموا من خانة الحرب`)}
  A.wrNext=now+(6+Math.random()*6)*60e3;ch=1}
 for(const w of [...A.wr]){if(now<w.until+90e3)continue;A.wr.splice(A.wr.indexOf(w),1);ch=1;if(!w.T)continue;
  const ap=w.pw+w.mp,win=ap*(1+bon('rally'))>=w.bp,q=Math.min(1,w.bp/ap),share=w.mp/ap,wounded={},died={};
  for(const u in w.T){wounded[u]=Math.round(w.T[u]*(win?.01+.02*q:.05));died[u]=Math.round(w.T[u]*(win?.001+.009*q:.01))}
  const loot=win?{food:Math.round(w.lv*4500*3*share),wood:Math.round(w.lv*3600*3*share),stone:Math.round(w.lv*1500*3*share),gold:Math.round(w.lv*600*3*share)}:{};
  A.cr=(A.cr|0)+(win?300:100);returnHome({win,lv:w.lv,x:0,y:0,bp:w.bp,ap:w.mp,sent:{...w.T},wounded,died,kills:win?6:3,loot,ral:1,h:''});G.toast(win?`انتصر حشد ${w.ldr} 🚩 الغنائم وصلت · +٣٠٠ نقطة`:`انهزم حشد ${w.ldr} 💀`)}
 if(ch){save();warRe()}}
setInterval(()=>{try{warTick()}catch(e){}},5000);
/* ===== الدفاع: مدن عدوة تحشد على أعضاء التحالف، وترسل تعزيز يدافع عنهم ===== */
const EN_NM=['Governor','Vali','Gobernador','الحاكم','حاكم'];
function defTick(){const A=S&&S.ally;if(!A||!A.mem.length||A.aid)return;const now=Date.now();A.er=A.er||[];let ch=0;
 if(!A.erNext){A.erNext=now+90e3;ch=1}
 if(now>=A.erNext){if(A.er.filter(w=>w.until>now).length<2){const m=A.mem[Math.floor(Math.random()*A.mem.length)],mp=Math.round(m.pw*.6),en=EN_NM[Math.floor(Math.random()*EN_NM.length)]+(238400000+Math.floor(Math.random()*99999));
   const w={id:(A.eid=(A.eid|0)+1),en,civ:['fr','es','mn','ar','vk'][Math.floor(Math.random()*5)],tgt:m.nm,mp,ep:Math.round(mp*(1.3+Math.random()*.9)),until:now+(5+Math.floor(Math.random()*11))*60e3};A.er.push(w);
   chatSys(`⚠️ مدينة ${w.en} تحشد على ${w.tgt}! أرسلوا تعزيز من خانة الحرب`);G.toast(`⚠️ عدو يحشد على ${w.tgt} — دافع عنه من خانة الحرب`)}
  A.erNext=now+(10+Math.random()*10)*60e3;ch=1}
 for(const w of [...A.er]){if(now<w.until)continue;A.er.splice(A.er.indexOf(w),1);ch=1;
  const help=Math.round(A.mem.filter(x=>x.nm!==w.tgt).slice(0,4).reduce((a,x)=>a+x.pw*.15*Math.random(),0)),dp=w.mp+help+(w.T?w.dpw*(1+bon('def_inf')/4+bon('def_arc')/4+bon('def_cav')/4+bon('def_sie')/4):0),win=dp>=w.ep;
  chatSys(win?`🛡️ ${w.tgt} صدّ هجوم ${w.en}${w.T?' بفضل تعزيزك':''}`:`💀 سقط دفاع ${w.tgt} أمام ${w.en}`);
  if(w.T){const q=Math.min(1,w.ep/dp),wounded={},died={};for(const u in w.T){wounded[u]=Math.round(w.T[u]*(win?.01+.02*q:.05));died[u]=Math.round(w.T[u]*(win?.001+.009*q:.01))}
   A.cr=(A.cr|0)+(win?300:100);returnHome({win,lv:0,x:0,y:0,bp:w.ep,ap:w.dpw,sent:{...w.T},wounded,died,kills:win?Math.round(w.ep/40):Math.round(w.ep/120),loot:{},def:1,nm:w.tgt,en:w.en,h:''});
   G.toast(win?`🛡️ صدّيتوا الهجوم عن ${w.tgt} · +٣٠٠ نقطة`:`💀 سقط دفاع ${w.tgt} ورجع جيشك`)}}
 if(ch){save();warRe()}}
setInterval(()=>{try{defTick()}catch(e){}},5000);


/* ===== شريط تنبيه الحشد فوق الشاشة (مثل رايز): عدو يحشد على عضو، حشد عضو، حشدك ===== */
function ralItems(){const A=S&&S.ally,now=Date.now(),L=[];if(!S)return L;
 for(const q of S.incA||[])if(q.arr>now)L.push({c:'en',i:'<img class="tic" src="ic_warn.webp" alt="">',t:`${q.al?'['+q.al+'] ':''}${q.nm} يهاجم مدينتك!`,u:q.arr,v:'pvd',p:-2});if((S.bu||0)>now)L.push({c:'en',i:'🔥',t:'مدينتك تحترق — اطفِ الحريق',u:S.bu,v:'pvd',p:-1});
 if(A){for(const w of A.er||[])if(w.until>now&&!w.T)L.push({c:'en',i:'<img class="tic" src="ic_warn.webp" alt="">',t:`${w.en} يحشد على ${w.tgt}`,u:w.until,v:'ed:'+w.id,p:0});
  for(const w of A.wr||[])if(w.until>now&&!w.T)L.push({c:'al',i:'<img class="tic" src="ic_rally.webp" alt="">',t:`حشد ${w.ldr} على حصن برابرة مستوى ${w.lv}`,u:w.until,v:'wr:'+w.id,p:2})}
 if(A&&A.aid)for(const r of ralFor())L.push({c:'al',i:'<img class="tic" src="ic_rally.webp" alt="">',t:`حشد ${r.nm} على ${r.tn}`,u:r.until-(RA.sk||0),v:'rl:'+r.id,p:2});
 const R=S.rl;if(R&&!R.go&&R.until-(R.id?RA.sk||0:0)>now)L.push({c:'me',i:'<img class="tic" src="ic_swords.webp" alt="">',t:`${R.id&&!R.lead?'حشد '+R.ldr:'حشدك'} على ${R.tn||(R.k==='city'?'مدينة '+R.nm:'حصن برابرة مستوى '+R.lv)} · 👥 ${(R.joined||[]).length+(R.id?1:0)}`,u:R.until-(R.id?RA.sk||0:0),v:'me',p:1});
 return L.sort((a,b)=>a.p-b.p||a.u-b.u)}
let ralTop=null;
function ralTick(){const el=$('ralert');if(!el)return;const L=ralItems(),cw=$('cwin');if(!L.length||(cw&&cw.classList.contains('on'))){el.classList.remove('on');ralTop=null;return}
 const k=L[0],t=Math.ceil(Math.max(0,k.u-Date.now())/1000),mm=Math.floor(t/60),ss=String(t%60).padStart(2,'0');ralTop=k;
 el.className='ralert on '+k.c;el.innerHTML=`<span class="ri">${k.i}</span><span class="rt">${escA(k.t)}</span><span class="rc">⏳ ${mm}:${ss}</span>${L.length>1?`<span class="rn" dir="ltr">+${L.length-1}</span>`:''}`}
function ralGo(){const k=ralTop;if(!k)return;if(k.v==='pvd'){if($('map')&&$('map').classList.contains('on'))winOverMap();shieldWin();return}if(/^rl:/.test(k.v)){ralGoMap(k.v.slice(3));return}const onMap=$('map')&&$('map').classList.contains('on');
 if(k.v==='me'){if(onMap){const b=$('mral');if(b)b.click()}else allyWin('war');return}
 if(onMap){const c=$('mcity');if(c)c.click();setTimeout(()=>allyWin(k.v),60)}else allyWin(k.v)}
setInterval(()=>{try{ralTick()}catch(e){}},1000);
document.addEventListener('DOMContentLoaded',()=>{const el=$('ralert');if(el)el.onclick=ralGo});{const el=document.getElementById('ralert');if(el)el.onclick=ralGo}
function warRe(){const W=$('cwin');if(!W.classList.contains('on'))return;const bx=W.querySelector('.abox');if(!bx||!/^(war|wr:|ed:)/.test(bx.dataset.v||''))return;const sc=W.querySelector('.ain').scrollTop;allyWin(bx.dataset.v);W.querySelector('.ain').scrollTop=sc}
setInterval(()=>{try{if(S&&S.ally&&((S.ally.wr||[]).length||(S.ally.er||[]).length||S.rl||ralOpen().length))warRe()}catch(e){}},1000);
function warHtml(view,row,ttl){const A=S.ally,now=Date.now();A.wr=A.wr||[];let h='';
 if(view==='war'){const R=S.rl;
  h+=`<p class="anote" style="margin:4px 0">تبدأ حشدك من الخريطة: اضغط حصن برابرة أو الدب القطبي أو الماموث ← «🚩 حشد»</p>`;
  if(A.aid){const me=raUid(),L=ralAll().filter(r=>r.until>srvNow()-10*60e3).sort((a,b)=>a.until-b.until);return h+(L.length?L.map(r=>{const op=r.until>srvNow(),me1=!!r.j[me],J=Object.values(r.j);return row(`🚩 حشد ${escA(r.nm)}`,`${escA(r.tn)} · 👥 ${J.length} · ⚔️ ${fmt(Math.round(J.reduce((a,j)=>a+(+j.pw||0),0)*(r.mul||1)))}${r.bp?' من '+fmt(r.bp):''} · ${op?'ينطلق بعد '+ttl(r.until-srvNow()):'انطلق ⚔️'}${me1?' · ✅ أنت فيه':''}`,me1?'شوفه':op?'انضم':'طلع',`data-a="rgo" data-k="${r.id}"`,!op&&!me1,'⚔️')}).join(''):`<p class="anote">ما فيه حشود الحين. أول ما أحد يبدأ حشد يطلع لك تنبيه</p>`)}
  if(R){const jp=(R.joined||[]).reduce((a,j)=>a+j.pw,0);h+=`<div class="trun">🚩 حشدك على ${R.k==='city'?'مدينة '+R.nm:'حصن برابرة مستوى '+R.lv} · ${R.until>now?'يطلع بعد '+ttl(R.until-now):'جاهز، افتح الخريطة'}<br>👥 ${(R.joined||[]).length} عضو انضم · ⚔️ ${fmt(jp)}</div>`}
  const E=(A.er||[]).filter(w=>w.until>now).sort((a,b)=>a.until-b.until);
  if(E.length)h+=`<p class="anote" style="margin:4px 0;color:#ffb4a8">⚠️ هجمات على أعضاء التحالف</p>`+E.map(w=>row(`⚠️ ${escA(w.en)} ← ${escA(w.tgt)}`,`قوة العدو ⚔️ ${fmt(w.ep)} · دفاعه 🛡️ ${fmt(w.mp+(w.dpw||0))} · يوصل بعد ${ttl(w.until-now)}${w.T?' · ✅ أرسلت تعزيز':''}`,w.T?'أرسلت':'دافع',`data-a="nav" data-v="ed:${w.id}"`,!!w.T,'🛡️')).join('')+`<p class="anote" style="margin:4px 0">🚩 حشود الأعضاء</p>`;
  const L=A.wr.filter(w=>w.until+90e3>now).sort((a,b)=>a.until-b.until);
  h+=L.length?L.map(w=>row(`🚩 حشد ${escA(w.ldr)}`,`حصن برابرة مستوى ${w.lv} · ⚔️ ${fmt(w.pw+(w.mp||0))} · ${w.until>now?'يطلع بعد '+ttl(w.until-now):'يقاتل الحين…'}${w.T?' · ✅ انضميت':''}`,w.T?'منضم':w.until>now?'انضم':'طلع',`data-a="nav" data-v="wr:${w.id}"`,!!w.T||w.until<=now,'⚔️')).join(''):`<p class="anote">ما فيه حشود للأعضاء الحين، تطلع كل كم دقيقة</p>`;
  return h}
 if(/^ed:/.test(view)){const w=(A.er||[]).find(x=>x.id==view.slice(3));if(!w)return `<p class="anote">الهجوم خلص</p>`;
  h+=`<div class="tdet"><span class="tic big">🛡️</span><b>دافع عن ${escA(w.tgt)}</b><span>مدينة ${escA(w.en)} تحشد عليه</span></div>`;
  h+=`<div class="arow"><div class="atx"><b>القوة</b><span>العدو ⚔️ ${fmt(w.ep)} مقابل دفاعه 🛡️ ${fmt(w.mp+(w.dpw||0))}</span></div></div><div class="arow"><div class="atx"><b>الوقت</b><span>يوصل العدو بعد ${ttl(w.until-now)}</span></div></div>`;
  if(w.T)h+=`<p class="anote">✅ أرسلت ${fmt(Object.values(w.T).reduce((a,b)=>a+b,0))} جندي تعزيز (قوة ${fmt(w.dpw)}) — يرجعون بعد المعركة</p>`;
  else{const tot=Object.values(S.troops).reduce((a,b)=>a+b,0);h+=`<p class="anote" style="margin:4px 0">أرسل تعزيز من جيشك يوقف في مدينته ويدافع معه:</p>`+[10,25,50].map(p=>`<button class="abt big" data-a="edef" data-k="${w.id}" data-p="${p}" ${tot?'':'disabled'}>أرسل ${p}٪ من جيشك (${fmt(Math.floor(tot*p/100))} جندي)</button>`).join('')}
  return h}
 const w=A.wr.find(x=>x.id==view.slice(3));if(!w)return `<p class="anote">الحشد خلص</p>`;
 h+=`<div class="tdet"><span class="tic big">🚩</span><b>حشد ${escA(w.ldr)}</b><span>على حصن برابرة مستوى ${w.lv}</span></div>`;
 h+=`<div class="arow"><div class="atx"><b>قوة الحشد</b><span>${fmt(w.pw+(w.mp||0))} مقابل قوة الحصن ${fmt(w.bp)}</span></div></div><div class="arow"><div class="atx"><b>الوقت</b><span>${w.until>now?'يطلع بعد '+ttl(w.until-now):'يقاتل الحين'}</span></div></div>`;
 if(w.T)h+=`<p class="anote">✅ انضميت بـ ${fmt(Object.values(w.T).reduce((a,b)=>a+b,0))} جندي (قوة ${fmt(w.mp)}) — يرجعون بالغنائم بعد المعركة</p>`;
 else if(w.until>now){const tot=Object.values(S.troops).reduce((a,b)=>a+b,0);h+=`<p class="anote" style="margin:4px 0">اختار كم من جيشك يروح مع الحشد (الغنائم حسب قوتك):</p>`+[10,25,50].map(p=>`<button class="abt big" data-a="wjoin" data-k="${w.id}" data-p="${p}" ${tot?'':'disabled'}>انضم بـ ${p}٪ من جيشك (${fmt(Math.floor(tot*p/100))} جندي)</button>`).join('')}
 return h}

/* ===== الأكاديمية: العلوم الاقتصادية والعسكرية (نفس رايز: تبحث لحالك بالموارد والوقت) ===== */
const ACT=[];{const A=(id,tr,t,nm,ic,mx,ef,v,ds)=>ACT.push({id,tr,t,nm,ic,mx,ef,v,ds});
 const U4=[['inf','المشاة','🗡️'],['arc','الرماة','🏹'],['cav','الفرسان','🐎'],['sie','المجانيق','🪨']];
 /* الاقتصادية */
 A('quarry','eco',1,'المحاجر','⛏️',10,'g_stone',.03,'سرعة جمع الحجر +{p}');
 A('irrig','eco',2,'الري','💧',10,'prod_food',.03,'إنتاج الطعام +{p}');A('handsaw','eco',2,'المنشار اليدوي','🪚',10,'prod_wood',.03,'إنتاج الخشب +{p}');
 A('mason','eco',3,'البناء بالحجر','🧱',10,'build',.01,'سرعة البناء +{p}');A('metal','eco',3,'علم المعادن','⚒️',10,'g_gold',.03,'سرعة جمع الذهب +{p}');
 A('writing','eco',4,'الكتابة','✒️',10,'res',.01,'سرعة البحث +{p}');
 A('wheel','eco',5,'العجلة','☸️',10,'load',.02,'حمولة الجنود +{p}');
 A('plough','eco',6,'المحاريث','🌾',10,'g_food',.03,'سرعة جمع الطعام +{p}');A('saws','eco',6,'المناشير','🪵',10,'g_wood',.03,'سرعة جمع الخشب +{p}');A('chisel','eco',6,'الأزاميل','🔨',10,'g_stone',.03,'سرعة جمع الحجر +{p}');A('coin','eco',6,'سك العملة','🪙',10,'g_gold',.03,'سرعة جمع الذهب +{p}');
 A('math','eco',7,'الرياضيات','📐',10,'build',.01,'سرعة البناء +{p}');
 A('carts','eco',8,'العربات','🛒',10,'load',.03,'حمولة الجنود +{p}');A('cutpol','eco',8,'قطع وتلميع','💎',10,'prod_gold',.03,'إنتاج الذهب +{p}');
 A('tools','eco',9,'الأدوات الدقيقة','🔧',10,'res',.02,'سرعة البحث +{p}');
 A('arch','eco',10,'العمارة','🏛️',10,'build',.02,'سرعة البناء +{p}');
 /* العسكرية */
 A('disc','mil',1,'الانضباط العسكري','🎖️',10,'trs',.01,'سرعة التدريب +{p}');
 A('blades','mil',2,'الشفرات المسقية','🗡️',10,'atk_inf',.01,'هجوم المشاة +{p}');A('bows','mil',2,'الأقواس المحسّنة','🏹',10,'atk_arc',.01,'هجوم الرماة +{p}');A('mounted','mil',2,'القتال على الخيل','🐎',10,'atk_cav',.01,'هجوم الفرسان +{p}');A('proj','mil',2,'المقذوفات المحسّنة','🪨',10,'atk_sie',.01,'هجوم المجانيق +{p}');
 for(const [u,n,ic] of U4)A('t2_'+u,'mil',3,n+' II',ic,1,'unl',0,'يفتح تدريب '+n+' المستوى II');
 A('march1','mil',4,'المسير السريع','👢',10,'march',.01,'سرعة مسيرة الجيش +{p}');A('fleet','mil',4,'خفة القدم','🪽',10,'march',.01,'سرعة مسيرة الجيش +{p}');A('steeds','mil',4,'الجياد السريعة','🐴',10,'march',.01,'سرعة مسيرة الجيش +{p}');A('axles','mil',4,'المحاور المقوّاة','⚙️',10,'march',.01,'سرعة مسيرة الجيش +{p}');
 A('call','mil',5,'النداء للسلاح','📯',10,'army',.03,'سعة التدريب +{p}');
 for(const [u,n,ic] of U4)A('t3_'+u,'mil',6,n+' III',ic,1,'unl',0,'يفتح تدريب '+n+' المستوى III');
 A('lead','mil',7,'القيادة','👑',10,'cmd',.01,'سعة جيش القادة +{p}');
 A('carto','mil',8,'رسم الخرائط','🗺️',5,'scout',.1,'سرعة الكشّاف +{p}');
 for(const [u,n,ic] of U4)A('t4_'+u,'mil',9,n+' IV',ic,1,'unl',0,'يفتح تدريب '+n+' المستوى IV');
 A('wootz','mil',10,'فولاذ الووتز','⚔️',10,'atk_inf',.015,'هجوم المشاة +{p}');A('bodkin','mil',10,'سهام بودكن','🎯',10,'atk_arc',.015,'هجوم الرماة +{p}');A('stirrup','mil',10,'الركاب','🏇',10,'atk_cav',.015,'هجوم الفرسان +{p}');A('ballist','mil',10,'علم المقذوفات','💥',10,'atk_sie',.015,'هجوم المجانيق +{p}');
 A('scale','mil',11,'حراشيف الدفاع','🛡️',10,'def_inf',.015,'دفاع المشاة +{p}');A('ashield','mil',11,'دروع السهام','🔰',10,'def_arc',.015,'دفاع الرماة +{p}');A('plate','mil',11,'الدرع','🦺',10,'def_cav',.015,'دفاع الفرسان +{p}');A('hwheel','mil',11,'الإطار الثقيل','🛞',10,'def_sie',.015,'دفاع المجانيق +{p}');
 A('medic','mil',12,'الفيلق الطبي','⛑️',10,'hos',.03,'سعة المستشفى +{p}');
 A('combined','mil',13,'الأسلحة المشتركة','⚜️',10,'all',.01,'هجوم كل الجيش +{p}');A('camp','mil',13,'المعسكر','⛺',10,'army',.03,'سعة التدريب +{p}');
 for(const [u,n,ic] of U4)A('t5_'+u,'mil',14,n+' V',ic,1,'unl',0,'يفتح تدريب '+n+' المستوى V')}
/* الأبحاث العسكرية (هجوم، دفاع، تدريب، مسير، قيادة): أقصى شي ٣٪ بالبداية — نرفعه بتحديثات جاية. السعات (التدريب، المستشفى، الكشّاف) ما تغيّرت */
const MILMAX=.03;for(const x of ACT)if(x.tr==='mil'&&x.ef!=='unl'&&!['army','hos','scout'].includes(x.ef))x.v=MILMAX/x.mx;
const AK=Object.fromEntries(ACT.map(x=>[x.id,x]));
const acIc=x=>{const m=x.ef==='unl'&&x.id.match(/^t(\d)_(\w+)$/);return m?`<img src="p_${m[2]}${m[1]}.webp" alt="" style="object-fit:cover;object-position:50% 15%">`:ACI.has(x.id)?`<img src="ac_${x.id}.webp" alt="">`:x.ic};
const ACI=new Set('combined quarry irrig handsaw mason metal writing wheel plough saws chisel coin math carts cutpol tools arch disc blades bows mounted proj march1 fleet steeds axles call lead carto wootz bodkin stirrup ballist scale ashield plate hwheel medic camp'.split(' '));
const acLv=id=>(S&&S.acad?S.acad[id]|0:0);
function ac(ef){let s=0;if(!S||!S.acad)return 0;for(const x of ACT)if(x.ef===ef)s+=(S.acad[x.id]|0)*x.v;return s}
function bon(ef){const v=ac(ef)+(S&&S.ally?tv(ef):0)+vipB(ef)+skinB(ef)+bstB(ef)+ttlB(ef)+mulB(ef)+gearB(ef)+tmB(ef)+frB(ef);return (ef==='build'||ef==='trs'||ef==='res'||ef==='heal')?Math.min(.9,v):v}
const acDone=(tr,ti)=>ACT.filter(y=>y.tr===tr&&y.t===ti).every(y=>acLv(y.id)>=y.mx);
const acOpen=x=>x.t===1||acDone(x.tr,x.t-1);
const acaB=()=>S.blds.find(b=>b.t==='aca'&&b.lv>0);
const acRun=()=>S.jobs.find(j=>j.kind==='res');
function acCost(x,l){const k=x.mx===1?6:1,c=Math.round(1500*x.t*l*k/100)*100;return {food:c,wood:c,stone:Math.round(c*.4/100)*100,gold:x.t>4?Math.round(c*.2/100)*100:0}}
function acTime(x,l){const b=acaB();return Math.max(5,Math.round((x.mx===1?240:45)*x.t*l*(1-bon('res'))*(1-((b?b.lv:1)-1)*.01)))}
const acTxt=(x,l)=>x.ef==='unl'?x.ds:x.ds.replace('{p}',(Math.round(x.v*l*1000)/10)+'٪');
let acTab='eco';
function acadRe(){const W=$('cwin');if(!W.classList.contains('on'))return;const bx=W.querySelector('.abox[data-acv]');if(!bx)return;const sc=W.querySelector('.ain').scrollTop;acadWin(bx.dataset.acv);W.querySelector('.ain').scrollTop=sc}
setInterval(()=>{try{if(S&&acRun())acadRe()}catch(e){}},1000);
function acadWin(view){view=view||'tree';const W=$('cwin'),now=Date.now(),R=acRun(),AR_=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);let h='',title='الأكاديمية',back='';
 const ttl=ms=>{ms=Math.max(0,ms);const hh=Math.floor(ms/3600e3),mm=Math.floor(ms%3600e3/60e3),ss=Math.floor(ms%60e3/1e3);return hh?`${hh}س ${mm}د`:`${mm}د ${ss}ث`};
 if(R&&view==='tree'){const x=AK[R.rid];h+=`<div class="trun">⏳ يبحث الحين: <b>${x.nm}</b> · باقي ${ttl(R.end-now)}<div class="jb"><i style="width:${(1-(R.end-now)/(R.dur*1000))*100}%"></i></div></div>`}
 if(view==='tree'){
  h=`<div class="gtabs">${[['eco','العلوم الاقتصادية'],['mil','العلوم العسكرية']].map(([k,n])=>`<button class="${acTab===k?'on':''}" data-a="atab" data-v="${k}">${n}</button>`).join('')}</div>`+h;
  const L=ACT.filter(x=>x.tr===acTab),tiers=[...new Set(L.map(x=>x.t))];
  const edges=(a,b)=>{const E=[];if(a===b)for(let i=0;i<a;i++)E.push([i,i]);else if(a===1)for(let j=0;j<b;j++)E.push([0,j]);else if(b===1)for(let i=0;i<a;i++)E.push([i,0]);
    else if(a>b)for(let i=0;i<a;i++)E.push([i,Math.min(b-1,Math.floor(i*b/a))]);else for(let j=0;j<b;j++)E.push([Math.min(a-1,Math.floor(j*a/b)),j]);return E};
  const link=(P,Q)=>{const a=P.length,b=Q.length,X=(i,n)=>(n-i-.5)/n*100;const d=edges(a,b).map(([i,j])=>{const done=acLv(P[i].id)>=P[i].mx;return [done,`<path d="M${X(i,a)} 0 V15 H${X(j,b)} V30" fill="none" stroke="${done?'#c3c7ff':'#262b62'}" stroke-width="${done?4:3}" ${done?'':'stroke-dasharray="6 5"'} vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`]});
   return `<svg class="tlink" viewBox="0 0 100 30" preserveAspectRatio="none">${d.filter(x=>!x[0]).map(x=>x[1]).join('')}${d.filter(x=>x[0]).map(x=>x[1]).join('')}</svg>`};
  h+=`<div class="ttree">`+tiers.map((ti,ix)=>{const Q=L.filter(x=>x.t===ti),P=ix?L.filter(x=>x.t===tiers[ix-1]):null,op=ti===1||acDone(acTab,ti-1);
   return `${P?link(P,Q):''}<div class="tlvl ${op?'':'lk'}"><small>المستوى ${AR_(ti)}${op?'':' <img class="tic lk" src="ic_lock.webp" alt="">'}</small><div class="trow" style="grid-template-columns:repeat(${Q.length},1fr)">${Q.map(x=>{const l=acLv(x.id),run=R&&R.rid===x.id;
    return `<button class="tcard ${op?'':'lk'} ${l>=x.mx?'mx':''}" data-a="anav" data-v="ad:${x.id}"><span class="tic" data-ic="${x.id}">${acIc(x)}</span><b>${x.nm}</b><span class="tpill"><i style="width:${op?l/x.mx*100:0}%"></i><em>${run?'⏳ يبحث':`${l}/${x.mx}`}</em></span></button>`}).join('')}</div></div>`}).join('')+`</div>`;
 }else{const x=AK[view.slice(3)],l=acLv(x.id),op=acOpen(x),mx=l>=x.mx,run=R&&R.rid===x.id;title=x.nm;back='tree';
  h+=`<div class="tdet"><span class="tic big">${acIc(x)}</span><b>${x.nm}</b><span>المستوى ${l}/${x.mx}</span></div>`;
  if(x.ef!=='unl'){h+=`<div class="arow"><div class="atx"><b>الحين</b><span>${l?acTxt(x,l):'ما فيه زيادة للحين'}</span></div></div>`;if(!mx)h+=`<div class="arow"><div class="atx"><b>المستوى الجاي ${l+1}</b><span>${acTxt(x,l+1)}</span></div></div>`}
  else h+=`<div class="arow"><div class="atx"><b>${mx?'مفتوح ✅':'يفتح'}</b><span>${x.ds}</span></div></div>`;
  if(!op)h+=`<p class="anote"><img class="tic lk" src="ic_lock.webp" alt=""> يفتح لما تخلص كل أبحاث المستوى ${x.t-1} لأعلى مستوى</p>`;
  else if(mx)h+=`<p class="anote">⭐ أعلى مستوى</p>`;
  else if(run)h+=`<div class="trun">⏳ يبحث الحين · باقي ${ttl(R.end-now)}</div><button class="abt big" data-a="aspd">تسريع ${IC.gem}${gemsFor((R.end-now)/1000)}</button>`;
  else{const c=acCost(x,l+1),t=acTime(x,l+1),ok=can(c);h+=`<div class="arow"><div class="atx"><b>التكلفة</b><span>${Object.keys(c).filter(r=>c[r]).map(r=>`${IC[r]}${fmt(c[r])}`).join(' ')}</span></div></div>`;
   h+=R?`<p class="anote">فيه بحث شغّال (${AK[R.rid].nm}) — انتظره يخلص أو سرّعه</p>`:`<button class="abt big ${ok?'':'off'}" data-a="ago" data-k="${x.id}" ${ok?'':'disabled'}>ابحث ⌛ ${tfmt(t)}</button><button class="abt big" data-a="anow" data-k="${x.id}">فوري ${IC.gem}${gemsFor(t)+upMissG(c)}</button>`}}
 W.innerHTML=`<div class="abox" data-acv="${view}" role="dialog" aria-label="${title}"><div class="ahead">${back?`<button class="aback" data-a="anav" data-v="${back}" aria-label="رجوع">➜</button>`:'<span style="width:44px"></span>'}<b>${title}</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">${h}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;
 W.querySelector('.abox').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=b.dataset.a;if(!a)return;
  if(a==='atab'){acTab=b.dataset.v;acadWin('tree');return}
  if(a==='anav'){acadWin(b.dataset.v);return}
  const x=AK[b.dataset.k],B=acaB();
  if(a==='ago'||a==='anow'){if(!x||!B||acRun()||!acOpen(x)||acLv(x.id)>=x.mx)return;const l=acLv(x.id)+1,c=acCost(x,l),t=acTime(x,l);
   if(a==='anow'){const g=gemsFor(t)+upMissG(c);if(S.gems<g)return G.toast('ما عندك جواهر كافية');S.gems-=g;payInst(c);S.acad=S.acad||{};S.acad[x.id]=l;G.toast(`خلص بحث ${x.nm} 📜`)}
   else{if(!can(c))return G.toast('مواردك ما تكفي');pay(c);S.jobs.push({key:'r:'+B.id,kind:'res',bid:B.id,rid:x.id,end:Date.now()+t*1000,dur:t});G.toast('بدأ بحث '+x.nm)}
   refresh();acadWin(view);return}
  if(a==='aspd'){const R2=acRun();if(!R2)return;return speedWin(R2,()=>acadWin(view))}}}

const SHOP=[['food',100000,500,'طعام'],['wood',100000,500,'خشب'],['stone',50000,500,'حجر'],['gold',25000,600,'ذهب'],['gems',50,1500,'جواهر'],['shard',3,1500,'شارات قائد'],['gkey',1,5000,'مفتاح ذهبي']];
const tPct=x=>{const p=x.v*100;return (Number.isInteger(p)?p:p.toFixed(0))+'٪'};
const tTxt=(x,l)=>x.ds.replace('{v}',x.v*l).replace('{p}',(Math.round(x.v*l*1000)/10)+'٪');
function techHtml(view,ttl){const A=S.ally,t=tAt(),now=Date.now(),dn=tDn(),nx=A.dn<TDN_MAX?ttl(A.dnT+TDN_CD-now):'';
 let h=`<div class="tbar"><span>التبرعات <b>${dn}/${TDN_MAX}</b>${nx?` <small>+١ بعد ${nx}</small>`:''}</span><span>نقاطك <b>${fmt(A.cr|0)}</b></span></div>`;
 if(view==='tech'){
  h+=`<div class="gtabs">${[['dev','التطوير'],['war','الحرب'],['ter','الأراضي'],['shop','المتجر']].map(([k,n])=>`<button class="${techTab===k?'on':''}" data-a="ttab" data-v="${k}">${n}</button>`).join('')}</div>`;
  if(t.run){const x=TK[t.run.id];h+=`<div class="trun">⏳ يبحث الحين: <b>${x.nm}</b> · باقي ${ttl(t.run.end-now)}<div class="jb"><i style="width:${(1-(t.run.end-now)/(t.run.dur*1000))*100}%"></i></div></div>`}
  if(techTab==='shop'){h+=`<p class="anote" style="margin:4px 0">تجمع النقاط من التبرّع للأبحاث وتصرفها هنا</p>`+SHOP.map(([k,n,c,nm],i)=>`<div class="arow"><div class="aic">${k==='shard'?'⭐':k==='gkey'?IC.gkey:k==='gems'?IC.gem:IC[k]}</div><div class="atx"><b>${nm} ×${fmt(n)}</b><span>${fmt(c)} نقطة</span></div><button class="abt ${(A.cr|0)<c?'off':''}" data-a="tbuy" data-i="${i}" ${(A.cr|0)<c?'disabled':''}>اشترِ</button></div>`).join('');return h}
  const L=TECH.filter(x=>x.tr===techTab),tiers=[...new Set(L.map(x=>x.t))];
  const AR_=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
  const edges=(a,b)=>{const E=[];if(a===b)for(let i=0;i<a;i++)E.push([i,i]);else if(a===1)for(let j=0;j<b;j++)E.push([0,j]);else if(b===1)for(let i=0;i<a;i++)E.push([i,0]);
    else if(a>b)for(let i=0;i<a;i++)E.push([i,Math.min(b-1,Math.floor(i*b/a))]);else for(let j=0;j<b;j++)E.push([Math.min(a-1,Math.floor(j*a/b)),j]);return E};
  const link=(P,R)=>{const a=P.length,b=R.length,X=(i,n)=>(n-i-.5)/n*100,E=edges(a,b);
   const d=E.map(([i,j])=>{const done=tLv(P[i].id)>=P[i].mx,x1=X(i,a),x2=X(j,b);return `<path d="M${x1} 0 V15 H${x2} V30" fill="none" stroke="${done?'#c3c7ff':'#262b62'}" stroke-width="${done?4:3}" ${done?'':'stroke-dasharray="6 5"'} vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`});
   /* المسارات المكتملة فوق المنقطة */
   return `<svg class="tlink" viewBox="0 0 100 30" preserveAspectRatio="none">${d.filter(x=>x.includes('dasharray')).join('')}${d.filter(x=>!x.includes('dasharray')).join('')}</svg>`};
  h+=`<div class="ttree">`+tiers.map((ti,ix)=>{const R=L.filter(x=>x.t===ti),P=ix?L.filter(x=>x.t===tiers[ix-1]):null,op=ti===1||tLvlDone(techTab,ti-1);
   return `${P?link(P,R):''}<div class="tlvl ${op?'':'lk'}"><small>المستوى ${AR_(ti)}${op?'':' <img class="tic lk" src="ic_lock.webp" alt="">'}</small><div class="trow" style="grid-template-columns:repeat(${R.length},1fr)">${R.map(x=>{const l=tLv(x.id),op=tOpen(x),run=t.run&&t.run.id===x.id,full=tFull(x),q=l>=x.mx?1:(t.pts[x.id]|0)/tNeed(x,l+1);
   return `<button class="tcard ${op?'':'lk'} ${l>=x.mx?'mx':''}" data-a="nav" data-v="td:${x.id}">${t.rec===x.id?'<i class="trec">👍</i>':''}${full&&!run&&!t.run?'<i class="tbdg">!</i>':''}<span class="tic" data-ic="${x.id}">${tIc(x)}</span><b>${x.nm}</b><span class="tpill"><i style="width:${op?Math.min(100,l/x.mx*100):0}%"></i><em>${run?'⏳ يبحث':full?'جاهز':`${l}/${x.mx}`}</em></span></button>`}).join('')}</div></div>`}).join('')+`</div>`;
  return h}
 const x=TK[view.slice(3)],l=tLv(x.id),op=tOpen(x),run=t.run&&t.run.id===x.id,full=tFull(x),mx=l>=x.mx;
 h+=`<div class="tdet"><span class="tic big">${tIc(x)}</span><b>${x.nm}</b><span>المستوى ${l}/${x.mx}</span></div>`;
 h+=`<div class="arow"><div class="atx"><b>الحين</b><span>${l?tTxt(x,l):'ما فيه زيادة للحين'}</span></div></div>`;
 if(!mx)h+=`<div class="arow"><div class="atx"><b>المستوى الجاي ${l+1}</b><span>${tTxt(x,l+1)}</span></div></div>`;
 if(!op){const pr=`يفتح لما تخلص كل أبحاث المستوى ${x.t-1} لأعلى مستوى (٥/٥)`;h+=`<p class="anote"><img class="tic lk" src="ic_lock.webp" alt=""> ${pr}</p>`;return h}
 if(mx){h+=`<p class="anote">⭐ أعلى مستوى</p>`;return h}
 const need=tNeed(x,l+1),pts=Math.min(need,t.pts[x.id]|0);
 h+=`<div class="tpts"><span>نقاط البحث ${fmt(pts)}/${fmt(need)}</span><div class="jb"><i style="width:${pts/need*100}%"></i></div></div>`;
 if(run)h+=`<div class="trun">⏳ يبحث الحين · باقي ${ttl(t.run.end-now)}</div>`;
 else if(full)h+=t.run?`<p class="anote">النقاط كاملة — تقدر تبدأه لما يخلص بحث ${TK[t.run.id].nm}</p>`:!aBoss()?`<p class="anote">النقاط كاملة — ينتظر القائد أو النواب (R4/R5) يبدأونه</p>`:`<button class="abt big" data-a="tstart" data-k="${x.id}">ابدأ البحث ⌛ ${tfmt(120*x.t*(l+1))}</button>`;
 else{const c=tCost(x,l+1);h+=`<button class="abt big ${dn?'':'off'}" data-a="tdon" data-k="${x.id}" ${dn?'':'disabled'}>تبرّع ${IC[c.r]}${fmt(c.n)} <small>(+${fmt(60*x.t)} نقطة بحث · +١٠٠ نقطة لك)</small></button>`}
 h+=!aBoss()?(t.rec===x.id?`<p class="anote">👍 هذا البحث موصى به من القيادة</p>`:'')+`<p class="anote">${A_NOR}</p>`:`<button class="abt big ${t.rec===x.id?'off':''}" data-a="trec" data-k="${x.id}">${t.rec===x.id?'👍 موصى به (اضغط للإلغاء)':'👍 حطه موصى به'}</button><p class="anote" style="margin:4px 0">الأعضاء يتبرعون من نفسهم للبحث الموصى به</p>`;
 return h}


/* ===== التحالف الحقيقي: الأعضاء والطلبات والرتب والدردشة من قاعدة البيانات، والتعديل يمر على السيرفر الحارس ===== */
const RA_SRV='https://arsh-server.fakkha2026.workers.dev';
const RA={aid:'',un:[],mem:{},pubC:{},myR:0,meta:null,reqs:[],chat:[],list:null,busy:0};
const raUid=()=>window.CloudSave&&CloudSave.uid&&CloudSave.uid();
const raDB=()=>{try{return window.firebase&&firebase.firestore()}catch(e){return null}};
const raMode=a=>a.mode||(a.open?'open':'req');
const raCond=a=>{const m=raMode(a);return m==='open'?'🔓 مفتوح للكل':m==='req'?'🔐 بطلب وموافقة':'📋 بشروط: '+[a.mlv?'قاعة '+a.mlv+'+':'',a.mpw?'قوة '+fmt(a.mpw)+'+':''].filter(Boolean).join(' · ')};
const raRk=r=>({5:'R5 · القائد',4:'R4 · نائب',3:'R3 · ضابط',2:'R2 · عضو',1:'R1 · عضو جديد'})[r|0]||'R1 · عضو';
const BZL={bear:'الدب القطبي',mammoth:'الماموث'};
const RA_ERR={empty:'اكتب رسالة أول',wc_lv:'الشات العالمي ينفتح لك من القاعة مستوى ٥',wc_wait:'انتظر ١٠ ثواني بين كل رسالة',banned:'حسابك محظور من الكتابة',tr_busy:'الترجمة عليها ضغط، جرّب بعد شوي',tr_many:'ترجمت كثير، انتظر دقيقة',tr_off:'الترجمة مو شغالة للحين',not_found:'الشات العالمي والترجمة ما اشتغلوا بالسيرفر للحين',not_mem:'هذا اللاعب مو في تحالفك',cap:'تعديت سعة الإرسال',cap50:'أقصى دعم ٥٠ ألف بالمرة',slow:'أرسلت تجار كثير، انتظر شوي وجرب',in_ally:'أنت داخل تحالف من قبل',name_taken:'اسم التحالف مستخدم',tag_taken:'رمز التحالف مستخدم',full:'التحالف ممتلي',no_ally:'التحالف مو موجود',rank:'رتبتك ما تسمح',busy:'صار ضغط، جرّب مرة ثانية',no_req:'الطلب انلغى',auth:'سجّل دخول أول',self:'ما تقدر على نفسك',no_mem:'اللاعب مو بالتحالف',cond:'ما تنطبق عليك شروط التحالف',no_inv:'الدعوة انتهت',t_has:'عندكم حصن من قبل',r_in:'أنت في حشد ثاني الحين',r_max:'فيه حشود كثيرة للتحالف، انتظر وحدة تخلص',r_same:'فيه حشد من تحالفك على نفس الهدف، انضم له',r_off:'الحشد انطلق أو انلغى',r_full:'الحشد ممتلي',r_pw:'اختار جنود أول',bad_target:'هذا الهدف ما ينفع له حشد',t_land:'المكان يدخل على أرض تحالف ثاني',t_fort:'لازم الحصن يكتمل أول',t_cap:'وصلت حد الرايات',t_ar:'موارد التحالف ما تكفي',t_near:'قريب مرة من الحصن أو راية',t_far:'الراية لازم تكون لاصقة بأرض التحالف',t_farm:'عندكم مزرعة تحالف من قبل',t_out:'لازم يكون داخل أرض التحالف',t_farm:'عندكم نقطة جمع من قبل',t_trap:'عندكم فخين (الحد الأقصى)',b_cd:'الفخ يرتاح للحين',b_off:'صيد الغول مو شغّال الحين',bad:'صار خطأ، جرّب مرة ثانية',in_ally_t:'اللاعب داخل تحالف',not_found:'السيرفر ما تحدّث للحين، جرّب بعد دقايق'};
const raErr=e=>RA_ERR[e&&e.message]||('صار خطأ: '+((e&&e.message)||e));
async function raSrv(op,body){const u=window.firebase&&firebase.auth&&firebase.auth().currentUser;if(!u)throw new Error('auth');const t=await u.getIdToken();
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),20000);const r=await fetch(RA_SRV+(op[0]==='/'?op:'/aly/'+op),{signal:ac.signal,method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify(body||{})}).finally(()=>clearTimeout(tm));const j=await r.json().catch(()=>({}));if(j.now)RA.sk=j.now-Date.now();if(!r.ok||!j.ok)throw new Error(j.err||('خطأ '+r.status));return j}
/* ===== الحشد الحقيقي: محفوظ داخل ملف التحالف (RA.meta.ral) ويوصل الأعضاء لحظياً ===== */
const srvNow=()=>Date.now()+(RA.sk||0),ralAll=()=>{const m=RA.aid&&RA.meta&&RA.meta.ral||{},n=srvNow(),L={};for(const [k,v] of Object.entries(RA.rTmp||{}))if(Date.now()-v.at<15e3)L[k]=v.r;Object.assign(L,m);return Object.entries(L).filter(([,r])=>r&&r.o&&r.j).map(([id,r])=>({id,...r}))};
const ralOpen=()=>{const n=srvNow();return ralAll().filter(r=>r.until>n).sort((a,b)=>a.until-b.until)},ralFor=()=>{const me=raUid();return ralOpen().filter(r=>!r.j[me])};
let ralSeen=null;function ralNew(){const me=raUid(),L=ralOpen(),was=ralSeen;ralSeen={};for(const r of L)ralSeen[r.id]=Object.keys(r.j);if(!was)return;
 for(const r of L){const w=was[r.id];if(!w){if(r.u!==me){G.toast(`🚩 ${r.nm} بدأ حشد على ${r.tn} — انضم له`)}chatSys(`${r.nm} بدأ حشد على ${r.tn} 🚩`)}else if(r.u===me)for(const u of ralSeen[r.id])if(!w.includes(u))G.toast(`${r.j[u].nm} انضم لحشدك 🚩`)}}
function ralGoMap(id){const M=$('map'),onMap=M&&M.classList.contains('on');if(!onMap){closeWin();goMap()}setTimeout(()=>{if(window.WMap&&WMap.ralWin)WMap.ralWin(id)},onMap?0:700)}
/* ملفات الأعضاء العامة (الاسم والحضارة والقوة…) مع ذاكرة دقيقتين */
async function raPub(uid){const c=RA.pubC[uid];if(c&&Date.now()-c.t<120e3)return c.d;const db=raDB();if(!db)return null;
 try{const s=await db.collection('pub').doc(uid).get();const d=s.exists?s.data():null;RA.pubC[uid]={t:Date.now(),d};return d}catch(e){return c?c.d:null}}
function raRe(){try{hud()}catch(e){}const W=$('cwin');if(!W||!W.classList.contains('on'))return;const bx=W.querySelector('.abox');if(!bx)return;const v=bx.dataset.v;if(v==='chat'||bx.querySelector('.chpf'))return;
 if(['hub','mem','add','set','new','sup','help','gift','war'].includes(v)||/^mm:/.test(v)){const sc=W.querySelector('.ain').scrollTop;allyWin(v);const q=W.querySelector('.ain');if(q)q.scrollTop=sc}}
function raOff(){for(const f of RA.un)try{f()}catch(e){}RA.un=[];RA.aid='';RA.help=[];RA.gifts=[];RA.mem={};RA.myR=0;RA.meta=null;RA.reqs=[];RA.chat=[];RA.terrRaw=null;RA.migT=0;ralSeen=null}
function raGone(msg){raOff();setTimeout(raWatch,1500);if(S&&S.ally){S.ally=null;save()}if(msg)G.toast(msg);raRe();const W=$('cwin');if(W&&W.classList.contains('on')&&W.querySelector('.abox'))allyWin('hub')}
async function raMembers(){const me=raUid(),A=S&&S.ally;if(!A||!A.aid)return;const ids=Object.keys(RA.mem).filter(u=>u!==me),now=Date.now();
 const L=await Promise.all(ids.map(async u=>{const p=await raPub(u)||{};return {id:u,nm:String(p.nm||'حاكم').slice(0,20),civ:p.civ||'ar',lv:p.th|0||1,pw:p.pw|0,kp:p.kp|0,r:RA.mem[u].r|0,j:RA.mem[u].j||0,on:p.at&&now-p.at<15*60e3}}));
 if(!S.ally||S.ally.aid!==RA.aid)return;S.ally.mem=L.sort((a,b)=>b.r-a.r||b.pw-a.pw);save();raRe()}
async function raReqs(){const L=await Promise.all(RA.reqs.map(async q=>{const p=await raPub(q.id)||{};return {id:q.id,t:q.t,nm:String(p.nm||'حاكم').slice(0,20),civ:p.civ||'ar',lv:p.th|0||1,pw:p.pw|0}}));RA.reqL=L;raRe()}
function raChat(){const A=S&&S.ally;if(!A||!A.aid)return;const me=raUid();
 A.chat=RA.chat.map(m=>m.sys?{sys:1,txt:m.tx,t:m.t}:{f:m.u===me?'me':String(m.nm||'حاكم').slice(0,20),civ:m.civ||'ar',txt:String(m.tx||''),t:m.t||0}).concat(A.sysL||[]).sort((a,b)=>a.t-b.t).slice(-CH_MAX);
 chatBar();chatRe()}
function raSay(tx){const db=raDB(),u=raUid();if(!db||!u||!RA.aid)return G.toast('ما فيه اتصال');
 db.collection('alliances').doc(RA.aid).collection('chat').add({u,nm:S.name,civ:civ.id,tx,t:Date.now()}).catch(()=>G.toast('ما انرسلت الرسالة'))}
function raSub(aid){const db=raDB(),me=raUid();if(!db||!me||!aid)return;if(RA.aid===aid&&RA.un.length)return;raOff();RA.aid=aid;if(RA.w){RA.w();RA.w=null}raSrv('pw',{}).catch(()=>{});clearInterval(RA.pwT);RA.pwT=setInterval(()=>{if(RA.aid)raSrv('pw',{}).catch(()=>{})},10*60e3);const R=db.collection('alliances').doc(aid);
 RA.un.push(R.onSnapshot(s=>{if(!s.exists){raGone('التحالف انحل');return}const d=s.data();RA.meta=d;RA.terrRaw=d.terr||null;try{ralNew()}catch(e){}
  if(!S.ally||S.ally.aid!==aid)S.ally={nm:d.nm,tg:d.tg,aid,mem:[],sup:{},cd:{}};else{S.ally.nm=d.nm;S.ally.tg=d.tg}save();raRe()},()=>{}));
 RA.un.push(R.collection('mem').onSnapshot(q=>{const M={};q.forEach(d=>M[d.id]=d.data());if(!M[me]){if(Object.keys(RA.mem).length||q.size)raGone('طلعت من التحالف');return}
  const was=RA.mem;RA.mem=M;RA.myR=M[me].r|0;
  if(Object.keys(was).length){for(const u in M)if(!was[u]&&u!==me)raPub(u).then(p=>chatSys(`${(p&&p.nm)||'لاعب'} انضم للتحالف 🤝`));for(const u in was)if(!M[u])chatSys(`${((RA.pubC[u]||{}).d||{}).nm||'لاعب'} طلع من التحالف`)}
  raMembers()},()=>{}));
 RA.un.push(R.collection('req').onSnapshot(q=>{RA.reqs=[];q.forEach(d=>RA.reqs.push({id:d.id,t:d.data().t||0}));raReqs()},()=>{}));
 RA.un.push(R.collection('help').onSnapshot(q=>{RA.help=[];q.forEach(d=>RA.help.push(Object.assign({id:d.id},d.data())));raHelpMine();raRe()},()=>{}));
 RA.un.push(R.collection('gifts').orderBy('t','desc').limit(60).onSnapshot(q=>{RA.gifts=[];q.forEach(d=>RA.gifts.push(d.data()));raGifts()},()=>{}));
 RA.un.push(R.collection('chat').orderBy('t','desc').limit(100).onSnapshot(q=>{RA.chat=[];q.forEach(d=>RA.chat.push(d.data()));RA.chat.reverse();raChat()},()=>{}))}
const raK=k=>String(k||'').replace(/[^\w-]/g,'');
/* طلبات مساعدة الأعضاء الثانيين اللي ما ساعدتهم */
function raHelpable(){const me=raUid(),now=Date.now();return (RA.help||[]).filter(d=>d.u!==me&&!(d.by||[]).includes(me)&&(d.n|0)<(d.mx|0)&&(d.end||0)>now)}
/* لما الأعضاء يساعدونك: كل مساعدة تنقص ١٪ من وقت الشغل (أقل شي دقيقة) */
function raHelpMine(){const me=raUid(),now=Date.now(),db=raDB();if(!S||!S.jobs)return;let ch=0;
 for(const d of (RA.help||[]).filter(d=>d.u===me)){const j=S.jobs.find(x=>raK(x.key)===d.k&&x.end>now);
  if(!j){if((d.end||0)<now-60e3||(d.n|0)>=(d.mx|0))db&&db.collection('alliances').doc(RA.aid).collection('help').doc(d.id).delete().catch(()=>{});continue}
  j.hlp=j.hlp||{n:0,max:d.mx|0};let k=0;while((j.hlp.n|0)<(d.n|0)){j.end=Math.max(now,j.end-Math.max(60e3,j.dur*10));j.hlp.n=(j.hlp.n|0)+1;k++}
  if(k){ch=1;G.toast(`التحالف ساعدك ${k>1?k+' مرات':''} في ${jobName(j)} 🤝`)}}
 if(ch){save();overlay();alyHelpRe()}}
function raGift(r,why){if(!S||!S.ally||!S.ally.aid)return;raSrv('gift',{r,why}).catch(()=>{})}
function raGifts(){const A=S&&S.ally;if(!A||!A.aid)return;const me=raUid(),now=Date.now(),got=new Set(A.gotG||[]);A.gifts=(A.gifts||[]).filter(g=>g.exp>now);const have=new Set(A.gifts.map(g=>g.id));let n=0;
 for(const d of RA.gifts||[]){if(d.u===me||got.has(d.gid)||have.has(d.gid)||(d.t||0)+GIFT_EXP<=now)continue;A.gifts.push({id:d.gid,r:d.r|0,from:String(d.from||'حاكم'),why:String(d.why||''),at:d.t,exp:d.t+GIFT_EXP});n++}
 if(A.gifts.length>GIFT_MAX)A.gifts=A.gifts.slice(-GIFT_MAX);if(n){save();alyGiftRe();hud()}}
/* أول ما يدخل: يشوف تحالفه الحقيقي من ملفه العام. التحالف القديم (المحلي) يتحول لحقيقي، والأعضاء الوهميين ينشالون */
let raTry=0;async function raStart(){setTimeout(raInvWatch,500);const u=raUid(),db=raDB();if(!u||!db||!S){if(++raTry<60)setTimeout(raStart,3000);return}let p=null;
 try{const s=await db.collection('pub').doc(u).get();p=s.exists?s.data():{}}catch(e){setTimeout(raStart,15000);return}
 if(p.aid){raSub(p.aid);return}
 if(S.ally&&!S.ally.aid&&S.ally.nm){const A=S.ally;A.mem=[];A.cs=[];A.wr=[];A.er=[];A.gifts=[];A.sup={};save();
  await raConv();
  return}
 if(S.ally&&S.ally.aid){S.ally=null;save();hud()}raWatch();raInvWatch()}
/* ينتظر القبول: أول ما يصير له تحالف بملفه العام يدخل */
function raWatch(){const db=raDB(),u=raUid();if(!db||!u||RA.w)return;RA.w=db.collection('pub').doc(u).onSnapshot(s=>{const d=s.exists?s.data():{};if(d.aid&&!RA.aid){RA.w();RA.w=null;raSub(d.aid);G.toast('🎉 انقبلت في التحالف!');RA.list=null;raRe()}},()=>{})}
/* تحويل التحالف المحلي القديم لحقيقي (ويحفظ سبب الفشل عشان يبان بالإعدادات) */
async function raConv(){const A=S&&S.ally;if(!A||A.aid||!A.nm||RA.cb)return;RA.cerr='';RA.cb=1;raRe();
 const to=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
 try{await to(CloudSave.claim('anames',A.nm).catch(()=>0),8000);await to(CloudSave.claim('atags',A.tg).catch(()=>0),8000);
  const j=await raSrv('create',{nm:A.nm,tg:A.tg});A.aid=j.aid;save();raSub(j.aid);G.toast('تحالفك صار حقيقي 🛡️ — يطلع بالبحث والأعضاء لاعبين حقيقيين')}
 catch(e){RA.cerr=e&&e.name==='AbortError'?'السيرفر ما رد، تأكد من النت وجرب مرة ثانية':raErr(e);G.toast('ما قدرت أحوّل تحالفك لحقيقي: '+RA.cerr)}RA.cb=0;raRe()}
/* الدعوات اللي توصلني (لما ما عندي تحالف) */
function raInvWatch(){const db=raDB(),u=raUid();if(!db||!u||RA.iw)return;RA.iw=db.collection('inv').doc(u).collection('a').onSnapshot(q=>{const was=(RA.invs||[]).length;RA.invs=[];q.forEach(d=>RA.invs.push(d.data()));if(RA.invs.length>was&&!(S&&S.ally))G.toast(`📨 وصلتك دعوة من تحالف [${RA.invs[RA.invs.length-1].tg}]`);raRe()},()=>{})}
/* بيانات أي تحالف (للبطاقة من الخريطة) */
async function raInfo(aid){const db=raDB();if(!db||!aid)return null;try{const s=await db.collection('alliances').doc(aid).get();if(!s.exists)return null;const a=Object.assign({id:aid},s.data());const p=await raPub(a.lead);a.ldr=p?p.nm:'';
 const me=raUid();const q=await db.collection('alliances').doc(aid).collection('req').doc(me).get().catch(()=>null);a.mine=!!(q&&q.exists);return a}catch(e){return null}}
async function raJoin(aid){try{const j=await raSrv('join',{aid});if(j.aid){S.ally=null;raSub(j.aid);G.toast('انضميت للتحالف 🤝')}else G.toast('أرسلت طلب انضمام ✉️ — انتظر موافقة القائد');return j}catch(e){G.toast(raErr(e));return null}}
async function raInvite(u){try{await raSrv('invite',{u});G.toast('أرسلت دعوة للتحالف 📨');return true}catch(e){G.toast(raErr(e));return false}}
/* قائمة التحالفات للانضمام */
async function raList(){const db=raDB();if(!db)return;try{const q=await db.collection('alliances').limit(300).get();const L=[];q.forEach(d=>L.push(Object.assign({id:d.id},d.data())));L.sort((a,b)=>(b.pw|0)-(a.pw|0)||(b.n|0)-(a.n|0));
 const me=raUid();await Promise.all(L.map(async a=>{const s=await db.collection('alliances').doc(a.id).collection('req').doc(me).get().catch(()=>null);a.mine=!!(s&&s.exists);const p=await raPub(a.lead);a.ldr=p?p.nm:''}));RA.list=L}catch(e){RA.list=RA.list||[]}raRe()}
/* ===== مركز التجارة: دعم موارد لأعضاء التحالف (مثل رايز) ===== */
function trCap(l){return 50000*Math.max(1,l|0)}
/* حد الدعم للاعبين (المطوّر مستثنى): أقصى ٥٠ ألف بالمرة، ودعم وحد كل أسبوع */
const SUP_MAX=50000,SUP_WEEK=7*864e5;
function supCap(l){return isDev()?trCap(l):Math.min(trCap(l),SUP_MAX)}
function supLeft(){return isDev()||!S||!S.trW?0:Math.max(0,S.trW+SUP_WEEK-Date.now())}
function supLeftTxt(ms){const w=(n,a,b,c,d)=>n===1?a:n===2?b:n<=10?n+' '+c:n+' '+d,dd=Math.floor(ms/864e5),h=Math.floor(ms%864e5/3600e3),m=Math.ceil(ms%3600e3/60e3);
 return dd?w(dd,'يوم','يومين','أيام','يوم')+(h?' و'+w(h,'ساعة','ساعتين','ساعات','ساعة'):''):h?w(h,'ساعة','ساعتين','ساعات','ساعة')+(m?' و'+w(m,'دقيقة','دقيقتين','دقايق','دقيقة'):''):w(Math.max(1,m),'دقيقة','دقيقتين','دقايق','دقيقة')}
function supLockHtml(){const l=supLeft();return l?`<div class="need">⏳ الدعم القادم متاح بعد ${supLeftTxt(l)}</div>`:''}
function trTax(l){return Math.max(8,20-Math.floor(((l|0)-1)/2))}
function trBld(){return S&&S.blds.find(b=>b.t==='trade'&&b.lv>0)}
let TRS={u:null,r:{}};
const TR_R=[['food','الطعام'],['wood','الخشب'],['stone','الحجر'],['gold','الذهب']];
function tradeWin(u){const W=$('cwin'),A=S.ally;
 if(!A||!A.aid)return G.toast('لازم تكون في تحالف عشان ترسل موارد');
 const tb=trBld();if(!tb)return G.toast('ابنِ مركز التجارة أول (يفتح عند القاعة ٥)');
 const cap=supCap(tb.lv),tax=trTax(tb.lv),lk=supLeft();let h='';
 if(u===undefined&&TRS.u)u=null;
 if(!u){TRS={u:null,r:{}};const ML=A.mem||[];
  h=`<p class="anote">🐪 سعة الإرسال <b>${fmt(cap)}</b> · الضريبة <b>${tax}%</b>${isDev()?' · طوّر المركز تزيد السعة وتنقص الضريبة':' · دعم وحد كل أسبوع'}</p>${supLockHtml()}`+(ML.length?ML.map(m=>`<div class="arow"><div class="aic">👤</div><div class="atx"><b>${escA(m.nm)}</b><span>القوة ${fmt(m.pw)} · قاعة ${m.lv}</span></div><button class="abt" data-tu="${m.id}" ${lk?'disabled':''}>🐪 دعم</button></div>`).join(''):'<p class="anote">ما فيه أعضاء غيرك بالتحالف للحين.</p>');
 }else{const m=(A.mem||[]).find(x=>x.id===u);if(!m){TRS.u=null;return tradeWin(null)}if(lk){TRS.u=null;G.toast('⏳ الدعم القادم متاح بعد '+supLeftTxt(lk));return tradeWin(null)}
  if(TRS.u!==u)TRS={u,r:{}};const R=TRS.r;let sum=0;for(const [k] of TR_R)sum+=R[k]|0;
  const need=k=>(R[k]|0)+Math.ceil((R[k]|0)*tax/100);
  h=`<div class="arow"><div class="aic">👤</div><div class="atx"><b>ترسل إلى: ${escA(m.nm)}</b><span>القوة ${fmt(m.pw)} · قاعة ${m.lv}</span></div></div>`+
   TR_R.map(([k,nm])=>{const have=Math.floor(S.res[k]||0),mx=Math.max(0,Math.min(Math.floor(have*100/(100+tax)),cap-sum+(R[k]|0)));
    return `<div class="arow trrow"><div class="aic">${IC[k]||''}</div><div class="atx"><b>${nm}</b><span>عندك ${fmt(have)}</span><input type="range" min="0" max="${mx}" step="${Math.max(1,Math.round(mx/100))}" value="${Math.min(R[k]|0,mx)}" data-tr="${k}" style="width:100%"></div><input class="trin" type="number" inputmode="numeric" min="0" max="${mx}" value="${R[k]|0}" data-tn="${k}" style="width:84px"></div>`}).join('')+
   `<p class="anote">المجموع <b>${fmt(sum)}</b> / ${fmt(cap)} · الضريبة ${tax}%: <b>${fmt(TR_R.reduce((a,[k])=>a+need(k)-(R[k]|0),0))}</b><br>يوصله كامل اللي تختاره، والضريبة تنخصم منك فوقه.</p>
   <button class="abt big" data-tsend="1" ${sum?'':'disabled'}>🐪 إرسال التاجر</button>`}
 W.innerHTML=`<div class="abox" role="dialog" aria-label="مركز التجارة"><div class="ahead">${u?'<button class="aback" data-tb="1" aria-label="رجوع">➜</button>':'<span class="gsp"></span>'}<b>مركز التجارة</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">${h}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;
 const set=(k,v)=>{const R=TRS.r;let o=0;for(const [q] of TR_R)if(q!==k)o+=R[q]|0;const have=Math.floor(S.res[k]||0);R[k]=Math.max(0,Math.min(Math.floor(+v||0),Math.floor(have*100/(100+tax)),cap-o))};
 W.querySelectorAll('[data-tr]').forEach(i=>{i.oninput=()=>{set(i.dataset.tr,i.value);const n=W.querySelector(`[data-tn="${i.dataset.tr}"]`);if(n)n.value=TRS.r[i.dataset.tr]|0};i.onchange=()=>{const sc=W.querySelector('.ain').scrollTop;tradeWin(u);W.querySelector('.ain').scrollTop=sc}});
 W.querySelectorAll('[data-tn]').forEach(i=>{i.onchange=()=>{set(i.dataset.tn,i.value);const sc=W.querySelector('.ain').scrollTop;tradeWin(u);W.querySelector('.ain').scrollTop=sc}});
 W.querySelector('.abox').onclick=async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.tu)return tradeWin(b.dataset.tu);
  if(b.dataset.tb){TRS.u=null;return tradeWin(null)}
  if(b.dataset.tsend){const R={},tx={};let sum=0;for(const [k] of TR_R){const v=TRS.r[k]|0;if(v>0){R[k]=v;tx[k]=v+Math.ceil(v*tax/100);sum+=v}}
   if(!sum)return;if(sum>cap)return G.toast('تعديت سعة الإرسال');if(!can(tx))return G.toast('مواردك ما تكفي مع الضريبة');
   b.disabled=true;b.textContent='جاري الإرسال…';
   try{const j=await raSrv('send',{u,r:R});pay(tx);if(j.sw)S.trW=j.sw;const m=(A.mem||[]).find(x=>x.id===u);
    S.trd=(S.trd||[]).filter(c=>c.t1>Date.now());if(j.a&&j.b)S.trd.push({a:j.a,b:j.b,t0:Date.now(),t1:Date.now()+(j.dur||60e3),nm:m?m.nm:''});
    save();hud();TRS={u:null,r:{}};G.toast(`🐪 التاجر طلع لـ${m?m.nm:'عضو التحالف'} — يوصل بعد ${Math.ceil((j.dur||60e3)/60e3)} دقيقة`);closeWin()}
   catch(err){const wm=/^week:(\d+)/.exec(err&&err.message||'');if(wm){S.trW=Date.now()-(SUP_WEEK-(+wm[1]));save();closeWin();return G.toast('⏳ الدعم القادم متاح بعد '+supLeftTxt(+wm[1]))}b.disabled=false;b.textContent='🐪 إرسال التاجر';G.toast(raErr(err))}}};
}
/* الموارد اللي جاية لي من أعضاء التحالف: توصل بالبريد لما يوصل التاجر */
function incTick(){const now=Date.now(),L=S.inc;let ch=0;
 for(let i=L.length-1;i>=0;i--){const x=L[i];if(x.arr>now)continue;L.splice(i,1);ch=1;
  const RN2={food:'طعام',wood:'خشب',stone:'حجر',gold:'ذهب'},t=Object.entries(x.r).filter(([k,v])=>RN2[k]&&v>0).map(([k,v])=>fmt(v)+' '+RN2[k]).join('، ');
  const att={};for(const k in x.r)if(RN2[k]&&x.r[k]>0)att[k]=x.r[k]|0;
  mlAdd('aly','🐪 وصلك دعم موارد',`أرسل لك ${x.from} من تحالفك: ${t}. استلمها من المرفقات.`,att,0,x.from);G.toast(`🐪 وصلك دعم موارد من ${x.from}`)}
 if(ch)save()}
const ALY_TILES=[['mem','👥','الأعضاء'],['sup','🤝','طلب الدعم'],['add','➕','الطلبات'],['help','🔨','المساعدة'],['gift','🎁','الهدايا'],['tech','📜','الأبحاث'],['war','⚔️','الحرب'],['land','🚩','الأراضي'],['chat','💬','الدردشة'],['set','⚙️','الإعدادات']];
function allyWin(view){view=view||'hub';const W=$('cwin');let h='',title='التحالف',back='castle';
 const ttl=ms=>{ms=Math.max(0,ms);const hh=Math.floor(ms/3600e3),mm=Math.floor(ms%3600e3/60e3),ss=Math.floor(ms%60e3/1e3);return hh?`${hh}س ${mm}د`:`${mm}د ${ss}ث`};
 const row=(nm,sub,btn,attr,off,ic)=>`<div class="arow">${ic?`<div class="aic">${ic}</div>`:''}<div class="atx"><b>${nm}</b><span>${sub}</span></div><button class="abt ${off?'off':''}" ${attr} ${off?'disabled':''}>${btn}</button></div>`;
 if(view==='chat'&&!S.ally){title='الدردشة';h=chatHtml()}else if(!S.ally){title='التحالفات';
  const tb=RA.tab||'find';
  h=(RA.invs&&RA.invs.length?`<p class="anote" style="margin:4px 0">📨 دعوات وصلتك</p>`+RA.invs.map(v=>`<div class="arow"><div class="aic">📨</div><div class="atx"><b>[${escA(v.tg)}] ${escA(v.nm)}</b><span>دعاك ${escA(v.from)}</span></div><button class="abt" data-a="ainv" data-k="${v.aid}">قبول</button><button class="abt off" data-a="dinv" data-k="${v.aid}">رفض</button></div>`).join(''):'')+`<div class="gtabs"><button class="${tb==='find'?'on':''}" data-a="atab" data-v="find">🔍 بحث عن تحالف</button><button class="${tb==='make'?'on':''}" data-a="atab" data-v="make">➕ إنشاء تحالف</button></div>`;
  if(tb==='make')h+=`<div class="acard"><div class="aflag"></div><div class="ainfo"><b>أنشئ تحالفك</b><span>أنت تصير القائد، وتحدد طريقة الانضمام من الإعدادات.</span></div></div>
  <div class="aform"><label>اسم التحالف<input id="alyNm" maxlength="16" placeholder="مثلاً: فرسان الصحراء"></label><label>الرمز (٢–٤ حروف)<input id="alyTg" maxlength="4" placeholder="FRS"></label><button class="abt big" data-a="new">إنشاء التحالف</button></div>`;
  else if(!raUid())h+='<p class="anote">جاري الاتصال…</p>';
  else{if(!RA.list&&!RA.busy){RA.busy=1;raList().finally(()=>RA.busy=0)}
   const q=(RA.q||'').trim().toLowerCase(),myP=power(),myL=th();
   const L=(RA.list||[]).filter(a=>!q||String(a.nm).toLowerCase().includes(q)||String(a.tg).toLowerCase().includes(q));
   h+=`<div class="aform"><label>ابحث بالاسم أو الرمز<input id="alyQ" maxlength="16" value="${escA(RA.q||'')}" placeholder="مثلاً: FRS" autocomplete="off"></label></div>`;
   h+=!RA.list?'<p class="anote">جاري التحميل…</p>':L.length?L.map((a,i)=>{const m=raMode(a),ok=m!=='cond'||(myL>=(a.mlv|0)&&myP>=(a.mpw|0));
    return row(`${i+1}. [${escA(a.tg)}] ${escA(a.nm)}`,`👑 ${escA(a.ldr||'…')} · 👥 ${a.n|0} · ⚔️ ${fmt(a.pw|0)}<br>${raCond(a)}`,a.mine?'ألغِ الطلب':!ok?'ما تنطبق':m==='req'?'اطلب انضمام':'انضم',`data-a="${a.mine?'unreq':'join'}" data-k="${a.id}"`,!a.mine&&!ok,'🛡️')}).join(''):`<p class="anote">${q?'ما لقيت تحالف بهالاسم':'ما فيه تحالفات للحين — أنشئ أول تحالف!'}</p>`;
   h+=`<button class="abt" data-a="rlist" style="margin-top:6px">🔄 تحديث القائمة</button>`}
 }else{alyTick();const A=S.ally,now=Date.now(),tot=A.mem.reduce((a,m)=>a+m.pw,0)+power();
  if(view==='hub'){
   h=`<div class="acard2"><div class="abanner"><span class="anm">${escA(A.nm)}</span><span class="atg">${A.tg?'['+escA(A.tg)+']':''}</span></div><div class="astats"><span><img class="tic" src="ic_crown.webp" alt=""> ${escA(A.aid&&RA.meta&&RA.meta.lead!==raUid()?((A.mem.find(m=>m.id===RA.meta.lead)||{}).nm||'…'):S.name)}</span><span><img class="tic" src="ic_power.webp" alt=""> ${fmt(tot)}</span><span><img class="tic" src="ic_mem.webp" alt=""> ${A.mem.length+1}/${alyMax()}</span></div></div>`;
   const act=['res','atk','def'].filter(k=>k==='res'?A.sup.res:alySup(k)).length;giftGen();const gcount=(A.gifts||[]).filter(g=>g.exp>now).length+(A.big|0);
   h+=`<div class="agrid">`+ALY_TILES.map(([k,ic,nm,soon])=>`<button class="atile ${soon?'soon':''}" data-a="nav" data-v="${k}"><img src="al_${k}.webp" alt=""><b>${nm}</b>${soon?'<small>قريباً</small>':k==='sup'&&act?`<em>${act}</em>`:k==='gift'&&gcount?`<em>${gcount}</em>`:k==='help'&&alyHelpN()?`<em>${alyHelpN()}</em>`:k==='tech'&&techReadyN()?`<em>${techReadyN()}</em>`:k==='war'&&warN()?`<em>${warN()}</em>`:k==='chat'&&chatUnread()?`<em>${chatUnread()}</em>`:''}</button>`).join('')+`</div>`;
  }else{back='hub';title=(ALY_TILES.find(t=>t[0]===view)||[,,'التحالف'])[2];if(/^td:/.test(view)){back='tech';title=TK[view.slice(3)].nm}if(/^wr:/.test(view)){back='war';title='الانضمام للحشد'}if(/^ed:/.test(view)){back='war';title='الدفاع'}
   if(view==='sup'&&A.aid){const tb=trBld(),ML=(A.mem||[]);
    const lk=supLeft();h=(tb?`<p class="anote">🐪 مركز التجارة مستوى ${tb.lv} · سعة الإرسال ${fmt(supCap(tb.lv))} · الضريبة ${trTax(tb.lv)}%${isDev()?'':' · دعم وحد كل أسبوع'}</p>${supLockHtml()}`:`<p class="anote">🐪 تحتاج تبني <b>مركز التجارة</b> عشان ترسل موارد لأعضاء تحالفك (يفتح عند القاعة ٥).</p>`)+
     (ML.length?ML.map(m=>row(escA(m.nm),`القوة ${fmt(m.pw)} · قاعة ${m.lv}`,'🐪 دعم',`data-a="trdu" data-k="${m.id}"`,!tb||!!lk,'👤')).join(''):'<p class="anote">ما فيه أعضاء غيرك للحين.</p>');
   }else if(view==='sup'){const r=A.sup.res,rc=(A.cd.res||0)-now;
    h=row('دعم موارد',r?`في الطريق، يوصل بعد ${ttl(r.at-now)}`:rc>0?`تقدر تطلب بعد ${ttl(rc)}`:'الأعضاء يرسلون لك طعام وخشب وحجر وذهب','اطلب','data-a="res"',!!r||rc>0||!A.mem.length,'🌾');
    for(const [k,nm,ds,ic] of [['atk','دعم هجوم','جيوش الأعضاء تهجم معك وتزيد قوة هجومك','⚔️'],['def','دعم دفاع','جيوش الأعضاء توقف في مدينتك وتزيد قوتك','🛡️']]){const x=alySup(k),cd=(A.cd[k]||0)-now;
     if(x)h+=row(nm,`+${fmt(x.pw)} قوة · يسحبونه بعد ${ttl(x.until-now)}`,'رجّعه',`data-a="back" data-k="${k}"`,0,ic);
     else h+=row(nm,cd>0?`تقدر تطلب بعد ${ttl(cd)}`:ds,'اطلب',`data-a="${k}"`,cd>0||!A.mem.length,ic)}
    if(!A.mem.length)h+=`<p class="anote">أضف أعضاء أول عشان تقدر تطلب دعم</p>`;
   }else if(view==='mem'&&A.aid){const my=RA.myR;
    h=row(`${escA(S.name)}${my===5?' 👑':''}`,`${raRk(my)} · قوة ${fmt(power())}`,'أنت','',1,'R'+my)+(A.mem.length?A.mem.map(m=>row(`${escA(m.nm)}${m.r===5?' 👑':''}`,`${raRk(m.r)} · قاعة ${m.lv} · قوة ${fmt(m.pw)} · ${m.on?'🟢 متصل':'⚪ مو متصل'}`,(my===5||(my===4&&m.r<4))?'⚙️':'👤',(my===5||(my===4&&m.r<4))?`data-a="nav" data-v="mm:${m.id}"`:'',!(my===5||(my===4&&m.r<4)),'R'+m.r)).join(''):'<p class="anote">ما فيه أعضاء غيرك للحين — خلهم يدورون تحالفك وينضمون</p>');
   }else if(/^mm:/.test(view)){back='mem';const m=A.mem.find(x=>x.id===view.slice(3)),my=RA.myR;title=m?m.nm:'العضو';
    if(!m)h='<p class="anote">العضو طلع من التحالف</p>';else{h=row(escA(m.nm),`${raRk(m.r)} · قاعة ${m.lv} · قوة ${fmt(m.pw)}`,'','',1,'R'+m.r).replace(/<button[^>]*><\/button>/,'');
     if(my===5){for(const r of [4,3,2,1])if(r!==m.r)h+=row(`${r>m.r?'⬆️ رقّه':'⬇️ نزّله'} لـ R${r}`,raRk(r),'تم',`data-a="rk" data-u="${m.id}" data-r="${r}"`,0,'R'+r);
      h+=row('👑 سلّمه القيادة','يصير هو القائد وأنت تصير نائب R4','سلّم',`data-a="rk" data-u="${m.id}" data-r="5"`,0,'👑')}
     else if(my===4&&m.r<3){for(const r of [3,2])if(r>m.r)h+=row(`⬆️ رقّه لـ R${r}`,raRk(r),'تم',`data-a="rk" data-u="${m.id}" data-r="${r}"`,0,'R'+r)}
     if(my===5||(my===4&&m.r<4))h+=row('🚪 اطرده من التحالف','يطلع من التحالف على طول','اطرد',`data-a="kick" data-u="${m.id}"`,0,'🚪')}
   }else if(view==='mem'){
    h=row(`${escA(S.name)} 👑`,`القائد · قوة ${fmt(power())}`,'أنت','',1,'R5')+A.mem.map((m,i)=>row(escA(m.nm),`مستوى ${m.lv} · قوة ${fmt(m.pw)}`,'طرد',`data-a="kick" data-i="${i}"`,0,'R1')).join('');
   }else if(view==='add'&&A.aid){const L=RA.reqL||[];
    h=RA.myR<4?'<p class="anote">قبول الطلبات للقائد والنواب (R4) بس</p>':L.length?L.map(q=>`<div class="arow"><div class="aic">🏰</div><div class="atx"><b>${escA(q.nm)}</b><span>قاعة ${q.lv} · قوة ${fmt(q.pw)}</span></div><button class="abt" data-a="acc" data-u="${q.id}">قبول</button><button class="abt off" data-a="rej" data-u="${q.id}">رفض</button></div>`).join(''):`<p class="anote">ما فيه طلبات انضمام الحين${RA.meta&&RA.meta.open?' — تحالفكم مفتوح، أي أحد ينضم على طول بدون طلب':''}</p>`;
   }else if(view==='add'){
    h=A.mem.length<alyMax()-1?alyCands().map((c,i)=>row(escA(c.nm),`مستوى ${c.lv} · قوة ${fmt(c.pw)}`,'أضف',`data-a="add" data-i="${i}"`,0,'🏰')).join(''):`<p class="anote">التحالف ممتلي (${alyMax()})</p>`;
   }else if(view==='help'&&A.aid&&false){
   }else if(view==='help'){if(A.aid){const O=raHelpable();h=`<div class="arow"><div class="aic">🤝</div><div class="atx"><b>ساعد أعضاء تحالفك</b><span>${O.length?O.length+' طلب مساعدة ينتظرك':'ما فيه طلبات الحين'}</span></div><button class="abt ${O.length?'':'off'}" data-a="rhelp" ${O.length?'':'disabled'}>ساعد الكل</button></div>`+O.slice(0,30).map(d=>`<div class="arow"><div class="aic">🔨</div><div class="atx"><b>${escA(d.nm)}</b><span>${escA(d.jn)} · ${d.n|0}/${d.mx|0}</span></div></div>`).join('')+'<p class="anote" style="margin:8px 0 4px">🔨 شغلاتك</p>'}else h='';const L=S.jobs.filter(j=>j.end>now),can=L.filter(alyCanHelp).length;
    h+=`<p class="anote">كل مساعدة من عضو تنقص ١٪ من وقت الشغل (أقل شي دقيقة). عدد المساعدات = عدد أعضاء تحالفك (${alyHelpMax()}).</p>`;
    if(!A.mem.length)h+=`<p class="anote">أضف أعضاء أول عشان يساعدونك</p>`;
    else if(!L.length)h+=`<p class="anote">ما عندك بناء ولا تدريب ولا علاج شغّال الحين</p>`;
    else{if(can>1)h+=`<button class="abt big" data-a="helpall">اطلب مساعدة للكل (${can})</button>`;
     h+=L.map(j=>{const ic=j.kind==='train'?'⚔️':j.kind==='heal'?'➕':'🔨',H=j.hlp;
      return row(jobName(j),`باقي ${ttl(j.end-now)}${H?` · ساعدوك ${H.n}/${H.max}`:''}`,H?(H.n>=H.max?'خلصت':'يساعدونك'):'اطلب',`data-a="help1" data-k="${j.key}"`,!alyCanHelp(j),ic)}).join('')}
   }else if(view==='tech'||/^td:/.test(view)){h=techHtml(view,ttl);
   }else if(view==='war'||/^(wr|ed):/.test(view)){h=warHtml(view,row,ttl);
   }else if(view==='land'){h=landHtml(row,ttl);
   }else if(view==='chat'){title='الدردشة';h=chatHtml();
   }else if(view==='gift'){giftGen();const G_=(A.gifts||[]).filter(g=>g.exp>now),c0=G_.filter(g=>!g.r).length,c1=G_.filter(g=>g.r).length,L=G_.filter(g=>g.r===giftTab).sort((a,b)=>b.at-a.at),gk=A.gk|0;
    h=`<div class="gkbar">${giftImg(2,'gkimg')}<div class="gkin"><b>مفتاح التحالف ${gk}/${GK_MAX}</b><div class="jb"><i style="width:${gk/GK_MAX*100}%"></i></div><span>كل هدية تفتحها تعبّي الشريط</span></div>${A.big?`<button class="abt" data-a="gbig">افتح (${A.big})</button>`:''}</div>
    <div class="gtabs"><button class="${giftTab?'':'on'}" data-a="gtab" data-v="0">عادية${c0?` <em>${c0}</em>`:''}</button><button class="${giftTab?'on':''}" data-a="gtab" data-v="1">نادرة${c1?` <em>${c1}</em>`:''}</button></div>`;
    if(!A.mem.length)h+=`<p class="anote">أضف أعضاء أول، الهدايا توصلك منهم</p>`;
    else if(!L.length)h+=`<p class="anote">ما فيه هدايا ${giftTab?'نادرة':'عادية'} الحين، تجيك لما الأعضاء ${giftTab?'يفتحون صناديق ذهبية':'يهزمون برابرة'}</p>`;
    else{h+=`<button class="abt big" data-a="gall">استلم الكل (${L.length})</button>`;
     h+=L.map(g=>`<div class="arow"><div class="aic gic">${giftImg(g.r)}</div><div class="atx"><b>${escA(g.from)}</b><span>${g.why} · تنتهي بعد ${ttl(g.exp-now)}</span></div><button class="abt" data-a="g1" data-i="${g.id}">استلم</button></div>`).join('')}
   }else if(view==='set'&&A.aid){const op=RA.meta&&RA.meta.open;
    const M_=RA.meta||{},md=raMode(M_);
    h=(RA.myR>=4?`<div class="gsec"><h5>طريقة الانضمام</h5><div class="gtabs">${[['open','🔓 مفتوح'],['cond','📋 بشروط'],['req','🔐 بطلب']].map(([k,n])=>`<button class="${md===k?'on':''}" data-a="amode" data-v="${k}">${n}</button>`).join('')}</div>
     <p class="anote">${md==='open'?'أي أحد ينضم على طول':md==='req'?'الطلبات توصل للقائد والنواب ويقبلون أو يرفضون':'ينضم على طول لو تنطبق عليه الشروط'}</p>
     ${md==='cond'?`<div class="aform"><label>أقل مستوى قاعة<input id="amLv" type="number" inputmode="numeric" min="0" max="30" value="${M_.mlv|0}"></label><label>أقل قوة<input id="amPw" type="number" inputmode="numeric" min="0" value="${M_.mpw|0}"></label><button class="abt big" data-a="acond">حفظ الشروط</button></div>`:''}</div>`:'')
     +aColHtml()+row('مغادرة التحالف',RA.myR===5?(A.mem.length?'القيادة تنتقل لأعلى رتبة بعدك':'أنت آخر واحد — التحالف ينحذف'):'تطلع من التحالف','غادر','data-a="leave"',0,'🚪');
   }else if(view==='set'){
    h=(raUid()?row('⚠️ تحالفك للحين محلي','ما يطلع بالبحث وما ينفع فيه صلاحيات ولا دعوات'+(RA.cb?'<br>⏳ جاري التحويل… انتظر شوي':RA.cerr?'<br>❌ السبب: '+escA(RA.cerr):''),RA.cb?'جاري…':'حوّله لحقيقي','data-a="raconv"',RA.cb,'🛡️'):'')+aColHtml()+row('مغادرة التحالف','تطلع من التحالف وينحذف','غادر','data-a="leave"',0,'🚪');
   }else{h=`<p class="anote">هذي الخانة نسويها بعدين <img class="tic lk" src="ic_lock.webp" alt=""></p>`}
  }}
 W.innerHTML=`<div class="abox" data-v="${view}" role="dialog" aria-label="${title}"><div class="ahead"><button class="aback" data-a="nav" data-v="${back}" aria-label="رجوع">➜</button><b>${title}</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">${h}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;
 {const q=$('alyQ');if(q){q.oninput=()=>{RA.q=q.value;clearTimeout(RA.qt);RA.qt=setTimeout(()=>{const p=q.selectionStart;allyWin(view);const q2=$('alyQ');if(q2){q2.focus();try{q2.setSelectionRange(p,p)}catch(e){}}},350)}}}
 if(view==='chat'){const L=$('chList');if(L)L.scrollTop=chKeep>=0?chKeep:L.scrollHeight;const i=$('chIn');if(i)i.onkeydown=e=>{if(e.key==='Enter'){const v=i.value;i.value='';chatSend(v)}};
  /* كيبورد اللعبة بالعرض (لما الجوال بالطول) */
  if(window.VKB)VKB.bind('chIn',x=>{const v=x.value;if(!v.trim())return;x.value='';chatSend(v);const L2=$('chList');if(L2)L2.scrollTop=L2.scrollHeight},'إرسال')}
 W.querySelector('.abox').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled||b.classList.contains('ax'))return;const a=b.dataset.a;if(!a)return;if(a==='trdu')return tradeWin(b.dataset.k);const inn=W.querySelector('.ain'),sc=inn.scrollTop,A=S.ally,now=Date.now();let go=view;
  if(a==='nav'){if(b.dataset.v==='castle'){closeWin();return}allyWin(b.dataset.v);return}
  if(a==='new'&&!b._ok&&window.CloudSave&&CloudSave.claim){const v=($('alyNm').value||'').trim().slice(0,16),tg=($('alyTg').value||'').trim().slice(0,4);if(v.length>=2&&tg.length>=2){(async()=>{if(!await nameOk('anames',v))return;if(!await nameOk('atags',tg)){CloudSave.release('anames',v);return}b._ok=1;b.click()})();return}}
  if(a==='new'&&raUid()){const v=($('alyNm').value||'').trim().slice(0,16),tg=($('alyTg').value||'').trim().slice(0,4);if(v.length<2)return G.toast('اكتب اسم للتحالف');if(tg.length<2)return G.toast('اكتب رمز من ٢–٤ حروف');b.disabled=true;
   raSrv('create',{nm:v,tg}).then(j=>{S.ally={nm:v,tg,aid:j.aid,mem:[],sup:{},cd:{}};mlAdd('aly','تم إنشاء تحالف ['+tg+'] '+v+' 🛡️','مبروك! أنت قائد التحالف الحين. اللاعبين الحقيقيين يقدرون يلقون تحالفك وينضمون.',null,1,'التحالف');save();raSub(j.aid);G.toast('أنشأت تحالف '+v+' 🛡️');allyWin('hub')}).catch(e=>{b.disabled=false;b._ok=0;G.toast(raErr(e))});return}
  const raDo=(op,body,ok,after)=>{b.disabled=true;raSrv(op,body).then(j=>{if(ok)G.toast(typeof ok==='function'?ok(j):ok);if(after)after(j)}).catch(e=>{G.toast(raErr(e))}).finally(()=>{b.disabled=false;raRe()})};
  if(a==='rlist'){RA.list=null;allyWin(view);return}
  if(a==='atab'){RA.tab=b.dataset.v;allyWin(view);return}
  if(a==='ainv'){raDo('accinv',{aid:b.dataset.k},'انضميت للتحالف 🤝',j=>{if(j.aid){S.ally=null;raSub(j.aid);closeWin()}});return}
  if(a==='dinv'){const db=raDB();db&&db.collection('inv').doc(raUid()).collection('a').doc(b.dataset.k).delete().catch(()=>{});return}
  if(a==='raconv'){b.disabled=true;raConv();return}
  if(a==='amode'){raDo('set',{mode:b.dataset.v},'تغيّرت طريقة الانضمام ✅');return}
  if(a==='rgo'){ralGoMap(b.dataset.k);return}
  if(a==='acol'){if(!aLead()||!A)return;const v=+b.dataset.v,old=A.col;A.col=v;save();const ok='تغيّر لون أرض التحالف إلى '+(ACOL[v<0?aColAuto():v][0])+' ✅';if(A.aid)raSrv('set',{col:v}).then(()=>G.toast(ok)).catch(e=>{A.col=old;save();G.toast(raErr(e));raRe()});else G.toast(ok);allyWin(view);const n2=W.querySelector('.ain');if(n2)n2.scrollTop=sc;return}
  if(a==='acond'){const lv=+(($('amLv')||{}).value||0),pw=+(($('amPw')||{}).value||0);raDo('set',{mode:'cond',mlv:lv,mpw:pw},'انحفظت الشروط ✅');return}
  if(a==='rhelp'){raDo('help',{},j=>{if(j.n)stA('hlp',j.n);return j.n?`ساعدت ${j.n} 🤝`:'ما فيه أحد تساعده الحين'});return}
  if(a==='join'){raDo('join',{aid:b.dataset.k},j=>j.req?'أرسلت طلب انضمام ✉️ — انتظر موافقة القائد':'انضميت للتحالف 🤝',j=>{if(j.aid){S.ally=null;raSub(j.aid);closeWin()}else{RA.list=null;allyWin(view)}});return}
  if(a==='unreq'){raDo('unreq',{aid:b.dataset.k},'لغيت الطلب',()=>{RA.list=null;allyWin(view)});return}
  if(a==='acc'||a==='rej'){raDo(a==='acc'?'accept':'reject',{u:b.dataset.u},a==='acc'?'قبلت العضو 🤝':'رفضت الطلب');return}
  if(a==='ltab'){LTAB=b.dataset.v;allyWin('land');return}
  if(a==='tmove'){const x=+b.dataset.x,y=+b.dataset.y;closeWin();goMap();setTimeout(()=>{if(window.WMap&&WMap.tele)WMap.tele('near',x,y).then(ok=>{if(ok&&WMap.fly)WMap.fly(x,y)})},900);return}
  if(a==='tgo'){const x=+b.dataset.x,y=+b.dataset.y;closeWin();goMap();if(x&&window.WMap&&WMap.fly)setTimeout(()=>WMap.fly(x,y),800);return}
  if(a==='rk'){raDo('rank',{u:b.dataset.u,r:+b.dataset.r},+b.dataset.r===5?'سلّمت القيادة 👑':'تغيّرت الرتبة ✅',()=>allyWin('mem'));return}
  if(a==='opn'){raDo('set',{open:b.dataset.v==='1'},b.dataset.v==='1'?'صار التحالف مفتوح 🔓':'صار الانضمام بطلب 🔐');return}
  if(a==='kick'&&A&&A.aid){raDo('kick',{u:b.dataset.u},'انطرد من التحالف',()=>allyWin('mem'));return}
  if(a==='leave'&&A&&A.aid){if(!confirmLeave){confirmLeave=1;G.toast('اضغط غادر مرة ثانية للتأكيد');setTimeout(()=>confirmLeave=0,4000);return}confirmLeave=0;raDo('leave',{},'',j=>{raGone(j.gone?'غادرت وانحذف التحالف':'غادرت التحالف');RA.list=null});return}
  if(a==='new'){const v=($('alyNm').value||'').trim(),tg=($('alyTg').value||'').trim().slice(0,4);if(v.length<2)return G.toast('اكتب اسم للتحالف');if(tg.length<2)return G.toast('اكتب رمز من ٢–٤ حروف');S.ally={nm:v.slice(0,16),tg,mem:[],sup:{},cd:{}};mlAdd('aly','تم إنشاء تحالف ['+tg+'] '+v.slice(0,16)+' 🛡️','مبروك! أنت قائد التحالف الحين. ادعُ الأعضاء، وساعدوا بعض في البناء، وسوّوا حشود على حصون البرابرة.',null,1,'التحالف');G.toast('أنشأت تحالف '+v.slice(0,16)+' 🛡️');go='hub'}
  else if(a==='add'){const c=alyCands()[+b.dataset.i];if(!c||A.mem.length>=alyMax()-1)return;A.mem.push(c);A.cs=A.cs.filter(x=>x.id!==c.id);G.toast(c.nm+' انضم للتحالف 🤝');mlAdd('aly','سلام يا قائد 👋','شكراً على الدعوة! جاهز أساعد في البناء والحشود.',null,1,c.nm);chatSys(c.nm+' انضم للتحالف 🤝')}
  else if(a==='help1'||a==='helpall'){alyAsk(a==='helpall'?'*':b.dataset.k);return}
  else if(a==='edef'){const w=(A.er||[]).find(x=>x.id==b.dataset.k);if(!w||w.T||w.until<=now)return;const p=+b.dataset.p/100,T={};for(const u in S.troops){const n=Math.floor((S.troops[u]||0)*p);if(n>0)T[u]=n}
   if(!Object.keys(T).length)return G.toast('ما عندك جنود بالمدينة');sendOut(T);w.T=T;w.dpw=tPow(T);G.toast(`🛡️ أرسلت تعزيز لـ ${w.tgt}`);chatSys(`🛡️ ${S.name} أرسل تعزيز لـ ${w.tgt}`);go='war'}
  else if(a==='wjoin'){const w=(A.wr||[]).find(x=>x.id==b.dataset.k);if(!w||w.T||w.until<=now)return;const p=+b.dataset.p/100,T={};for(const u in S.troops){const n=Math.floor((S.troops[u]||0)*p);if(n>0)T[u]=n}
   if(!Object.keys(T).length)return G.toast('ما عندك جنود بالمدينة');sendOut(T);w.T=T;w.mp=tPow(T);G.toast(`انضميت لحشد ${w.ldr} 🚩`);go='war'}
  else if(a==='chpf'){chatProfile(b.dataset.n);return}
  else if(a==='chtr'){trsGo(b);return}
  else if(a==='wcpf'){wcProfile(b.dataset.i);return}
  else if(a==='chlang'){langWin();return}
  else if(a==='chtab'){if(b.dataset.v==='a'&&!A){allyWin('hub');return}chTab=b.dataset.v;allyWin('chat');return}
  else if(a==='chq'){chatSend(b.dataset.v);return}
  else if(a==='chs'){const i=$('chIn'),v=i.value;i.value='';chatSend(v);return}
  else if(a==='ttab'){techTab=b.dataset.v;allyWin('tech');return}
  else if(a==='tdon'){const x=TK[b.dataset.k];if(!x||!tCanDon(x)||tDn()<1)return;const l=tLv(x.id),c=tCost(x,l+1);if(!devOn()&&(S.res[c.r]||0)<c.n)return G.toast('مواردك ما تكفي');if(!devOn())S.res[c.r]-=c.n;
   const r=Math.random(),cr=r<.03?3:r<.13?2:1,t=tAt();t.pts[x.id]=Math.min(tNeed(x,l+1),(t.pts[x.id]|0)+60*x.t*cr);A.cr=(A.cr|0)+100*cr;if(A.dn>=TDN_MAX)A.dnT=now;A.dn--;delete t.rs[x.id];
   G.toast(cr>1?`تبرّع مضاعف ×${cr}! +${100*cr} نقطة لك 🎉`:'تبرّعت، +١٠٠ نقطة لك');if(tFull(x))G.toast('النقاط كاملة — تقدر تبدأ البحث 📜')}
  else if(a==='tstart'){const x=TK[b.dataset.k],t=tAt();if(!aBoss())return G.toast(A_NOR);if(!x||t.run||!tFull(x))return;const d=120*x.t*(tLv(x.id)+1);t.run={id:x.id,end:now+d*1000,dur:d};G.toast('بدأ بحث '+x.nm)}
  else if(a==='trec'){if(!aBoss())return G.toast(A_NOR);const t=tAt(),k=b.dataset.k;t.rec=t.rec===k?null:k;G.toast(t.rec?'صار موصى به 👍':'شلت التوصية')}
  else if(a==='tbuy'){const it=SHOP[+b.dataset.i];if(!it||(A.cr|0)<it[2])return;A.cr-=it[2];const [k,n]=it;
   if(k==='gems')S.gems+=n;else if(k==='gkey')S.items.gkey=(S.items.gkey||0)+n;else if(k==='shard'){const own=(S.heroes||[]).filter(h=>HEROES[h]),h=own[Math.floor(Math.random()*own.length)];if(h){S.hsh=S.hsh||{};S.hsh[h]=(S.hsh[h]||0)+n;G.toast(`${n} شارات لـ${HEROES[h].nm} ⭐`)}}else S.res[k]=(S.res[k]||0)+n;if(k!=='shard')G.toast('اشتريت '+it[3]+' ✅')}
  else if(a==='gtab'){giftTab=+b.dataset.v;allyWin('gift');return}
  else if(a==='g1'||a==='gall'){const ids=a==='g1'?[+b.dataset.i]:(A.gifts||[]).filter(g=>g.r===giftTab).map(g=>g.id),r=giftClaim(ids);if(!r)return;allyWin('gift');
   giftPop(r.n>1?`استلمت ${r.n} هدايا 🎁`:'استلمت الهدية 🎁',giftSum(r.sum)+(r.big?`<p>امتلى مفتاح التحالف! صندوق التحالف الكبير جاهز تفتحه</p>`:''));return}
  else if(a==='gbig'){if(!(A.big>0))return;A.big--;const sum={};giftApply(giftRoll(2),sum);hud();save();allyWin('gift');giftPop('صندوق التحالف الكبير 🏆',giftImg(2,'gbigimg')+giftSum(sum));return}
  else if(a==='kick'){const m=A.mem.splice(+b.dataset.i,1)[0];if(m)G.toast(m.nm+' طلع من التحالف')}
  else if(a==='res'){if(A.sup.res||(A.cd.res||0)>now||!A.mem.length)return;const L=A.mem.reduce((s,m)=>s+m.lv,0),g={food:L*6000,wood:L*6000,stone:L*3000,gold:L*1500};A.sup.res={at:now+60e3,g};A.cd.res=now+ALY_RES_CD;G.toast('الأعضاء أرسلوا لك موارد، توصل خلال دقيقة')}
  else if(a==='atk'||a==='def'){if(alySup(a)||(A.cd[a]||0)>now||!A.mem.length)return;const pw=Math.round(A.mem.reduce((s,m)=>s+m.pw,0)*.2);A.sup[a]={pw,until:now+ALY_SUP_H*3600e3};A.cd[a]=now+ALY_SUP_H*3600e3+ALY_TR_CD;G.toast((a==='atk'?'دعم هجوم':'دعم دفاع')+` وصل: +${fmt(pw)} قوة`)}
  else if(a==='back'){const k=b.dataset.k;if(A.sup[k]){delete A.sup[k];G.toast('رجّعت الدعم لأصحابه')}}
  else if(a==='leave'){if(!confirmLeave){confirmLeave=1;G.toast('اضغط غادر مرة ثانية للتأكيد');setTimeout(()=>confirmLeave=0,4000);return}confirmLeave=0;try{if(window.CloudSave&&CloudSave.release){CloudSave.release('anames',S.ally.nm);CloudSave.release('atags',S.ally.tg)}}catch(e){}S.ally=null;G.toast('غادرت التحالف');go='new'}
  hud();save();allyWin(go);const q=W.querySelector('.ain');if(q&&go===view)q.scrollTop=sc}}
let confirmLeave=0;

/* ===== مظاهر القلعة (نفس نظام رايز، بتصاميم أصلية) ===== */
const DEFS=['def_inf','def_arc','def_cav','def_sie'];
/* ٢٤ ديسمبر (طلبه): ٢٠ قلعة كرتونية من تصميمه بدل القديمة. القلعة الأساسية وحدة للكل، والعشرين مظاهر: للبيع بالجواهر أو تنزل بحدث (خزنة القلاع بلوحة المطوّر). المفاتيح القديمة باقية عشان اللي شرى ما يضيع حقه */
const SKINS=[
 {id:'qmalik',m0:'sale',nm:'قلعة القط الملك',ty:'فرسان',ef:[['atk_cav',.03]],tx:'هجوم الفرسان +٣٪',p30:3000,pp:30000},
 {id:'qshitwi',m0:'sale',nm:'قلعة قطة الشتاء',ty:'رماة',ef:[['hp_arc',.03]],tx:'صحة الرماة +٣٪',p30:3000,pp:30000},
 {id:'qdub',m0:'sale',nm:'قلعة الدب القطبي',ty:'مشاة',ef:[['def_inf',.03]],tx:'دفاع المشاة +٣٪',p30:3000,pp:30000},
 {id:'malfoof',nm:'القصر الملفوف',ty:'شامل',ef:[['all',.02]],tx:'هجوم كل القوات +٢٪',p30:4000,pp:40000},
 {id:'wave',m0:'sale',nm:'مملكة الأخطبوط',ty:'رماة',ef:[['atk_arc',.03]],tx:'هجوم الرماة +٣٪',p30:3000,pp:30000},
 {id:'dome',m0:'sale',nm:'قلعة الغيوم',ty:'مشاة',ef:[['def_inf',.03]],tx:'دفاع المشاة +٣٪',p30:3000,pp:30000},
 {id:'flame',m0:'sale',nm:'قلعة رجل الثلج',ty:'رماة',ef:[['hp_arc',.03]],tx:'صحة الرماة +٣٪',p30:3000,pp:30000},
 {id:'oasis',nm:'قلعة الأناناس',ty:'فرسان',ef:[['def_cav',.03]],tx:'دفاع الفرسان +٣٪',p30:3000,pp:30000},
 {id:'storm',nm:'قلعة العملاق الصخري',ty:'شامل',ef:DEFS.map(k=>[k,.02]),tx:'دفاع كل القوات +٢٪',p30:4000,pp:40000},
 {id:'lion',m0:'sale',nm:'قلعة القراصنة',ty:'شامل',ef:[['march',.05]],tx:'سرعة المسير +٥٪',p30:4000,pp:40000},
 {id:'phoenix',nm:'قلعة التنين النايم',ty:'مشاة',ef:[['atk_inf',.03]],tx:'هجوم المشاة +٣٪',p30:3000,pp:30000},
 {id:'sahir',nm:'قلعة الساحر',ty:'رماة',ef:[['def_arc',.03]],tx:'دفاع الرماة +٣٪',p30:3000,pp:30000},
 {id:'montad',nm:'قلعة المنطاد',ty:'شامل',ef:[['march',.05]],tx:'سرعة المسير +٥٪',p30:4000,pp:40000},
 {id:'serk',nm:'مدينة الملاهي',ty:'فرسان',ef:[['atk_cav',.03]],tx:'هجوم الفرسان +٣٪',p30:3000,pp:30000},
 {id:'donat',nm:'قلعة الدونات',ty:'مشاة',ef:[['hp_inf',.03]],tx:'صحة المشاة +٣٪',p30:3000,pp:30000},
 {id:'qaraa',nm:'قلعة القرعة',ty:'فرسان',ef:[['hp_cav',.03]],tx:'صحة الفرسان +٣٪',p30:3000,pp:30000},
 {id:'shajara',m0:'sale',nm:'قلعة الشجرة',ty:'رماة',ef:[['def_arc',.03]],tx:'دفاع الرماة +٣٪',p30:3000,pp:30000},
 {id:'halazon',nm:'قلعة الحلزون',ty:'مشاة',ef:[['def_inf',.03]],tx:'دفاع المشاة +٣٪',p30:3000,pp:30000},
 {id:'asal',nm:'قلعة العسل',ty:'فرسان',ef:[['def_cav',.03]],tx:'دفاع الفرسان +٣٪',p30:3000,pp:30000},
 {id:'fitr',m0:'sale',nm:'قلعة الفطر',ty:'مشاة',ef:[['hp_inf',.03]],tx:'صحة المشاة +٣٪',p30:3000,pp:30000},
 {id:'fazaa',nm:'قلعة الفزّاعة',ty:'رماة',ef:[['atk_arc',.03]],tx:'هجوم الرماة +٣٪',p30:3000,pp:30000},
 {id:'conq',nm:'قلعة الساحر العجوز',ty:'شامل',ef:DEFS.map(k=>[k,.03]).concat([['hxp',.05]]),tx:'دفاع كل القوات +٣٪ · خبرة القادة +٥٪',ach:'th25'},
 {id:'falcon',nm:'قلعة القمر',ty:'شامل',ef:[['all',.02]],tx:'هجوم كل القوات +٢٪',ach:'vip10'}];
const SKF={'qmalik':'qmalik','qshitwi':'qshitwi','qdub':'qdub','malfoof': 'malfoof', 'wave': 'okhtoboot', 'dome': 'ghaima', 'flame': 'thalj', 'oasis': 'ananas', 'storm': 'sakhr', 'lion': 'qarasna', 'phoenix': 'tenneen', 'sahir': 'sahir', 'montad': 'montad', 'serk': 'serk', 'donat': 'donat', 'qaraa': 'qaraa', 'shajara': 'shajara', 'halazon': 'halazon', 'asal': 'asal', 'fitr': 'fitr', 'fazaa': 'fazaa', 'conq': 'ajooz', 'falcon': 'qamar'};
const SKBASE=l=>`qs_asas${l>=20?3:l>=10?2:1}g.webp?v=1`,SKAR={};const skImg=id=>`qs_${SKF[id]||'malfoof'}.webp?v=1`;
/* وين كل قلعة: sale للبيع، ev نازلة بحدث، '' بالخزنة (ما يشوفها اللاعب) */
const skCfg=id=>((GCFG&&GCFG.cas)||{})[id]||{};
const skMode=k=>{const q=skCfg(k.id).m;return q!=null?q:(k.m0||'')};
const skP=(k,w)=>+(skCfg(k.id)[w])||k[w]||(w==='pp'?30000:3000);
const casEv=()=>((GCFG&&GCFG.casev)||[]).filter(e=>e&&!e.off&&e.until>Date.now()&&SKINS.find(k=>k.id===e.sk));
const skShow=k=>!!(skOwn(k)||k.ach||skMode(k)==='sale'||casEv().find(e=>e.sk===k.id));
function skGive(id,d){const K=skinS(),cur=K.own[id];if(!SKINS.find(k=>k.id===id))return;K.own[id]=!d||cur==='p'?'p':Math.max(Date.now(),typeof cur==='number'?cur:0)+d*864e5;skLoad()}
/* نعرف إذا التصميم موجود ونحسب نسبته */
function skLoad(){for(const k of SKINS){if(SKAR[k.id]!==undefined||(S&&!isDev()&&!skShow(k)))continue;SKAR[k.id]=0;const im=new Image();im.onload=()=>{SKAR[k.id]=im.naturalHeight/im.naturalWidth;};im.onerror=()=>{SKAR[k.id]=-1};im.src=skImg(k.id)}}
function skinS(){S.skin=S.skin||{own:{},use:''};return S.skin}
const achOK=a=>a==='th25'?(S.blds.find(b=>b.t==='th')||{lv:0}).lv>=25:a==='vip10'?vipLv()>=10:false;
const achTx=a=>a==='th25'?'قاعة المدينة مستوى ٢٥':a==='vip10'?'VIP 10':'';
function skOwn(k){const O=skinS().own,v=O[k.id];if(k.ach&&achOK(k.ach))return 'p';if(v==='p')return 'p';if(v&&v>Date.now())return v;return 0}
function skinOn(){if(!S||!S.skin||!S.skin.use)return null;const k=SKINS.find(x=>x.id===S.skin.use);if(!k||!skOwn(k)){S.skin.use='';return null}const ar=SKAR[k.id];return ar>0?{src:skImg(k.id),ar}:null}
function skinB(ef){if(!S||!S.skin||!S.skin.use)return 0;const k=SKINS.find(x=>x.id===S.skin.use);if(!k||!skOwn(k))return 0;let v=0;for(const [e,n] of k.ef)if(e===ef)v+=n;return v}
let skSel=null;
function skinWin(sel){skLoad();if(sel!==undefined)skSel=sel==='-'?'':sel;const K=skinS(),thL=(S.blds.find(b=>b.t==='th')||{lv:1}).lv,dst=thL>=20?3:thL>=10?2:1,defSrc=SKBASE(thL);
 const L=[{id:'',nm:'القلعة الأساسية',ty:'أساسي',ef:[],tx:'بدون خصائص'}].concat(SKINS.filter(skShow));if(skSel==null||!L.find(x=>x.id===skSel))skSel=K.use||'';
 const k=L.find(x=>x.id===skSel),own=k.id?skOwn(k):'p',use=(K.use||'')===k.id,has=k.id?SKAR[k.id]!==-1:true,src=k.id?(has?skImg(k.id):defSrc):defSrc;
 const W=$('cwin'),lsc=W.querySelector('.sklist')?W.querySelector('.sklist').scrollTop:0;
 const tag=x=>{const o=x.id?skOwn(x):'p',u=(K.use||'')===x.id;return u?'<i class="sku">قيد الاستخدام</i>':o==='p'?'<i class="sko">دائم</i>':o?`<i class="sko">${Math.ceil((o-Date.now())/864e5)} يوم</i>`:x.ach?'<i class="skl"><img class="tic lk" src="ic_lock.webp" alt=""> إنجاز</i>':casEv().find(e=>e.sk===x.id)?'<i class="skl">🏆 حدث</i>':''};
 let opt='';
 if(own){opt=use?(k.id?'<div class="skuse"><button class="abt big off" disabled>قيد الاستخدام ✓</button><button class="abt big skx" data-ska="off">✕ إلغاء</button></div>':'<button class="abt big off" disabled>قيد الاستخدام ✓</button>'):`<button class="abt big" data-ska="use">استخدم المظهر</button>`;if(own!=='p'&&skMode(k)==='sale')opt+=`<button class="abt big gem" data-ska="shop">🛒 اجعله دائم من المتجر</button>`}
 else if(k.ach)opt=`<p class="skach"><img class="tic lk" src="ic_lock.webp" alt=""> يفتح لما توصل <b>${achTx(k.ach)}</b></p>`;
 else if(skMode(k)!=='sale'&&casEv().find(e=>e.sk===k.id))opt='<button class="abt big gr" data-ska="ev">🏆 اكسبها من الحدث</button>';
 else opt=`<button class="abt big gem" data-ska="shop">🛒 اشترِ من المتجر</button>`;
 W.innerHTML=`<div class="abox skbox" role="dialog" aria-label="مظاهر القلعة"><div class="ahead"><span class="gsp"></span><b>مظاهر القلعة</b><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="skstage"><div class="sklist">${L.map(x=>{const hx=x.id?SKAR[x.id]!==-1:true;return `<button class="skc ${x.id===skSel?'on':''} ${(x.id?skOwn(x):1)?'':'lk'}" data-skc="${x.id}"><div class="skci"><img src="${x.id&&hx?skImg(x.id):defSrc}" alt="" ${x.id&&!hx?'class="ph"':''}></div><b>${x.nm}</b>${tag(x)}</button>`}).join('')}</div>
  <div class="skview"><img class="${k.id&&!has?'ph':''}" src="${src}" alt="${k.nm}">${k.id&&!has?'<span class="skwait">التصميم قريبًا</span>':''}</div>
  <div class="skinfo"><h3>⭐ ${k.nm}</h3><div class="hbad">${k.id?`<span>${k.ty}</span><span class="lg">أسطوري</span>`:'<span>أساسي</span>'}</div><h5>خصائص خاصة</h5><p>${k.tx}</p></div></div>
 <div class="skopt">${opt}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;const sl=W.querySelector('.sklist');if(sl)sl.scrollTop=lsc;if(k.id&&has)skPrevFx(k.id);else cancelAnimationFrame(skAnim);
 W.querySelectorAll('[data-skc]').forEach(b=>b.onclick=()=>skinWin(b.dataset.skc||'-')&&0);
 W.querySelectorAll('[data-ska]').forEach(b=>b.onclick=()=>{const a=b.dataset.ska;
  if(a==='ev')return evWin('cs_'+casEv().find(e=>e.sk===k.id).id);
  if(a==='shop'){shopWin.sk=k.id;return shopWin('cas')}
  if(a==='off'){K.use='';skSel='';save();hud();G.toast('رجعت قلعتك لشكلها الأساسي 🏰');return skinWin()}
  if(a==='use'){K.use=k.id;save();hud();G.toast(k.id?`صار شكل قلعتك بالخريطة: ${k.nm} 🏰`:'رجعت للقلعة الأساسية');return skinWin()}
  const pr=a==='b30'?k.p30:k.pp;if(S.gems<pr)return G.toast('ما عندك جواهر كافية');S.gems-=pr;
  const cur=K.own[k.id];K.own[k.id]=a==='perm'?'p':Math.max(Date.now(),typeof cur==='number'?cur:0)+30*864e5;save();hud();G.toast(`اشتريت ${k.nm}${a==='perm'?' (دائم)':' (٣٠ يوم)'} 🎉`);skinWin()})}

/* ===== حركة مظاهر القلعة (ماء، نار، برق، فراشات…) — ترسم فوق الصورة الثابتة ===== */
const SKFX={
 flame:[['aura',.5,.45,.5,.45,'150,220,255'],['shim',.5,.35,.3],['shim',.5,.7,.35],['snow',.5,.5]],
 oasis:[['fly',.5,.5,.42,.28,6,'butter'],['shim',.24,.73,.08],['shim',.48,.85,.08],['shim',.82,.64,.08]],
 lion:[['glint',.47,.5,.06],['glint',.33,.72,.05],['glint',.66,.72,.05],['fly',.5,.3,.45,.18,3,'bird']],
 falcon:[['glint',.47,.1,.07],['fly',.5,.25,.42,.16,3,'bird'],['shim',.5,.6,.3]]};
const SKLY={"conq": [["skx_conq0.webp", "ring", 0.2301, 0.0011, 0.5224, 0.3356]], "phoenix": [["skx_phoenix0.webp", "swirl", 0.3053, 0.1244, 0.3796, 0.2122]], "storm": [["skx_storm0.webp", "cloud", 0.3842, 0.0, 0.2116, 0.1078], ["skx_storm1.webp", "bolt", 0.2962, 0.0733, 0.3886, 0.3344]], "dome": [["skx_dome0.webp", "aura", 0.0, 0.0313, 0.9178, 0.7775]], "wave": [["skx_wave0.webp", "scroll", 0.0012, 0.4433, 0.9527, 0.4944]]},SKIM={};
const skIm=f=>SKIM[f]||(SKIM[f]=Object.assign(new Image(),{src:f}));let skOff=null;
function skLayers(c,id,x0,y0,w,h,t){const L=SKLY[id];if(!L)return;
 for(let q=0;q<L.length;q++){const [f,ty,fx,fy,fw,fh]=L[q],im=skIm(f);if(!im.complete||!im.naturalWidth)continue;const X0=x0+fx*w,Y0=y0+fy*h,W=fw*w,H=fh*h,iw=im.naturalWidth,ih=im.naturalHeight,u=w/300;c.save();
  if(ty==='scroll'){if(!skOff)skOff=document.createElement('canvas');const o=skOff,cw=Math.max(1,Math.ceil(W)),ch=Math.max(1,Math.ceil(H));if(o.width!==cw||o.height!==ch){o.width=cw;o.height=ch}const g=o.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,cw,ch);
   const sh=(t*28*u)%ch;g.globalAlpha=1;g.drawImage(im,0,sh,cw,ch);g.drawImage(im,0,sh-ch,cw,ch);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0,cw,ch);
   c.globalAlpha=.85;c.drawImage(o,X0,Y0,W,H);c.globalCompositeOperation='lighter';c.globalAlpha=.25+.15*Math.sin(t*3);c.drawImage(o,X0,Y0,W,H)}
  else if(ty==='bolt'){const cyc=t%2.4,on=cyc<.16||(cyc>.26&&cyc<.4)||(cyc>1.3&&cyc<1.38),dim=.25+.15*Math.sin(t*20);c.globalAlpha=on?1:dim;if(on){c.shadowColor='#7df';c.shadowBlur=16*u}c.drawImage(im,X0,Y0,W,H);if(on){c.globalCompositeOperation='lighter';c.globalAlpha=.6;c.drawImage(im,X0,Y0,W,H)}}
  else if(ty==='flick'){const ph=q*1.7,k=1+.06*Math.sin(t*7+ph)+.04*Math.sin(t*13.3+ph*2),sk=.05*Math.sin(t*5.1+ph),bx=X0+W/2,by=Y0+H;c.translate(bx,by);c.transform(1,0,sk,k,0,0);c.scale(1+.03*Math.sin(t*9+ph),1);c.translate(-bx,-by);c.drawImage(im,X0,Y0,W,H);c.globalCompositeOperation='lighter';c.globalAlpha=.25+.25*Math.max(0,Math.sin(t*8+ph)*Math.sin(t*3.1+ph));c.drawImage(im,X0,Y0,W,H)}
  else if(ty==='ring'||ty==='swirl'){if(!skOff)skOff=document.createElement('canvas');const o=skOff,cw=Math.max(1,Math.ceil(W)),ch=Math.max(1,Math.ceil(H));if(o.width!==cw||o.height!==ch){o.width=cw;o.height=ch}const g=o.getContext('2d');g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,cw,ch);g.drawImage(im,0,0,cw,ch);g.globalCompositeOperation='source-in';
   const sp=ty==='ring'?1.6:2.2,a=t*sp;let gr;if(g.createConicGradient){gr=g.createConicGradient(a,cw/2,ch*(ty==='ring'?.5:.55));gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.12,'rgba(255,240,170,0)');gr.addColorStop(.5,'rgba(255,240,170,0)');gr.addColorStop(.62,'rgba(255,255,220,.9)');gr.addColorStop(.74,'rgba(255,240,170,0)');gr.addColorStop(1,'rgba(255,255,220,1)')}else{const x=((t*.5)%1)*cw*1.6-cw*.3;gr=g.createLinearGradient(x-cw*.2,0,x+cw*.2,0);gr.addColorStop(0,'rgba(255,240,170,0)');gr.addColorStop(.5,'rgba(255,255,220,1)');gr.addColorStop(1,'rgba(255,240,170,0)')}g.fillStyle=gr;g.fillRect(0,0,cw,ch);
   const pul=1+.015*Math.sin(t*3);c.translate(X0+W/2,Y0+H/2);c.scale(pul,pul);c.translate(-(X0+W/2),-(Y0+H/2));c.globalAlpha=.9+.1*Math.sin(t*6);c.drawImage(im,X0,Y0,W,H);c.globalCompositeOperation='lighter';c.globalAlpha=.85;c.drawImage(o,X0,Y0,W,H);c.globalAlpha=.12+.1*Math.sin(t*9+q);c.drawImage(im,X0,Y0,W,H);
   for(let k=0;k<10;k++){const ph=(t*.9+rr(q*37+k))%1,x=X0+W*(.1+.8*rr(q*11+k)),y=Y0+H*(.2+.6*rr(q*7+k))-ph*30*u;c.globalAlpha=(1-ph)*.9;c.fillStyle='rgb(255,'+(210-ph*90|0)+',90)';c.beginPath();c.arc(x,y,(2-ph)*1.6*u,0,7);c.fill()}}
  else if(ty==='cloud'){const a=Math.sin(t*.8)*.04,sc=1+Math.sin(t*1.3)*.03;c.translate(X0+W/2,Y0+H/2);c.rotate(a);c.scale(sc,sc);c.drawImage(im,-W/2,-H/2,W,H);const cyc=t%2.4;if(cyc<.16||(cyc>.26&&cyc<.4)){c.globalCompositeOperation='lighter';c.globalAlpha=.7;c.drawImage(im,-W/2,-H/2,W,H)}}
  else{const N=Math.max(8,Math.min(90,Math.round(ih/4))),sh=ih/N,dh=H/N,fire=ty==='fire',amp=(ty==='aura'?5:ty==='ring'?3.5:fire?3:4)*u,sp=ty==='aura'?2.2:fire?7:3.5,fr=fire?.35:.22;
   if(fire){const k=1+.035*Math.sin(t*6.3+q)+.02*Math.sin(t*11);c.translate(0,Y0+H);c.scale(1,k);c.translate(0,-(Y0+H))}
   const al=ty==='aura'?.8+.2*Math.sin(t*2.4):1;
   for(let r=0;r<N;r++){const yr=r/N,a2=fire?(1-yr)*(1-yr)*1.6+.15:1,dx=Math.sin(r*fr+t*sp+q)*amp*a2+(fire?Math.sin(r*.9-t*13)*amp*.35*a2:0);c.globalAlpha=al;c.drawImage(im,0,r*sh,iw,sh+.6,X0+dx,Y0+r*dh,W,dh+.6)}
   c.globalCompositeOperation='lighter';c.globalAlpha=ty==='ring'?.35+.3*Math.sin(t*5):fire?.18+.15*Math.sin(t*8+q):ty==='aura'?.2+.2*Math.sin(t*2.4):.2+.12*Math.sin(t*3);c.drawImage(im,X0,Y0,W,H)}
  c.restore()}}
const rr=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function skinFx(c,id,x0,y0,w,h,t){skLayers(c,id,x0,y0,w,h,t);skinFlags(c,id,x0,y0,w,h,t);const L=SKFX[id];if(!L)return;c.save();
 for(let q=0;q<L.length;q++){const e=L[q],cx=x0+e[1]*w,cy=y0+e[2]*h,u=w/300;
  if(e[0]==='fall'){const len=e[3]*h;c.globalCompositeOperation='lighter';for(let k=0;k<11;k++){const ph=(t*.9+rr(q*9+k))%1,y=cy+ph*len,xx=cx+(rr(q*31+k)-.5)*12*u;c.strokeStyle=`rgba(235,252,255,${.9*(1-ph*.6)})`;c.lineWidth=2.4*u;c.beginPath();c.moveTo(xx,y);c.lineTo(xx,y+14*u);c.stroke()}
   for(let k=0;k<5;k++){const ph=(t*1.4+rr(q*7+k))%1,a=rr(q*13+k)*6.28;c.fillStyle=`rgba(230,250,255,${.6*(1-ph)})`;c.beginPath();c.arc(cx+Math.cos(a)*ph*14*u,cy+len-ph*12*u,2.2*u,0,7);c.fill()}}
  else if(e[0]==='snow'){/* ثلج من تصميمه يتساقط ويلف */c.globalCompositeOperation='source-over';const im=skIm('fx_snow.webp'),ok=im.complete&&im.naturalWidth,W2=w*1.15,H2=h*1.05,X2=x0-w*.075,Y2=y0-h*.05;if(ok)for(let k=0;k<46;k++){const sp=.06+rr(k*3)*.07,ph=(t*sp+rr(k*7))%1,x=X2+W2*rr(k*13)+Math.sin(t*(.6+rr(k)*.8)+k)*10*u,y=Y2+ph*H2,s=(5+rr(k*5)*7)*u,al=Math.min(1,ph*6,(1-ph)*6)*.95;c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(t*(rr(k)-.5)*2);c.drawImage(im,-s/2,-s/2,s,s*110/126);c.restore()}}
  else if(e[0]==='shim'){/* لمعات من تصميمه */c.globalCompositeOperation='lighter';const im=skIm('fx_glint.webp');if(im.complete&&im.naturalWidth){const R=e[3]*w;for(let k=0;k<8;k++){const ph=(t*.7+rr(q*17+k))%1,al=Math.sin(ph*3.14);const a=rr(q*5+k)*6.28,r=R*Math.sqrt(rr(q*3+k));const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.5,sz=22*u*al;c.globalAlpha=al;c.drawImage(im,x-sz/2,y-sz/2,sz,sz)}}}
  else if(e[0]==='aura'){const p=.55+.45*Math.sin(t*2.2+q),g=c.createRadialGradient(cx,cy,0,cx,cy,Math.max(e[3]*w,e[4]*h));g.addColorStop(0,`rgba(${e[5]},${.22*p})`);g.addColorStop(1,`rgba(${e[5]},0)`);c.globalCompositeOperation='lighter';c.fillStyle=g;c.save();c.translate(cx,cy);c.scale(1,e[4]*h/Math.max(e[3]*w,e[4]*h));c.translate(-cx,-cy);c.beginPath();c.arc(cx,cy,Math.max(e[3]*w,e[4]*h),0,7);c.fill();c.restore()}
  else if(e[0]==='rise'){c.globalCompositeOperation='lighter';const R=e[3]*w;for(let k=0;k<14;k++){const ph=(t*.35+rr(q*11+k))%1,x=cx+(rr(q*7+k)-.5)*2*R,y=cy+h*.3-ph*h*.7;c.fillStyle=`rgba(${e[4]},${Math.sin(ph*3.14)*.8})`;c.beginPath();c.arc(x+Math.sin(t*2+k)*4*u,y,2.4*u,0,7);c.fill()}}
  else if(e[0]==='fire'||e[0]==='blue'){const S=e[3]*u,bl=e[0]==='blue',col=bl?'110,200,255':'255,170,60';c.globalCompositeOperation='lighter';
   const p=.7+.3*Math.sin(t*9+q*3)*Math.sin(t*5.3+q),g=c.createRadialGradient(cx,cy,0,cx,cy,22*S);g.addColorStop(0,`rgba(${col},${.35*p})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.arc(cx,cy,22*S,0,7);c.fill();
   for(let k=0;k<11;k++){const ph=(t*.8+rr(q*19+k))%1,x=cx+(rr(q*23+k)-.5)*16*S+Math.sin(t*3+k)*3*S,y=cy-ph*40*S;c.fillStyle=bl?`rgba(170,230,255,${(1-ph)*.9})`:`rgba(255,${200-ph*120|0},80,${(1-ph)*.9})`;c.beginPath();c.arc(x,y,(2.2-ph)*S*1.6,0,7);c.fill()}}
  else if(e[0]==='bolt'){const cyc=t%2.6,on=cyc<.18||(cyc>.3&&cyc<.42);if(on){c.globalCompositeOperation='lighter';const sd=Math.floor(t/2.6);for(let b=0;b<2;b++){c.strokeStyle='rgba(190,235,255,.95)';c.lineWidth=2.2*u;c.shadowColor='#6cf';c.shadowBlur=12*u;c.beginPath();let x=cx,y=cy+8*u;c.moveTo(x,y);const dir=b?1:-1;for(let k=0;k<6;k++){x+=dir*(4+rr(sd*7+k+b*13)*8)*u;y+=(10+rr(sd*3+k+b)*8)*u;c.lineTo(x,y)}c.stroke()}c.shadowBlur=0;const g=c.createRadialGradient(cx,cy,0,cx,cy,70*u);g.addColorStop(0,'rgba(150,220,255,.45)');g.addColorStop(1,'rgba(150,220,255,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,70*u,0,7);c.fill()}}
  else if(e[0]==='glint'){const ph=(t*.5+q*.37)%1,im=skIm('fx_glint.webp');if(ph<.35&&im.complete&&im.naturalWidth){const al=Math.sin(ph/.35*3.14),sz=e[3]*w*2.6*al;c.globalCompositeOperation='lighter';c.globalAlpha=al;c.drawImage(im,cx-sz/2,cy-sz/2,sz,sz)}}
  else if(e[0]==='swirl'){c.globalCompositeOperation='lighter';const rx=e[3]*w,ry=e[4]*h;for(let k=0;k<16;k++){const a=t*1.6+k/16*6.283,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,al=.35+.5*(Math.sin(a)>0?1:.4);c.fillStyle=`rgba(${e[5]},${al})`;c.beginPath();c.arc(x,y,(2.2+rr(k)*2)*u,0,7);c.fill()}}
  else if(e[0]==='fly'){/* فراشات وطيور من تصميمه */const n=e[5],bird=e[6]==='bird',im=skIm(bird?'fx_bird.webp':'fx_bfly.webp');c.globalCompositeOperation='source-over';if(im.complete&&im.naturalWidth)for(let k=0;k<n;k++){const sp=.35+rr(q*41+k)*.3,dir=k%2?1:-1,a=t*sp*dir+rr(k)*6.28,ax=e[3]*w*(.6+rr(k*3)*.4),x=cx+Math.cos(a)*ax,y=cy+Math.sin(a*1.3)*e[4]*h*(.6+rr(k*5)*.4),vx=-Math.sin(a)*dir,fr=Math.floor(t*(bird?10:14)+k*3)%8,s=(bird?26:20)*u;
    c.save();c.translate(x,y);if(vx<0)c.scale(-1,1);c.drawImage(im,fr*131,0,131,110,-s/2,-s*110/131/2,s,s*110/131);c.restore()}}}
 c.restore()}
/* حركات المظاهر القديمة ما تركب على القلاع الجديدة */
for(const k in SKFX)delete SKFX[k];for(const k in SKLY)delete SKLY[k];
let skAnim=0;
function skPrevFx(id){cancelAnimationFrame(skAnim);const v=$('cwin').querySelector('.skview'),im=v&&v.querySelector('img');if(!v||!im||!(SKFX[id]||SKLY[id]))return;let cv=v.querySelector('canvas');if(!cv){cv=document.createElement('canvas');cv.className='skfx';v.appendChild(cv)}
 const step=t=>{if(!cv.isConnected||!$('cwin').classList.contains('on'))return;const r=v.getBoundingClientRect(),ir=im.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(cv.width!==Math.round(r.width*d)){cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d)}
  const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,r.width,r.height);if(ir.width>10)skinFx(c,id,ir.left-r.left,ir.top-r.top,ir.width,ir.height,t/1000);skAnim=requestAnimationFrame(step)};skAnim=requestAnimationFrame(step)}

/* ===== VIP (نفس رايز: نقاط، المستوى ما ينزل) ===== */
const VIPIC='vip_badge.webp?v=3';
const VIPCH='vip_chest.webp';
const VIPT=[0,0,200,1000,3000,6000,12000,25000,50000,100000,200000,400000,800000,1500000,3000000,6000000];
const VIPMAX=15;
function vipS(){S.vip=S.vip||{pts:0,day:'',st:0,claim:'',ch:'',buy:{}};return S.vip}
function vipLv(){if(!S)return 1;const p=vipS().pts;let l=1;while(l<VIPMAX&&p>=VIPT[l+1])l++;return l}
const vipDayPts=st=>Math.min(300,100+(st-1)*20);
function vipDay(){const V=vipS(),d=today();if(V.day===d)return;const y=new Date(Date.now()-864e5).toISOString().slice(0,10);V.st=V.day===y?(V.st|0)+1:1;V.day=d}
function vipN(){if(!S)return 0;vipDay();const V=vipS(),d=today();return (V.claim!==d?1:0)+(V.ch!==d?1:0)}
const VIPB=[['prod_food','إنتاج الطعام',.025,1],['prod_wood','إنتاج الخشب',.025,1],['prod_stone','إنتاج الحجر',.025,2],['prod_gold','إنتاج الذهب',.02,3],['build','سرعة البناء',.01,2],['res','سرعة البحث',.01,3],['trs','سرعة التدريب',.01,5],['heal','سرعة العلاج',.01,6]];
function vipB(ef){if(!S||!S.vip)return 0;const l=vipLv(),b=VIPB.find(x=>x[0]===ef);return b&&l>=b[3]?b[2]*(l-b[3]+1):0}
const VSHOP=[['sp_g60',1,120,60,5],['rp_food2',1,110,55,5],['rp_wood2',1,110,55,5],['book',2,200,100,10],['sp_b480',3,600,300,2],['sp_t480',4,600,300,2],['rp_stone2',4,110,55,5],['rp_gold2',5,110,55,5],['gkey',6,1000,500,2],['sp_r480',7,600,300,2],['sp_g1440',10,1500,750,1]];
const VBUY=[[100,100],[1000,900],[10000,8000]];
function vipChestR(l){return {gems:20*l,gold:5000*l,items:[['sp_g15',l],['rp_food1',Math.ceil(l/2)],['rp_wood1',Math.ceil(l/2)]].concat(l>=5?[['gkey',1]]:[])}}
let vipTab='main';
function vipWin(tab){if(tab)vipTab=tab;vipDay();const V=vipS(),l=vipLv(),d=today(),W=$('cwin'),nx=l<VIPMAX?VIPT[l+1]:0,pc=l<VIPMAX?Math.min(100,100*(V.pts-VIPT[l])/(nx-VIPT[l])):100;
 const sc=W.querySelector('.ain')?W.querySelector('.ain').scrollTop:0;
 let body='';
 if(vipTab==='main'){const R=vipChestR(l);
  body=`<div class="vrow"><div class="vtl"><b>نقاط اليوم</b><span>دخلت ${fmt(V.st)} يوم ورا بعض · بكرة ${fmt(vipDayPts(V.st+1))} نقطة</span></div>${V.claim===d?'<button class="abt off" disabled>استلمتها ✓</button>':`<button class="abt" data-va="pts">استلم +${vipDayPts(V.st)}</button>`}</div>
  <div class="vrow vch"><img src="${VIPCH}" alt=""><div class="vtl"><b>صندوق VIP اليومي</b><span>${IC.gem}${fmt(R.gems)} · ${IC.gold}${fmt(R.gold)} · ${R.items.map(([i,n])=>itNm(i)+' ×'+n).join(' · ')}</span></div>${V.ch===d?'<button class="abt off" disabled>فتحته ✓</button>':'<button class="abt" data-va="chest">افتح</button>'}</div>
  <div class="vsec"><h5>مميزات VIP ${l}</h5>${VIPB.map(([ef,nm,st,from])=>{const on=l>=from,v=on?st*(l-from+1):0,nv=l<VIPMAX&&l+1>=from?st*(l+1-from+1):0;return `<div class="vb ${on?'':'lk'}"><span>${nm}</span><b>${on?'+'+(Math.round(v*1000)/10)+'٪':'يفتح VIP '+from}</b>${l<VIPMAX&&nv>v?`<small>VIP ${l+1}: +${Math.round(nv*1000)/10}٪</small>`:''}</div>`}).join('')}</div>
  <div class="vsec"><h5>زيادة نقاط VIP</h5><div class="vbuy">${VBUY.map(([p,g],i)=>`<button class="vbp" data-vb="${i}"><b>+${fmt(p)}</b><small>نقطة</small><span>${IC.gem}${fmt(g)}</span></button>`).join('')}</div></div>`}
 else{const B=V.buy.day===d?V.buy:(V.buy={day:d});
  body=`<p class="anote">أغراض بخصم تتجدد كل يوم. كل ما ارتفع مستواك يفتح لك أغراض أكثر.</p><div class="vshop">${VSHOP.map(([id,lv,op,np,lim],i)=>{const x=itInfo(id),got=B['i'+i]|0,lk=l<lv,out=got>=lim;return `<div class="vsi ${lk?'lk':''}">${itTile(id,x,null)}<b>${x.nm}</b><small>${lk?'<img class="tic lk" src="ic_lock.webp" alt=""> VIP '+lv:`باقي ${lim-got}/${lim}`}</small><span class="old">${fmt(op)}</span><button class="abt" data-vs="${i}" ${lk||out?'disabled':''}>${out?'نفد':IC.gem+fmt(np)}</button><i class="off">-${Math.round(100*(1-np/op))}٪</i></div>`}).join('')}</div>`}
 W.innerHTML=`<div class="abox vipbox" role="dialog" aria-label="VIP"><div class="ahead"><span class="gsp"></span><b>VIP</b><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="vhd"><div class="vlv">${VIPIC?`<img src="${VIPIC}" alt="">`:''}<b>VIP</b><em>${l}</em></div><div class="vpb"><h4 class="vtt">VIP <b>${l}</b></h4><div class="spbar"><i style="width:${pc}%"></i><span>${l<VIPMAX?fmt(V.pts)+' / '+fmt(nx):'أعلى مستوى'}</span></div><small>${l<VIPMAX?'باقي '+fmt(nx-V.pts)+' نقطة لـ VIP '+(l+1):'وصلت أعلى مستوى VIP 👑'}</small></div></div>
 <div class="btabs">${[['main','نقاط ومميزات'],['shop','متجر VIP']].map(([k,t])=>`<button class="${vipTab===k?'on':''}" data-vt="${k}">${t}</button>`).join('')}</div>
 <div class="ain">${body}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;const ai=W.querySelector('.ain');if(ai&&!tab)ai.scrollTop=sc;
 W.querySelectorAll('[data-vt]').forEach(b=>b.onclick=()=>vipWin(b.dataset.vt));
 const up=(n)=>{const l0=vipLv();V.pts+=n;const l1=vipLv();save();hud();allBadges();if(l1>l0)G.toast(`👑 وصلت VIP ${l1}!`);else G.toast(`+${fmt(n)} نقطة VIP`)};
 W.querySelectorAll('[data-va]').forEach(b=>b.onclick=()=>{const a=b.dataset.va;
  if(a==='pts'){if(V.claim===d)return G.toast('استلمت نقاط اليوم، ارجع بكرة');V.claim=d;up(vipDayPts(V.st));G.toast('+'+vipDayPts(V.st)+' نقطة VIP ✨');return vipWin()}
  if(a==='chest'){if(V.ch===d)return G.toast('فتحت صندوق اليوم، ارجع بكرة');V.ch=d;const R=vipChestR(l);S.gems+=R.gems;S.res.gold+=R.gold;for(const [i,n] of R.items)itAdd(i,n);save();hud();allBadges();G.toast('فتحت صندوق VIP 🎁');return vipWin()}});
 W.querySelectorAll('[data-vb]').forEach(b=>b.onclick=()=>{const [p,g]=VBUY[+b.dataset.vb];if(S.gems<g)return G.toast('ما عندك جواهر كافية');S.gems-=g;up(p);G.toast('+'+fmt(p)+' نقطة VIP ✨');vipWin()});
 W.querySelectorAll('[data-vs]').forEach(b=>b.onclick=()=>{const i=+b.dataset.vs,[id,lv,op,np,lim]=VSHOP[i],B=V.buy;if(l<lv)return G.toast('يحتاج VIP '+lv);if((B['i'+i]|0)>=lim)return G.toast('خلصت الكمية المتاحة');if(S.gems<np)return G.toast('ما عندك جواهر كافية');S.gems-=np;B['i'+i]=(B['i'+i]|0)+1;itAdd(id,1);save();hud();G.toast('اشتريت: '+itNm(id));vipWin()})}

/* ===== الحقيبة (العناصر) — نفس رايز ===== */
const ITB='it_bag.webp';
const SPKD=[['g','عام','⏳'],['b','البناء','🔨'],['t','التدريب','⚔️'],['r','البحث','📜'],['h','العلاج','⚕️']];
const SPM=[1,5,15,60,180,480,1440];
const RPA={food:[1000,10000,50000,150000],wood:[1000,10000,50000,150000],stone:[750,7500,37500,112500],gold:[500,3000,15000,50000]};
const RNM={food:'طعام',wood:'خشب',stone:'حجر',gold:'ذهب'};
const bttl=ms=>{ms=Math.max(0,ms);const hh=Math.floor(ms/3600e3),mm=Math.floor(ms%3600e3/60e3),ss=Math.floor(ms%60e3/1e3);return hh?`${hh}س ${mm}د`:`${mm}د ${ss}ث`};
const durT=m=>m===1440?'يوم':m>1440?(m/1440)+' أيام':m===60?'ساعة':m>=60?(m/60)+(m/60<=10?' ساعات':' ساعة'):m===1?'دقيقة':m+(m<=10?' دقائق':' دقيقة'),durS=m=>m>=1440?(m/1440)+'ي':m>=60?(m/60)+'س':m+'د';
function itInfo(id){
 let m;
 if((m=/^sp_([gbtrh])(\d+)$/.exec(id))){const k=SPKD.find(x=>x[0]===m[1]),n=+m[2];return {cat:'sp',k:m[1],min:n,nm:`تسريع ${k[1]==='عام'?'':k[1]+' '}${durT(n)}`.replace('  ',' '),ds:k[0]==='g'?`يقلّص ${durT(n)} من أي شي شغّال: بناء، تدريب، بحث، علاج.`:`يقلّص ${durT(n)} من ${k[1]} بس.`,rar:n<=5?0:n<=15?1:n<=60?2:n<=480?3:4,img:`it_sp${m[1]}.webp`,tag:durS(n),ord:SPKD.indexOf(k)*100+SPM.indexOf(n)}}
 if((m=/^rp_(food|wood|stone|gold)(\d)$/.exec(id))){const r=m[1],i=+m[2],v=RPA[r][i];return {cat:'res',r,v,nm:`${fmt(v)} ${RNM[r]}`,ds:`يعطيك ${fmt(v)} ${RNM[r]} فورًا.`,rar:i+1,img:`it_${r}.webp`,tag:fmt(v),ord:['food','wood','stone','gold'].indexOf(r)*10+i}}
 if(BST[id]){const b=BST[id];return {cat:'bst',bk:b.k,v:b.v,h:b.h,nm:b.nm,ds:b.ds,rar:b.rar,img:b.img,tag:b.tag,ord:b.o}}
 if((m=/^gr_([a-z]+)_([crl])$/.exec(id))&&GRS[m[1]]){const T=GRT[m[2]];return {cat:'gear',sl:m[1],t:m[2],nm:grNm(m[1],m[2]),ds:`${grEf(m[1],m[2])} لكل جيوشك لما يلبسها الحاكم.${GRN[m[2]]?` كل ${GRM} قطعة مثلها تندمج وتصير ${grNm(m[1],GRN[m[2]])}.`:''}`,rar:'g'+m[2],img:id+'.webp',ord:T.o*10+GRO.indexOf(m[1])}}
 if(TMI[id])return {cat:'oth',nm:TMI[id][0],ds:TMI[id][1],rar:TMI[id][2],img:TMI[id][3],ord:TMI[id][4]};
 if(id==='gkey')return {cat:'oth',nm:'مفتاح ذهبي',ds:'يفتح الصندوق الذهبي في الحانة ويعطيك قائد أو شظايا قادة، ومعها موارد وتسريعات.',rar:4,img:'key_g.webp',ord:1};
 if(id==='book')return {cat:'oth',nm:'كتاب خبرة',ds:'يعطي القائد '+BOOK_XP+' خبرة ويرفع مستواه وسعة جيشه. استخدمه من صفحة القادة.',rar:2,img:'it_book.webp',ord:2};
 return null}
/* ===== ٢٧ ديسمبر: عتاد الحاكم (تصاميمه) — ٦ خانات × ٣ فئات، صور gr_<قطعة>_<فئة>.webp من tools/itad/qas.py.
   القطع اللي بالحقيبة S.items['gr_..'] والملبوس S.gear[قطعة]=فئة. القوة والمصادر والدمج معتمدة منه ===== */
const GRS={helm:'خوذة',chest:'درع',glove:'قفاز',neck:'قلادة',belt:'حزام',boot:'حذاء'},GRO=Object.keys(GRS),GRT={l:{nm:'أسطوري',o:0},r:{nm:'نادر',o:1},c:{nm:'عادي',o:2}};
const grNm=(k,t)=>GRS[k]+' '+GRT[t].nm+(k==='helm'||k==='neck'?'ة':'');
/* قوة القطعة (وافق ٢٧ ديسمبر): عادي ١٪، نادر ٢٪، أسطوري ٤٪ — كل خانة تزيد شي معيّن بحساب المعركة */
const GRV={c:.01,r:.02,l:.04},GRE={helm:['atk','الهجوم'],glove:['atk','الهجوم'],chest:['def','الدفاع'],boot:['def','الدفاع'],neck:['hp','صحة الجنود'],belt:['cmd','سعة الجيش']};
const grEf=(k,t)=>`${GRE[k][1]} +${Math.round(GRV[t]*100)}٪`;
function gearB(ef){if(!S||!S.gear)return 0;let v=0;for(const k of GRO){const t=grOn(k),e=GRE[k][0];if(t&&(e==='cmd'?ef==='cmd':ef.startsWith(e+'_')))v+=GRV[t]}return v}
/* الدمج (طلبه ٣٠ ديسمبر، كان ٣): ٢٠ قطعة متشابهة من الحقيبة (نفس القطعة والفئة) = قطعة من الفئة الأعلى */
const GRM=20,GRN={c:'r',r:'l'},grHas=(k,t)=>(S.items&&S.items['gr_'+k+'_'+t])|0,grCan=(k,t)=>!!GRN[t]&&grHas(k,t)>=GRM;
function grMerge(k,t){if(!grCan(k,t))return '';S.items['gr_'+k+'_'+t]-=GRM;const n=GRN[t];itAdd('gr_'+k+'_'+n,1);save();G.toast(`اندمجت ${GRM} قطعة وصارت ${grNm(k,n)} ✨`);return n}
/* الصندوق الذهبي (طلبه: النسب تكمل ١٠٠٪): (٣٠ ديسمبر، طلبه) ٣٥٪ عادي، ٢٠٪ نادر، ١٠٪ أسطوري، والباقي ٣٥٪ بدون عتاد. الدب والماموث بالخريطة: أسطوري (dev/map.js) */
const GRC=[['l',.10],['r',.20],['c',.35]],GR0=.35;
function grRoll(){let x=Math.random();for(const [t,p] of GRC){if(x<p)return 'gr_'+GRO[Math.floor(Math.random()*GRO.length)]+'_'+t;x-=p}return ''}
const grOn=k=>S&&S.gear&&GRT[S.gear[k]]?S.gear[k]:'';
/* المطوّر ياخذ قطعة من كل نوع مرة وحدة للتجربة */
function grDev(){S.items=S.items||{};if(!devOn())return;if(!S.items.devGear){S.items.devGear=1;for(const k of GRO)for(const t in GRT)itAdd('gr_'+k+'_'+t,1);save()}if(S.items.devGear<2){S.items.devGear=2;for(const k of GRO){itAdd('gr_'+k+'_c',3);itAdd('gr_'+k+'_r',3)}save()}}
function grWear(k,t){S.gear=S.gear||{};const id='gr_'+k+'_'+t,old=grOn(k);if(t){if(!(S.items[id]>0))return false;S.items[id]--}if(old)itAdd('gr_'+k+'_'+old,1);if(t)S.gear[k]=t;else delete S.gear[k];save();return true}
const grTile=(k,t,on,n)=>`<button class="bit rg${t} ${on?'on':''}" data-gt="${t}" aria-label="${grNm(k,t)}"><img src="gr_${k}_${t}.webp" alt="">${n?`<b>${n}</b>`:''}</button>`;
function gearWin(k,sel){const W=$('cwin'),on=grOn(k),L=Object.keys(GRT).filter(t=>t===on||(S.items['gr_'+k+'_'+t]|0)>0);sel=L.includes(sel)?sel:on||L[0]||'';
 W.innerHTML=`<div class="abox gbox pfset" data-v="gear" role="dialog" aria-label="${GRS[k]}"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>${GRS[k]}</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">
 ${sel?`<div class="grpv rg${sel}"><img src="gr_${k}_${sel}.webp" alt=""></div><div class="frif"><b>${grNm(k,sel)}</b><small class="gref">${grEf(k,sel)}${on===sel?' · ملبوس':''}</small><button class="abt big ${on===sel?'':'gr'}" id="grGo">${on===sel?'شيل القطعة':on?'بدّل':'البس'}</button>${GRN[sel]?`<button class="abt big grmg" id="grMg" ${grCan(k,sel)?'':'disabled'}>ادمج ${GRM} قطعة وخذ ${grNm(k,GRN[sel])} <small>${Math.min(GRM,grHas(k,sel))}/${GRM}</small></button>`:''}</div>
 <div class="grls">${L.map(t=>grTile(k,t,t===sel,(S.items['gr_'+k+'_'+t]|0)+(t===on?1:0))+'').join('')}</div>`:`<p class="anote" style="text-align:center">ما عندك ${GRS[k]} الحين. العتاد يطلع من الصندوق الذهبي، والأسطوري من الدب والماموث.</p>`}<div class="tmg"><b>التمايم</b>${tmMini(k)}<button class="abt big" id="tmGo">ترقيات التميمة</button></div></div></div>`;
 W.classList.add('on');W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>govWin();
 W.querySelectorAll('[data-gt]').forEach(b=>b.onclick=()=>gearWin(k,b.dataset.gt));
 $('tmGo').onclick=()=>tmWin(k);
 const mg=$('grMg');if(mg)mg.onclick=()=>{const n=grMerge(k,sel);if(n)gearWin(k,n)};
 const g=$('grGo');if(g)g.onclick=()=>{if(on===sel)grWear(k,'');else grWear(k,sel);G.toast(on===sel?'انشالت القطعة':`لبست ${grNm(k,sel)} ✨`);govWin()}}
/* ===== ٣١ ديسمبر: التمايم (نظام النجاة بتصاميمه، tools/tamaim) — ٣ تمايم لكل قطعة عتاد وكل تميمة تتطور لحالها.
   S.tmm[قطعة]=[خطوات×٣]. من مستوى ٥ كل مستوى مقسوم مراحل. التكلفة والزيادة نفس النجاة، والقوة مقسومة على ١٠٠ لأن أرقام قوتنا أصغر.
   TMX = معامل الزيادة (١ = نفس النجاة بالضبط). الشكل يتغير كل مستويين: ch_<نوع><١-٨>.webp ===== */
const TMX=1,TMH=25,TMK={chest:'inf',boot:'inf',helm:'cav',neck:'cav',glove:'arc',belt:'arc'},TMN={inf:'المشاة',cav:'الفرسان',arc:'الرماة'};
/* [دليل، تصميم، سر، الزيادة٪، القوة، المراحل] */
const TMC=[[5,5,0,9,205700,1],[40,15,0,12,288000,1],[60,40,0,16,370000,1],[80,100,0,19,452000,1],[100,200,0,25,576000,4],[120,300,0,30,700000,4],[140,400,0,35,824000,4],[200,400,0,40,948000,4],[300,400,0,45,1072000,4],[420,420,0,50,1196000,4],[560,420,0,55,1320000,4],[580,450,15,64,1536000,5],[580,450,30,73,1752000,5],[600,500,45,82,1968000,5],[600,500,70,91,2184000,5],[650,550,100,100,2400000,5]];
/* كل خطوة: المستوى المكتمل بعدها، المرحلة، تكلفتها، والزيادة والقوة بعدها */
const TMU=(()=>{const L=[{l:0,q:0,n:0,v:0,w:0}];TMC.forEach((c,i)=>{const a=i?TMC[i-1]:[0,0,0,0,0];for(let q=1;q<=c[5];q++){const f=q/c[5];L.push({l:q===c[5]?i+1:i,q:q===c[5]?0:q,n:c[5],g:c[0]/c[5],d:c[1]/c[5],j:c[2]/c[5],v:(a[3]+(c[3]-a[3])*f)*TMX/100,w:(a[4]+(c[4]-a[4])*f)/100})}});return L})();
const TMI={tm_g:['دليل التميمة','يطوّر تمايم عتاد الحاكم.',4,'chm_g.webp',3],tm_d:['تصميم التميمة','يطوّر تمايم عتاد الحاكم.',4,'chm_d.webp',4],tm_j:['سر التميمة','مادة نادرة لتمايم المستويات العالية.',4,'chm_j.webp',5]};
const tmS=(k,i)=>{const a=S&&S.tmm&&S.tmm[k];return Math.max(0,Math.min(TMU.length-1,(a&&a[i])|0))},tmHas=id=>(S.items&&S.items[id])|0;
const tmImg=(k,s)=>`ch_${TMK[k]}${Math.max(1,Math.ceil(TMU[s].l/2))}.webp`,tmOpen=()=>th()>=TMH||devOn();
const tmTop=()=>GRO.some(k=>[0,1,2].some(i=>TMU[tmS(k,i)].l>=11));
function tmCan(k,i){const n=TMU[tmS(k,i)+1];return !!n&&tmOpen()&&tmHas('tm_g')>=n.g&&tmHas('tm_d')>=n.d&&tmHas('tm_j')>=n.j}
function tmB(ef){if(!S||!S.tmm)return 0;const m=/^(atk|hp)_(inf|cav|arc)$/.exec(ef);if(!m)return 0;let v=0;for(const k in TMK)if(TMK[k]===m[2])for(let i=0;i<3;i++)v+=TMU[tmS(k,i)].v;return v}
function tmPow(){if(!S||!S.tmm)return 0;let p=0;for(const k in TMK)for(let i=0;i<3;i++)p+=TMU[tmS(k,i)].w;return p}
const tmMini=k=>`<em class="tme" data-tmk="${k}">${[0,1,2].map(i=>{const s=tmS(k,i);return s?`<img src="ch_${TMK[k]}1.webp" alt="">`:'<i></i>'}).join('')}</em>`;/* تحت القطعة دايم مثلث بحجم الفراغ (طلبه)، والأشكال الثمانية بدائرة الترقية */
const pfSlot=(c,k,dot)=>`<button class="pfs ${c} ${grOn(k)?'rg'+grOn(k):''}" data-pfs="${k}" aria-label="خانة ${GRS[k]}">${grOn(k)?`<img class="pfg1" src="gr_${k}_${grOn(k)}.webp" alt="">`:'<span>+</span>'}${dot?'<u class="tmd"></u>':''}${tmMini(k)}</button>`;
const tmPc=v=>'+'+(v*100).toFixed(2)+'%';
/* المطوّر ياخذ مواد للتجربة مرة وحدة */
/* ١ يناير (طلبه): كل الأبحاث ماكس لحساب المطوّر بس — مرة وحدة */
function acDev(){S.items=S.items||{};if(S.items.devAc||!isDev())return;S.items.devAc=1;S.acad=S.acad||{};S.jobs=S.jobs.filter(j=>j.kind!=='res');for(const x of ACT)S.acad[x.id]=x.mx;refresh();try{acadRe()}catch(e){}}
function tmDev(){S.items=S.items||{};if(!devOn()||S.items.devTm)return;S.items.devTm=1;itAdd('tm_g',3000);itAdd('tm_d',3000);itAdd('tm_j',50);save()}
function tmWin(k,i,fx){tmDev();const W=$('cwin'),sl=i>=0,s=sl?tmS(k,i):0,c=TMU[s],n=TMU[s+1],T=TMN[TMK[k]];
 const any=q=>[0,1,2].some(x=>tmCan(q,x));
 const cir=[0,1,2].map(x=>{const q=tmS(k,x),u=TMU[q];return `<button class="tmc t${x} ${x===i?'on':''} ${fx&&x===i?'fx':''}" data-tmi="${x}" aria-label="التميمة ${x+1}">${q?`<img src="${tmImg(k,q)}" alt="">`:'<i></i>'}${tmCan(k,x)?'<u class="tmu"></u>':''}${q?`<b>المستوى ${u.l}${u.q?`<small>${'●'.repeat(u.q)}${'○'.repeat(u.n-u.q)}</small>`:''}</b>`:''}</button>`}).join('');
 const mat=(id,need)=>need?`<button class="tmm" data-tmo="${id}"><span class="bit r4"><img src="${TMI[id][3]}" alt="${TMI[id][0]}"></span><b dir="ltr"><i class="${tmHas(id)<need?'no':''}">${fmt(tmHas(id))}</i>/${need}</b></button>`:'';
 const row=(t)=>`<div class="tmrw"><span>${t} ${T}</span><b dir="ltr">${n?`<em>${tmPc(n.v)}</em><u></u>`:''}<i>${tmPc(c.v)}</i></b></div>`;
 W.innerHTML=`<div class="abox gbox pfset tmbox" data-v="tm" role="dialog" aria-label="ترقيات التميمة"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>ترقيات التميمة</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">
 <div class="tmst">${[['r a','helm'],['r b','chest'],['r c','glove'],['l a','neck'],['l b','belt'],['l c','boot']].map(([p,q])=>pfSlot(p+(q===k?' sel':''),q,any(q))).join('')}<div class="tmring">${cir}</div>
 ${sl?`<div class="tmpw ${fx?'fx':''}"><img src="ic_power.webp" alt="القوة"><b>${fmt(Math.round(c.w))}</b>${n?`<em dir="ltr">+${fmt(Math.round(n.w-c.w))}</em>`:''}</div>`:''}</div>
 <div class="tmpn">${sl?`<h6>مكافآت إحصائية</h6>${row('هجوم')}${row('صحة')}${n?`<h6>تكلفة الترقية</h6><div class="tmms">${mat('tm_g',n.g)}${mat('tm_d',n.d)}${mat('tm_j',n.j)}</div><button class="abt big" id="tmUp" ${tmOpen()?'':'disabled'}>${tmOpen()?'ترقية':'تفتح مع قاعة المدينة مستوى '+TMH}</button>`:'<p class="tmem">وصلت أعلى مستوى ✨</p>'}`:'<p class="tmem">اختر تميمة</p>'}</div></div>
 <div class="tmtb"><button class="on">ترقيات التميمة</button><button data-tmg="1">العتاد</button></div></div>`;
 W.classList.add('on');W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>govWin();
 const on=(q,f)=>W.querySelectorAll(q).forEach(b=>b.onclick=()=>f(b));
 on('[data-pfs]',b=>tmWin(b.dataset.pfs));on('[data-tmi]',b=>tmWin(k,+b.dataset.tmi));on('[data-tmg]',()=>gearWin(k));on('[data-tmo]',b=>tmMore(b.dataset.tmo,k,i));
 const g=$('tmUp');if(g)g.onclick=()=>{const m=tmHas('tm_g')<n.g?'tm_g':tmHas('tm_d')<n.d?'tm_d':tmHas('tm_j')<n.j?'tm_j':'';if(m)return tmMore(m,k,i);
  for(const [id,v] of [['tm_g',n.g],['tm_d',n.d],['tm_j',n.j]])if(v)S.items[id]-=v;
  S.tmm=S.tmm||{};const a=S.tmm[k]=[0,1,2].map(x=>tmS(k,x));a[i]++;save();hud();tmWin(k,i,1)}}
/* الحصول على المزيد: مصادر المادة، وتبديل ٤٠ دليل أو تصميم بسر (ينفتح بعد أول تميمة مستوى ١١) */
const TMXC=40;
function tmMore(id,k,i){const W=$('cwin'),n=TMU[tmS(k,i)+1]||{},need={tm_g:n.g,tm_d:n.d,tm_j:n.j}[id]||0,h=tmHas(id),old=W.querySelector('.tmsh');if(old)old.remove();
 const src=[['ic_swords.webp','حرب قلعة الظلام','map'],['ic_axe.webp','صيد الغول','map'],['key_g.webp','المهام اليومية','quest'],['it_book.webp','الفعاليات','ev'],['ic_wheat.webp','المتجر','shop']];
 const ex=id==='tm_j'?['tm_g','tm_d'].map(m=>`<div class="tmsr"><img src="${TMI[m][3]}" alt=""><div><b>تبديل ${TMXC} ${TMI[m][0]}</b><small>عندك ${fmt(tmHas(m))}</small></div><button class="abt" data-tmx="${m}" ${tmTop()&&tmHas(m)>=TMXC?'':'disabled'}>${tmTop()?'بدّل':'مقفل'}</button></div>`).join(''):'';
 const d=document.createElement('div');d.className='tmsh';d.innerHTML=`<div class="tmsb" role="dialog" aria-label="الحصول على المزيد"><div class="tmsh1"><b>الحصول على المزيد</b><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="tmsh2"><span class="bit r4"><img src="${TMI[id][3]}" alt=""></span><div><b>${TMI[id][0]}</b><div class="tmbar"><i style="width:${Math.min(100,100*h/Math.max(1,need))}%"></i><span dir="ltr">${fmt(h)}/${need}</span></div></div></div>
 <div class="tmsl">${ex}${src.map(([im,t,a])=>`<div class="tmsr"><img src="${im}" alt=""><div><b>${t}</b></div><button class="abt" data-tms="${a}">انطلق</button></div>`).join('')}</div></div>`;
 W.querySelector('.tmbox').appendChild(d);d.onclick=e=>{if(e.target===d||e.target.closest('.ax'))d.remove()};
 d.querySelectorAll('[data-tms]').forEach(b=>b.onclick=()=>{const a=b.dataset.tms;closeWin();a==='map'?goMap():a==='quest'?questWin():a==='ev'?evWin():shopWin()});
 d.querySelectorAll('[data-tmx]').forEach(b=>b.onclick=()=>{const m=b.dataset.tmx;if(!tmTop()||tmHas(m)<TMXC)return;S.items[m]-=TMXC;itAdd('tm_j',1);save();tmWin(k,i);tmMore(id,k,i)})}
/* ===== التعزيزات (مثل رايز): عناصر تعطي زيادة لوقت محدد، ونفس النوع الجديد يحل محل القديم ===== */
const BSTK={gat:'زيادة الجمع',prod:'زيادة الإنتاج',atk:'زيادة الهجوم',trn:'زيادة سعة التدريب',mar:'زيادة سرعة المسير',sh:'درع السلام'};
const BST={
 bs_gat8:{k:'gat',v:.5,h:8,nm:'زيادة الجمع ٥٠٪ (٨ ساعات)',ds:'تزيد سرعة جمع كل الموارد بالخريطة ٥٠٪ لمدة ٨ ساعات.',img:'bs_gat.webp',tag:'٨س',rar:2,o:1,g:300},
 bs_gat24:{k:'gat',v:.5,h:24,nm:'زيادة الجمع ٥٠٪ (٢٤ ساعة)',ds:'تزيد سرعة جمع كل الموارد بالخريطة ٥٠٪ لمدة ٢٤ ساعة.',img:'bs_gat.webp',tag:'٢٤س',rar:3,o:2,g:750},
 bs_prod24:{k:'prod',v:.25,h:24,nm:'زيادة الإنتاج ٢٥٪ (٢٤ ساعة)',ds:'تزيد إنتاج مباني الموارد في مدينتك ٢٥٪ لمدة ٢٤ ساعة.',img:'bs_prod.webp',tag:'٢٤س',rar:3,o:3,g:500},
 bs_atk10:{k:'atk',v:.1,h:8,nm:'زيادة الهجوم ١٠٪ (٨ ساعات)',ds:'تزيد قوة هجوم جيوشك ١٠٪ بالمعارك والحشود لمدة ٨ ساعات.',img:'bs_atk.webp',tag:'١٠٪',rar:2,o:4,g:400},
 bs_atk20:{k:'atk',v:.2,h:8,nm:'زيادة الهجوم ٢٠٪ (٨ ساعات)',ds:'تزيد قوة هجوم جيوشك ٢٠٪ بالمعارك والحشود لمدة ٨ ساعات.',img:'bs_atk.webp',tag:'٢٠٪',rar:4,o:5,g:800},
 bs_trn24:{k:'trn',v:.2,h:24,nm:'زيادة سعة التدريب ٢٠٪ (٢٤ ساعة)',ds:'تقدر تدرّب جنود أكثر ٢٠٪ بالمرة الوحدة لمدة ٢٤ ساعة.',img:'bs_trn.webp',tag:'٢٤س',rar:3,o:6,g:600},
 bs_mar8:{k:'mar',v:.25,h:8,nm:'سرعة المسير ٢٥٪ (٨ ساعات)',ds:'جيوشك تمشي بالخريطة أسرع ٢٥٪ لمدة ٨ ساعات.',img:'bs_mar.webp',tag:'٨س',rar:2,o:7,g:400},
 sh_8:{k:'sh',h:8,nm:'درع السلام (٨ ساعات)',ds:'يحمي مدينتك ٨ ساعات: ما أحد يقدر يهاجمها أو يستكشفها. لو عندك درع شغّال، هذا يحل محله.',img:'bs_sh.webp',tag:'٨س',rar:2,o:8},
 sh_24:{k:'sh',h:24,nm:'درع السلام (٢٤ ساعة)',ds:'يحمي مدينتك ٢٤ ساعة: ما أحد يقدر يهاجمها أو يستكشفها. لو عندك درع شغّال، هذا يحل محله.',img:'bs_sh.webp',tag:'٢٤س',rar:3,o:9},
 sh_72:{k:'sh',h:72,nm:'درع السلام (٣ أيام)',ds:'يحمي مدينتك ٣ أيام: ما أحد يقدر يهاجمها أو يستكشفها. لو عندك درع شغّال، هذا يحل محله.',img:'bs_sh.webp',tag:'٣أيام',rar:4,o:10}};
function bstAct(k){const b=S&&S.bst&&S.bst[k];return b&&b.e>Date.now()?b:null}
function bstB(ef){if(!S||!S.bst)return 0;let k=null;
 if(/^g_(food|wood|stone|gold)$/.test(ef))k='gat';else if(/^prod_/.test(ef))k='prod';else if(ef==='all')k='atk';else if(ef==='army')k='trn';else if(ef==='march')k='mar';
 const b=k&&bstAct(k);return b?b.v:0}
const bstImg={gat:'bs_gat.webp',prod:'bs_prod.webp',atk:'bs_atk.webp',trn:'bs_trn.webp',mar:'bs_mar.webp'};
function bstFmt(ms){const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);return h+':'+String(m).padStart(2,'0')}
function bstUI(){const e=$('cbst');if(!e)return;const B=S.bst||{},now=Date.now();let h='';
 for(const k in bstImg){const b=B[k];if(b&&b.e>now)h+=`<i class="bsti" title="${BSTK[k]}"><img src="${bstImg[k]}" alt=""><small>${bstFmt(b.e-now)}</small></i>`;else if(b)delete B[k]}
 if(e._h!==h){e._h=h;e.innerHTML=h;e.style.display=h?'':'none'}}
const itNm=id=>(itInfo(id)||{}).nm||id;
function itAdd(id,n){S.items=S.items||{};S.items[id]=(S.items[id]||0)+n}
function itMigrate(){const I=S.items;if(I.spd5){I.sp_g5=(I.sp_g5||0)+I.spd5;delete I.spd5}if(I.spd15){I.sp_g15=(I.sp_g15||0)+I.spd15;delete I.spd15}
 if(devOn()&&!I.devBag){I.devBag=1;for(const [k] of SPKD)for(const m of [5,15,60,480])itAdd('sp_'+k+m,k==='g'?20:8);itAdd('sp_g1440',3);for(const r in RPA)RPA[r].forEach((_,i)=>itAdd('rp_'+r+i,12-i*3));itAdd('book',30)}}
const itList=cat=>Object.keys(S.items||{}).filter(id=>(S.items[id]|0)>0).map(id=>[id,itInfo(id)]).filter(([,x])=>x&&x.cat===cat).sort((a,b)=>a[1].ord-b[1].ord);
const itTile=(id,x,n,on)=>`<button class="bit r${x.rar} ${on?'on':''}" data-it="${id}" aria-label="${x.nm}">${x.img?`<img src="${x.img}" alt="">`:`<span class="bem">${x.emo||''}</span>`}${x.mark?`<i class="bmk">${x.mark}</i>`:''}${x.tag?`<em>${x.tag}</em>`:''}${n!=null?`<b>${fmt(n)}</b>`:''}</button>`;
let bagTab='res',bagSel=null,bagQ=1;
function bagWin(tab){grDev();if(tab){bagTab=tab;bagSel=null;bagQ=1}const W=$('cwin');
 const TB=[['res','الموارد'],['sp','التسريع'],['bst','تعزيزات'],['gear','العتاد'],['oth','أخرى']];
 const L=itList(bagTab);if(!L.find(([id])=>id===bagSel)){bagSel=L.length?L[0][0]:null;bagQ=1}
 const x=bagSel&&itInfo(bagSel),own=bagSel?(S.items[bagSel]|0):0;if(bagQ>own)bagQ=Math.max(1,own);
 let det='';
 if(x){const many=x.cat==='res';
  det=`<div class="bdet"><div class="bdh">${itTile(bagSel,x,null)}<div><b>${x.nm}</b><small>مملوك: ${fmt(own)}</small></div></div><p>${x.ds}</p><i class="bsp"></i>
  ${many?`<div class="bqty"><button data-q="-1" aria-label="أقل">－</button><input id="bQn" inputmode="numeric" autocomplete="off" value="${bagQ}" aria-label="الكمية"><button data-q="1" aria-label="أكثر">＋</button><button class="mx" data-q="max">الكل</button></div>`:''}
  <button class="abt big ${x.off?'off':''}" id="bUse" ${x.off?'disabled':''}>${x.off?'قريبًا':x.cat==='gear'?(grOn(x.sl)?'بدّل':'البس'):'استخدام'}</button>${x.cat==='gear'&&GRN[x.t]?`<button class="abt big grmg" id="bMg" ${grCan(x.sl,x.t)?'':'disabled'}>ادمج ${GRM} <small>${Math.min(GRM,own)}/${GRM}</small></button>`:''}</div>`}
 W.innerHTML=`<div class="abox bagbox" role="dialog" aria-label="العناصر"><div class="ahead"><span class="gsp"></span><b>العناصر</b><button class="ax" aria-label="إغلاق">✕</button></div>
 <div class="btabs">${TB.map(([k,t])=>`<button class="${bagTab===k?'on':''}" data-bt="${k}">${t}<small>${itList(k).length}</small></button>`).join('')}</div>
 <div class="bbody"><div class="bgrid">${L.map(([id,i],n)=>(bagTab==='sp'&&(n===0||L[n-1][1].k!==i.k)?`<h6 class="bgh">${SPKD.find(k=>k[0]===i.k)[2]} ${i.k==='g'?'تسريع عام':'تسريع '+SPKD.find(k=>k[0]===i.k)[1]}</h6>`:'')+itTile(id,i,S.items[id],id===bagSel)).join('')||'<p class="anote">ما عندك عناصر هنا. تحصلها من الصناديق والمهام وهدايا التحالف.</p>'}</div>${det||'<div class="bdet bemp"><p>اختر عنصر عشان تشوف تفاصيله</p></div>'}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;
 const g=W.querySelector('.bgrid'),keep=()=>{const t=g.scrollTop;return ()=>{const g2=$('cwin').querySelector('.bgrid');if(g2)g2.scrollTop=t}};
 W.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>bagWin(b.dataset.bt));
 W.querySelectorAll('.bgrid [data-it]').forEach(b=>b.onclick=()=>{const r=keep();bagSel=b.dataset.it;bagQ=1;bagWin();r()});
 W.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const r=keep(),q=b.dataset.q;bagQ=q==='max'?own:Math.min(own,Math.max(1,bagQ+(+q)));bagWin();r()});
 const qn=$('bQn');if(qn){qn.onfocus=()=>setTimeout(()=>{try{qn.setSelectionRange(0,99)}catch(e){}},0);qn.onkeydown=e=>{if(e.key==='Enter')qn.blur()};
  qn.oninput=()=>{const v=qn.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');const n=Math.min(own,+v||0);qn.value=v===''?'':n;bagQ=Math.max(1,n)};qn.onblur=()=>{qn.value=bagQ}}
 const mg=$('bMg');if(mg)mg.onclick=()=>{const r=keep(),n=grMerge(x.sl,x.t);if(n){if(!grHas(x.sl,x.t))bagSel='gr_'+x.sl+'_'+n;bagWin();r()}};
 const u=$('bUse');if(u&&x&&!x.off)u.onclick=()=>{const r=keep();itUse(bagSel,x,bagQ);r()}}
function itUse(id,x,q){
 if(x.cat==='gear'){if(grWear(x.sl,x.t))G.toast(`لبست ${x.nm} ✨`);return bagWin()}
 if(x.cat==='res'){q=Math.min(q,S.items[id]|0);if(q<1)return;S.items[id]-=q;S.res[x.r]=(S.res[x.r]||0)+x.v*q;save();hud();G.toast(`+${fmt(x.v*q)} ${RNM[x.r]}`);bagQ=1;return bagWin()}
 if(x.cat==='bst'){if(!(S.items[id]>0))return;const now=Date.now();
  if(x.bk==='sh'){S.items[id]--;S.shield=now+x.h*36e5;save();hud();shUI();G.toast('تفعّل '+x.nm);return bagWin()}
  S.bst=S.bst||{};const cur=bstAct(x.bk),go=()=>{S.items[id]--;S.bst[x.bk]={e:Date.now()+x.h*36e5,v:x.v};save();hud();bstUI();G.toast('تفعّل: '+x.nm);bagWin()};
  if(!cur)return go();
  const W=$('cwin');W.innerHTML=`<div class="abox bagbox" role="dialog" aria-label="تأكيد"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>عندك تعزيز شغّال</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain"><p class="anote">عندك ${BSTK[x.bk]} ${Math.round(cur.v*100)}٪ شغّال، باقي ${bttl(cur.e-now)}. لو استخدمت هذا بيحل محله.</p><button class="abt big" id="bstOk">استخدم وبدّل</button></div></div>`;
  W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>bagWin();$('bstOk').onclick=go;return}
 if(TMI[id])return tmWin(GRO[0]);
 if(id==='gkey'){closeWin();return chestWin()}
 if(id==='book'){hTab='xp';return heroesWin(0,hSel||lead0())}
 if(x.cat==='sp'){const J=S.jobs.filter(j=>spFits(x.k,j));
  if(!J.length)return G.toast(x.k==='g'?'ما فيه شي شغّال يحتاج تسريع':`ما فيه ${SPKD.find(k=>k[0]===x.k)[1]} شغّال الحين`);
  if(J.length===1)return speedWin(J[0],()=>bagWin());
  const W=$('cwin');W.innerHTML=`<div class="abox bagbox" role="dialog" aria-label="اختر وش تسرّع"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>وش تبي تسرّع؟</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">${J.map((j,i)=>`<div class="arow"><div class="atx"><b>${jobKindNm(j)}: ${jobName(j)}</b><span>باقي ${bttl(j.end-Date.now())}</span></div><button class="abt" data-j="${i}">تسريع</button></div>`).join('')}</div></div>`;
  W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>bagWin();W.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>speedWin(J[+b.dataset.j],()=>bagWin()))}}
const JK={build:'b',train:'t',res:'r',heal:'h'},jobKindNm=j=>({build:'بناء',train:'تدريب',res:'بحث',heal:'علاج'})[j.kind]||'';
const spFits=(k,j)=>j&&JK[j.kind]&&(k==='g'||JK[j.kind]===k)&&j.end>Date.now();
let spdT=0;
function speedWin(j,back){const W=$('cwin');clearInterval(spdT);
 const draw=()=>{if(!S.jobs.includes(j)||j.end<=Date.now()){clearInterval(spdT);closeWin();refresh();if(back)back();return}
  const left=(j.end-Date.now())/1000,g=gemsFor(left),L=Object.keys(S.items||{}).filter(id=>(S.items[id]|0)>0).map(id=>[id,itInfo(id)]).filter(([,x])=>x&&x.cat==='sp'&&spFits(x.k,j)).sort((a,b)=>(a[1].k==='g')-(b[1].k==='g')||a[1].min-b[1].min);
  const pct=Math.max(0,Math.min(100,100*(1-left/(j.dur||left))));
  W.innerHTML=`<div class="abox bagbox spbox" role="dialog" aria-label="تسريع"><div class="ahead">${back?'<button class="ax bk" aria-label="رجوع">‹</button>':'<span class="gsp"></span>'}<b>تسريع</b><button class="ax" aria-label="إغلاق">✕</button></div>
  <div class="sphd"><b>${jobKindNm(j)}: ${jobName(j)}</b><div class="spbar"><i style="width:${pct}%"></i><span id="spLeft">${bttl(left*1000)}</span></div></div>
  <div class="ain">${L.map(([id,x])=>`<div class="sprow">${itTile(id,x,null)}<div class="atx"><b>${x.nm}</b><span>عندك: ${fmt(S.items[id])}</span></div><button class="abt" data-sp="${id}">استخدام</button></div>`).join('')||'<p class="anote">ما عندك تسريعات تناسب هذا. تقدر تنهيه بالجواهر.</p>'}</div>
  <div class="spgem"><button class="abt big" id="spG">إنهاء فوري ${IC.gem}${fmt(g)}</button></div></div>`;
  W.classList.add('on');W.querySelector('.ax:not(.bk)').onclick=()=>{clearInterval(spdT);closeWin()};const bk=W.querySelector('.bk');if(bk)bk.onclick=()=>{clearInterval(spdT);back()};
  W.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{const id=b.dataset.sp,x=itInfo(id);if(!(S.items[id]>0))return;const sc=W.querySelector('.ain').scrollTop;S.items[id]--;j.end=Math.max(Date.now(),j.end-x.min*60000);save();G.toast('تم: '+x.nm);tick();draw();const a=W.querySelector('.ain');if(a)a.scrollTop=sc});
  $('spG').onclick=()=>{const g2=gemsFor((j.end-Date.now())/1000);if(S.gems<g2)return G.toast('ما عندك جواهر كافية');S.gems-=g2;j.end=Date.now();save();tick();G.toast('تم التسريع بـ '+g2+' جوهرة');draw()}};
 draw();spdT=setInterval(()=>{const e=$('spLeft');if(!e||!$('cwin').classList.contains('on')){clearInterval(spdT);return}const l=j.end-Date.now();if(l<=0||!S.jobs.includes(j))return draw();e.textContent=bttl(l)},1000)}

/* ===== الحاكم (نفس رايز) ===== */
let govTab='all';
/* ===== ١٨ ديسمبر: التروفيات (الإنجازات والجوائز) — كل تروفي ٣ مستويات: برونزي ← فضي ← ذهبي، وكل مستوى له جواهر تستلمها (تصميمه tro*_b/s/g) ===== */
const TRO=[
 ['win','ملك المعارك','انتصر في المعارك',[10,50,100],[100,200,300]],
 ['pw','محارب أسطوري','وصّل قوتك',[1e5,5e5,1e6],[100,200,300]],
 ['kp','محارب لا يُقهر','اجمع نقاط قتل',[1e5,5e5,1e6],[150,300,500]],
 ['gg','جامع الكنوز','اجمع جواهر',[200,500,1000],[100,150,200]],
 ['qst','رحّالة الدروب','أكمل مهام',[20,50,100],[100,150,200]],
 ['scout','مستكشف العالم','استكشف بالكشّافين',[20,50,100],[100,150,200]],
 ['evn','نجم المجتمع','شارك في الأحداث',[10,25,50],[150,200,300]],
 ['hlp','صديق الجميع','ساعد أعضاء تحالفك',[10,25,50],[100,150,200]],
 ['rk','أسطورة الساحة','أعلى ترتيب بالقوة',[100,50,10],[150,300,500]],
 ['pal','فاتح الممالك','يمسك تحالفك قلعة الظلام',[1,2,3],[300,600,1000]],
 ['res','باحث المعرفة','خلّص أبحاث',[10,20,30],[100,150,200]],
 ['all','نجم الإنجازات','وصّل كل التروفيات للمستوى',[1,2,3],[500,1000,2000]]];
/* ===== ٢٧ ديسمبر: إطارات الصورة الشخصية (فيديوهاته) — كل إطار مربوط بإنجاز: لما اللاعب يكمّل الإنجاز لين الذهبي ويستلمه ينفتح له الإطار.
   إضافة إطار جديد: ملفات fr_<id>.webp (كبير) و_s (صغير) و_t (ثابت) من tools/itarat، وسطر هنا ===== */
const FRM=[
 {id:'dragon',nm:'إطار التنين',tro:'win',ef:'atk_',ev:.02,en:'هجوم الجيش'},
 {id:'wolf',nm:'إطار الذئب الجليدي',tro:'kp',ef:'atk_cav',ev:.03,en:'هجوم الفرسان'},
 {id:'sea',nm:'إطار ملك البحر',tro:'scout',ef:'march',ev:.03,en:'سرعة المسير',wide:1},
 /* ٢٨ ديسمبر: ثمانية من فيديوهاته (tools/itarat/fidyo2). rd:1 فتحته دائرية فتصير الصورة دائرية */
 {id:'valhalla',nm:'إطار قاعة فالهالا',tro:'pw',ef:'atk_inf',ev:.03,en:'هجوم المشاة',wide:1,rd:1},
 {id:'shadow',nm:'إطار لورد الظلال',tro:'rk',ef:'atk_arc',ev:.03,en:'هجوم الرماة'},
 {id:'volcano',nm:'إطار العرش البركاني',tro:'pal',ef:'atk_sie',ev:.03,en:'هجوم المجانيق'},
 {id:'steel',nm:'إطار التنين الفولاذي',tro:'gg',ef:'def_',ev:.02,en:'دفاع الجيش'},
 {id:'icelord',nm:'إطار لورد الجليد المظلم',tro:'qst',ef:'hp_',ev:.02,en:'صحة الجيش'},
 {id:'bolt',nm:'إطار صاعقة البرق',tro:'res',ef:'res',ev:.03,en:'سرعة الأبحاث'},
 {id:'pumpkin',nm:'إطار حصاد الرعب',tro:'evn',ef:'frloot',ev:.05,en:'الغنائم'},
 {id:'pinkc',nm:'إطار الكريستال الوردي',tro:'hlp',ef:'hos',ev:.05,en:'سعة المستشفى'},
 {id:'aurora',nm:'إطار الشفق القطبي',tro:'all',ef:'all',ev:.03,en:'قوة الجيش كلها',wide:1}];
const frGet=id=>FRM.find(f=>f.id===id),frTro=k=>FRM.find(f=>f.tro===k),frWon=f=>trGot(f.tro)>=3,frOwn=f=>frWon(f)||isDev();
/* ٣١ ديسمبر (وافق): لكل إطار ميزة، وتشتغل للإطار الملبوس بس. ef ينتهي بـ _ = كل أنواع الجنود */
function frB(ef){const f=S&&S.frm&&frGet(S.frm);return f&&frOwn(f)&&(f.ef.endsWith('_')?ef.startsWith(f.ef):ef===f.ef)?f.ev:0}
const frEf=f=>`${f.en} +${Math.round(f.ev*100)}٪`;
const myFr=()=>S&&frGet(S.frm)?S.frm:'';
const frImg=id=>frGet(id)?`<img class="avfr ${frGet(id).rd?'rd':''}" src="fr_${id}_s.webp" alt="">`:'';
function frApply(){const m=document.querySelector('#cme .mav');if(!m)return;const f=myFr(),o=m.querySelector('.avfr');if((m.dataset.fr||'')===f&&!!o===!!f)return;m.dataset.fr=f;m.classList.toggle('fr',!!f);if(o)o.remove();if(f)m.querySelector('.mavi').insertAdjacentHTML('afterend',frImg(f))}
let frSel='';
function frWin(id){const W=$('cwin');frSel=frGet(id)?id:frGet(frSel)?frSel:(myFr()||FRM[0].id);const f=frGet(frSel),d=TRO.find(x=>x[0]===f.tro),t=trTier(f.tro),won=frWon(f),own=frOwn(f),on=myFr()===f.id;
 const v=trVal(f.tro),goal=d[3][2],pc=won?100:Math.min(100,v/goal*100);
 W.innerHTML=`<div class="abox gbox pfset" data-v="frm" role="dialog" aria-label="الإطارات"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>الإطارات</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">
 <div class="frpv"><div class="frpa"><img src="${myAv()}" alt=""><img class="avfr ${f.wide?'wd':''} ${f.rd?'rd':''}" src="fr_${f.id}.webp" alt="${f.nm}"></div></div>
 <div class="frif"><b>${f.nm}</b><p class="frev ${on?'on':''}">${frEf(f)}${on?' · شغّالة':''}</p><small>ينفتح لما تكمّل إنجاز «${d[1]}» لين الذهبي</small>
  <button class="frtr" data-frt="1"><img src="${trImg(TRO.indexOf(d),3)}" alt=""><span><em>${d[2]}: ${fmt(goal)}</em><i class="trbar"><i style="width:${pc}%"></i><span>${won?'مكتمل ✓':fmt(Math.min(v,goal))+' / '+fmt(goal)}</span></i></span></button>
  ${won?'<p class="frn1">الميزة تشتغل وأنت لابس الإطار بس</p>':''}${own?`<button class="abt big ${on?'':'gr'}" data-frp="${on?'':f.id}">${on?'شيل الإطار':'البس الإطار'}</button>${won?'':'<p class="frdv">👑 مفتوح لك كمطوّر للتجربة، واللاعب يشوفه مقفول</p>'}`:t>=3?'<button class="abt big gr" data-frt="1">استلم الإنجاز وافتح الإطار</button>':'<button class="abt big" disabled>مقفول</button>'}</div>
 <div class="frgr">${FRM.map(x=>`<button class="frc ${x.id===f.id?'on':''} ${frOwn(x)?'':'lk'}" data-frs="${x.id}"><img src="fr_${x.id}_t.webp" alt="" ${x.wide?'class="wd"':''}><small>${x.nm}</small><small class="fre">${frEf(x)}</small>${myFr()===x.id?'<u>✓</u>':frWon(x)?'':'<u class="l">🔒</u>'}</button>`).join('')}</div></div></div>`;
 W.classList.add('on');W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>govWin();
 W.querySelectorAll('[data-frs]').forEach(b=>b.onclick=()=>frWin(b.dataset.frs));W.querySelectorAll('[data-frt]').forEach(b=>b.onclick=()=>trophyWin());
 W.querySelectorAll('[data-frp]').forEach(b=>b.onclick=()=>{const k=b.dataset.frp;if(k&&!frOwn(frGet(k)))return;if(k)S.frm=k;else delete S.frm;save();avApply();try{CloudSave.pubPush(true)}catch(e){}G.toast(k?`لبست ${frGet(k).nm} ✨ ${frEf(frGet(k))}`:'انشال الإطار وميزته');hud();frWin()})}
const TROK=['','برونزي','فضي','ذهبي'],TROC=['b','s','g'];
function trSync(){if(!S)return;S.st=S.st||{};const st=S.st;const g=Math.round(S.gems||0);if(st._gl==null)st._gl=g;if(g>st._gl)st.gg=(st.gg|0)+(g-st._gl);st._gl=g;
 const p=power();if(p>(st.hp|0))st.hp=p;
 try{const t=typeof rkTab!=='undefined'?rkTab:'pw';rkTab='pw';const L=rkList();rkTab=t;const i=L.findIndex(x=>x.me);if(i>=0&&L.length>1){const r=i+1;if(!st.rkb||r<st.rkb)st.rkb=r}}catch(e){}}
function trVal(k){const st=(S&&S.st)||{};switch(k){case 'pw':return Math.max(st.hp|0,power());case 'rk':return st.rkb||0;case 'pal':return Object.keys(S.palC||{}).length;case 'res':return Object.values(S.acad||{}).reduce((a,b)=>a+(b|0),0);case 'all':return Math.min(...TRO.filter(x=>x[0]!=='all').map(x=>trTier(x[0])));default:return st[k]|0}}
function trTier(k){const d=TRO.find(x=>x[0]===k),v=trVal(k);let n=0;for(let i=0;i<3;i++){const ok=k==='rk'?(v>0&&v<=d[3][i]):v>=d[3][i];if(ok)n=i+1;else break}return n}
const trGot=k=>((S.trc||{})[k]|0);
const trReady=()=>TRO.reduce((a,d)=>a+Math.max(0,trTier(d[0])-trGot(d[0])),0);
function trImg(i,tier){return tier?`tro${i+1}_${TROC[tier-1]}.webp`:`tro${i+1}_b.webp`}
function trCode(){return TRO.map(d=>trTier(d[0])).join('')}
/* صف صغير بملف الحاكم: أعلى ٦ تروفيات */
function trRow(code,mine){const T=TRO.map((d,i)=>({d,i,t:code?(+code[i]||0):trTier(d[0]),r:mine?trTier(d[0])>trGot(d[0]):false}));const L=T.slice().sort((a,b)=>(b.r-a.r)||(b.t-a.t)||(a.i-b.i)).slice(0,6);
 return `<div class="trrow">${L.map(o=>`<div class="tri ${o.t?'':'lk'}"><span><img src="${trImg(o.i,o.t)}" alt="">${o.r?'<i></i>':''}</span><b>${o.d[1]}</b><small>${o.t?TROK[o.t]:'ما تحقق'}</small></div>`).join('')}</div>`}
function trophyWin(){trSync();const W=$('cwin'),fm=n=>fmt(n);
 const card=(d,i)=>{const k=d[0],t=trTier(k),g=trGot(k),v=trVal(k),nx=Math.min(2,t),goal=d[3][nx],can=t>g;
  const pr=k==='rk'?(v?`ترتيبك ${v} · الهدف أول ${goal}`:'ما عندك ترتيب للحين'):k==='all'?`المستوى ${TROK[nx+1]} لكل التروفيات`:`${fm(Math.min(v,goal))} / ${fm(goal)}`;
  const pc=k==='rk'?(v?Math.min(100,goal/v*100):0):k==='all'?(t>=3?100:0):Math.min(100,v/goal*100);
  return `<div class="trc ${t?'':'lk'} ${can?'can':''}"><div class="trci"><img src="${trImg(i,t)}" alt=""></div><b>${d[1]}</b><div class="trpp">${[1,2,3].map(n=>`<em class="${n<=t?'on '+TROC[n-1]:''}"></em>`).join('')}</div>
   <small>${d[2]}</small><div class="trbar"><i style="width:${t>=3?100:pc}%"></i><span>${t>=3?'مكتمل ✓':pr}</span></div>
   ${can?`<button class="trbt" data-trg="${k}">استلم <img src="i_gem.webp" alt="">${d[4][g]}</button>`:`<div class="trrw"><img src="i_gem.webp" alt="">${t>=3&&g>=3?'✓':d[4][Math.min(2,g)]}</div>`}${frTro(k)?`<button class="trfr ${g>=3?'ok':''}" data-trf="${frTro(k).id}"><img src="fr_${frTro(k).id}_t.webp" alt="" ${frTro(k).wide?'class="wd"':''}>${g>=3?'الإطار لك ✓':'إطار مع الذهبي'}</button>`:''}</div>`};
 W.innerHTML=`<div class="abox gbox" data-v="tro" role="dialog" aria-label="الإنجازات"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>🏆 الإنجازات والجوائز</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">
 <p class="trnote">كل إنجاز له ٣ مستويات: <em class="b"></em> برونزي ← <em class="s"></em> فضي ← <em class="g"></em> ذهبي، وكل مستوى تاخذ عليه جواهر</p>
 <div class="trgrid">${TRO.map(card).join('')}</div></div></div>`;
 W.classList.add('on');W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>govWin();
 W.querySelectorAll('[data-trg]').forEach(b=>b.onclick=()=>{const k=b.dataset.trg,d=TRO.find(x=>x[0]===k),g=trGot(k);if(trTier(k)<=g)return;S.trc=S.trc||{};S.trc[k]=g+1;S.gems+=d[4][g];save();hud();G.toast(`🏆 ${d[1]} ${TROK[g+1]} · +${d[4][g]} 💎`);const sc=W.querySelector('.ain').scrollTop;const nf=g+1===3&&frTro(k);if(nf){G.toast('🎉 انفتح لك '+nf.nm);return frWin(nf.id)}trophyWin();W.querySelector('.ain').scrollTop=sc});
 W.querySelectorAll('[data-trf]').forEach(b=>b.onclick=()=>frWin(b.dataset.trf))}
/* ٢٦ ديسمبر: الملف الشخصي للحاكم — ترتيب صورته بالضبط بألواننا (القائد و٦ خانات، بطاقة البيانات، المعارض، ٤ أزرار تحت) */
const PFI={edit:'<path d="M4 20h16v2H4zM15.500 3.500l5 5L10 19H5v-5z"/>',copy:'<path d="M8 2h11a2 2 0 012 2v13h-2V4H8zM5 6h10a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V8c0-1.100.9-2 2-2zm1 5v2h8v-2zm0 4v2h8v-2z"/>',find:'<path fill-rule="evenodd" d="M10 2a8 8 0 016.300 12.900l5.400 5.400-2 2-5.400-5.400A8 8 0 1110 2zm0 3a5 5 0 100 10 5 5 0 000-10z"/>',
 castle:'<path d="M4 3h3v2h3V3h4v2h3V3h3v6l-2 2v5h2v5H4v-5h2v-5L4 9z"/>',list:'<path d="M2 3h4v4H2zm6 0h14v4H8zM2 10h4v4H2zm6 0h14v4H8zM2 17h4v4H2zm6 0h14v4H8z"/>',cup:'<path fill-rule="evenodd" d="M6 2h12v2h4c0 5-2 7-5.300 7.500A6 6 0 0113.500 14v3H17v4H7v-4h3.500v-3a6 6 0 01-3.200-2.500C4 11 2 9 2 4h4zm-2 4c.3 1.700 1 2.700 2.300 3.200L6 6zm16 0h-2l-.3 3.200C19 8.700 19.700 7.700 20 6z"/>',
 gear:'<path fill-rule="evenodd" d="M10 1h4l.6 3 1.900.8 2.600-1.700 2.800 2.800-1.700 2.600.8 1.900 3 .6v4l-3 .6-.8 1.900 1.700 2.600-2.800 2.800-2.600-1.700-1.900.8-.6 3h-4l-.6-3-1.900-.8-2.600 1.700-2.800-2.800 1.700-2.600-.8-1.900-3-.6v-4l3-.6.800-1.900L2.100 5.900l2.800-2.800 2.600 1.700 1.900-.8zM12 8a4 4 0 100 8 4 4 0 000-8z"/>',
 eye:'<path fill-rule="evenodd" d="M12 5c5 0 9 3.500 11 7-2 3.500-6 7-11 7S3 15.500 1 12c2-3.500 6-7 11-7zm0 2.500a4.500 4.500 0 100 9 4.500 4.500 0 000-9zm0 2.500a2 2 0 110 4 2 2 0 010-4z"/>',off:'<path d="M3 1.500L22.500 21 21 22.500 1.500 3z"/>',swap:'<path d="M8 2v4h9a4 4 0 014 4v2h-3v-2H8v4L2 8zM16 22v-4H7a4 4 0 01-4-4v-2h3v2h10v-4l6 6z"/>'};
const pfi=k=>`<svg class="pfi" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor">${PFI[k]}</g></svg>`;
function govWin(){grDev();tmDev();S.st=S.st||{};trSync();const st=S.st,W=$('cwin'),pw=power(),I=window.CloudSave&&CloudSave.info?CloudSave.info():{},id=String(I.uid||''),K=skinS(),own=SKINS.filter(k=>skOwn(k)),tl=ttlAct();
 const row=(k,v)=>`<div class="gsr"><span>${k}</span><b>${v}</b></div>`,slot=(c,k)=>pfSlot(c,k,[0,1,2].some(x=>tmCan(k,x)));
 W.innerHTML=`<div class="abox pfbox ${S.ghe?'nog':''}" data-v="gov" role="dialog" aria-label="الملف الشخصي للحاكم"><div class="pfsc">
 <div class="pfst"><div class="ahead"><button class="ax" aria-label="إغلاق">✕</button><b>الملف الشخصي للحاكم</b></div>
  <img class="pfh" src="lead_${HX(gov0())}.webp" alt="غيّر الحاكم" role="button">${slot('r a','helm')+slot('r b','chest')+slot('r c','glove')+slot('l a','neck')+slot('l b','belt')+slot('l c','boot')}
  <button class="pfeye" aria-label="إظهار أو إخفاء خانات العتاد">${pfi('eye')}${S.ghe?`<u>${pfi('off')}</u>`:''}</button></div>
 <div class="pfc"><div class="pfr"><div class="pfaw ${myFr()?'fr':''}"><button class="pfa" data-av="1" aria-label="غيّر صورتك"><img src="${myAv()}" alt=""><u>${pfi('swap')}</u></button>${frImg(myFr())}</div><button class="pfm" data-pfr="1">الإطارات</button>${S.av?'<button class="pfm" data-av="0">صورة الحاكم</button>':''}<button class="pfv" data-pfv="1">VIP ${vipLv()}</button></div>
  <div class="pfl"><button class="pfn" data-pfn="1" aria-label="تغيير الاسم"><b>${dnm(S.name)}</b>${pfi('edit')}</button>${tl?`<p class="pft">${TTL[tl.k].good?'👑':'⚠️'} ${TTL[tl.k].nm} · ${TTL[tl.k].ds}</p>`:''}
   <button class="pfw" data-pfu="1"><span>المعرّف:</span><b dir="ltr">${escA(id.slice(0,8)||'—')}</b>${pfi('copy')}</button>
   <div class="pf2"><button class="pfw" data-tr="1"><img src="ic_power.webp" alt="القوة"><b>${fmt(pw)}</b>${pfi('find')}</button><span class="pfw">${pfi('castle')}<span>المستوى</span><b>${th()}</b></span></div>
   <button class="pfw" data-pfk="1"><span>قتلى:</span><b>${(st.kp|0).toLocaleString("en")}</b>${pfi('find')}</button>
   <button class="pfw" data-pfy="1"><span>التحالف:</span><b class="pfan">${S.ally?(S.ally.tg?'['+escA(S.ally.tg)+'] ':'')+escA(S.ally.nm||''):'لا شيء'}</b>${pfi('find')}</button>
   <div class="pf2"><span class="pfw"><span>المملكة:</span><b dir="ltr">#1</b></span></div></div></div>
 <section class="pfg"><h5>معرض الإنجازات${trReady()?`<i>${trReady()}</i>`:''}</h5><button class="pftr" data-trw="1" aria-label="كل الإنجازات">${trRow(null,1)}</button></section>
 <section class="pfg"><h5>معرض القلاع</h5><div class="pfgs">${own.map(k=>`<button class="pfq on" data-sk="${k.id}"><img src="${skImg(k.id)}" alt=""><small>${k.nm}</small></button>`).join('')+Array.from({length:Math.max(1,4-own.length)},()=>'<button class="pfq" data-sk="1" aria-label="مظاهر القلعة">+</button>').join('')}</div></section>
 <section class="pfg" id="pfst"><h5>إحصائيات المعارك</h5><div class="pfsr">${row('أعلى قوة',fmt(Math.max(st.hp|0,pw)))}${row('الانتصارات',fmt(st.win|0))}${row('الهزائم',fmt(st.lose|0))}${row('جنودك اللي ماتوا',fmt(st.dead|0))}${row('الوحدات المعالجة',fmt(st.heal|0))}${row('مرات الاستكشاف',fmt(st.scout|0))}</div></section>
 </div><div class="pfb">${[['sk','castle','المظاهر'],['tr','list','القوات'],['rkw','cup','لوحة المتصدرين'],['set','gear','إعدادات']].map(([d,i,n])=>`<button data-${d}="1">${pfi(i)}<span>${n}</span></button>`).join('')}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;const on=(q,f)=>W.querySelectorAll(q).forEach(b=>b.onclick=()=>f(b));
 on('[data-tr]',()=>troopWin('all'));on('[data-trw]',()=>trophyWin());on('[data-sk]',b=>skinWin(b.dataset.sk==='1'?undefined:b.dataset.sk));on('[data-rkw]',()=>rankWin());on('[data-set]',()=>setWin());
 on('[data-pfs]',b=>gearWin(b.dataset.pfs));W.querySelectorAll('.pfst [data-tmk]').forEach(e=>e.onclick=v=>{v.stopPropagation();tmWin(e.dataset.tmk)});on('[data-pfv]',()=>vipWin());on('[data-pfr]',()=>frWin(myFr()));on('[data-pfn]',()=>shopWin('spc'));on('[data-pfy]',()=>allyWin());on('[data-pfk]',()=>$('pfst').scrollIntoView({behavior:'smooth',block:'center'}));
 on('.pfh',()=>govPick());on('.pfeye',()=>{S.ghe=S.ghe?0:1;save();const y=W.querySelector('.pfsc').scrollTop;govWin();W.querySelector('.pfsc').scrollTop=y});
 on('[data-pfu]',()=>{if(!id)return G.toast('ما فيه اتصال');(navigator.clipboard?navigator.clipboard.writeText(id):Promise.reject()).then(()=>G.toast('انتسخ معرّفك ✓')).catch(()=>{prompt('انسخ معرّفك:',id)})})}
/* الإعدادات: كل اللي كان بصفحة الحاكم القديمة (الحساب، الكود، الشخصيات، الخروج) */
function setWin(){const W=$('cwin');W.innerHTML=`<div class="abox gbox pfset" data-v="set" role="dialog" aria-label="الإعدادات"><div class="ahead"><button class="ax" aria-label="رجوع">✕</button><b>إعدادات</b></div><div class="ain">
 ${isDev()?'<button class="gdet dvgo" data-dvw="1">👑 لوحة المطوّر <span>‹</span></button>':''}
 ${isDev()?'<button class="gdet" data-bak="1">🕘 نسخ التقدم <span>‹</span></button>':''}
 <button class="gdet" data-acc="1">🔐 حسابي (ربط الحساب) <span>‹</span></button>
 <button class="gdet" data-gcd="1">🎁 كود هدية <span>‹</span></button>
 <button class="gdet" data-lng="1">🌐 لغة الترجمة: ${(LNGS.find(l=>l[0]===lngMe())||LNGS[0])[1]} <span>‹</span></button>
 <div class="gsec" id="gchs"><h5>الشخصيات</h5>${chHtml()}</div>
 <button class="gdet" data-out="1" style="color:#ff8a80">🚪 تسجيل خروج <span>‹</span></button></div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=()=>govWin();
 W.querySelectorAll('[data-bak]').forEach(b=>b.onclick=bakWin);W.querySelectorAll('[data-lng]').forEach(b=>b.onclick=()=>langWin('set'));W.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>acctWin());W.querySelectorAll('[data-dvw]').forEach(b=>b.onclick=()=>devWin('home'));W.querySelectorAll('[data-gcd]').forEach(b=>b.onclick=()=>codeWin());W.querySelectorAll('[data-out]').forEach(b=>b.onclick=()=>{const CS=window.CloudSave,I=CS&&CS.info?CS.info():{};if(!CS||!CS.logout)return G.toast('ما فيه اتصال');if(!confirm(I.anon?'⚠️ حسابك غير مربوط وبيضيع نهائياً! اربطه أول من 🔐 حسابي. متأكد تبي تطلع؟':'متأكد تبي تسجّل خروج؟ ترجع لحسابك بالدخول بالإيميل أو قوقل.'))return;b.disabled=true;save();G.toast('جاري الحفظ والخروج…');CS.logout()});chBind()}

/* نسخ التقدم الاحتياطية (للمطوّر الحين) */
function bakWin(){const W=$('cwin'),L=window.CloudSave&&CloudSave.baks?CloudSave.baks():[];
 W.innerHTML=`<div class="abox gbox pfset" data-v="bak" role="dialog" aria-label="نسخ التقدم"><div class="ahead"><button class="ax bk" aria-label="رجوع">‹</button><b>نسخ التقدم</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">${L.map((b,i)=>`<div class="arow"><div class="atx"><b>${new Date(b.t).toLocaleString('ar-SA')}</b><span>القاعة ${b.th} · الجنود ${fmt(b.tr)} · الأبحاث ${b.ac} · ${b.w}</span></div><button class="abt" data-rb="${i}">رجّعها</button></div>`).join('')||'<p class="anote">ما فيه نسخ للحين</p>'}</div></div>`;
 W.classList.add('on');W.querySelector('.ax:not(.bk)').onclick=closeWin;W.querySelector('.bk').onclick=()=>setWin();
 W.querySelectorAll('[data-rb]').forEach(b=>b.onclick=()=>{const x=L[+b.dataset.rb];if(confirm('ترجع لنسخة '+new Date(x.t).toLocaleString('ar-SA')+'؟ تقدمك الحالي ينحفظ كنسخة.'))CloudSave.restore(x.c)})}
/* ===== حسابي: ربط الحساب بقوقل والإيميل ===== */
let accMode='';
/* 🎁 كود هدية: اللاعب يكتب الكود ويستلم الهدية بالبريد */
function codeWin(){const W=$('cwin');
 W.innerHTML=`<div class="abox gbox" role="dialog" aria-label="كود هدية"><div class="ahead"><span class="gsp"></span><b>🎁 كود هدية</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">
 <div class="gsec"><h5>اكتب الكود</h5><input id="gcIn" class="shin" maxlength="24" placeholder="مثلاً: EID2026" dir="ltr" autocomplete="off" autocapitalize="characters"><button class="abt big gr" id="gcGo">استلم الهدية</button><p class="accn" id="gcMsg">الأكواد تنزل بالإعلانات والفعاليات. كل كود تستخدمه مرة وحدة، والهدية توصلك بالبريد 📬</p></div></div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;
 const go=async()=>{const B=$('gcGo'),M=$('gcMsg'),v=$('gcIn').value;if(!v.trim())return G.toast('اكتب الكود');B.disabled=true;M.textContent='جاري التأكد…';
  try{const r=await CloudSave.redeem(v);const att=r.att||{};mlAdd('sys','🎁 هدية الكود '+r.k,Object.keys(att).length?'وصلتك: '+attTxt(att):'شكراً لك!',Object.keys(att).length?att:null,0,'المطوّر');save();
   M.innerHTML='<b style="color:#9fe3a8">✅ تم! هديتك وصلت للبريد 📬</b>';$('gcIn').value='';G.toast('وصلتك الهدية بالبريد 🎁')}
  catch(e){M.innerHTML='<b style="color:#ff9b9b">'+escA(e.message||'صار خطأ')+'</b>'}B.disabled=false};
 $('gcGo').onclick=go;$('gcIn').onkeydown=e=>{if(e.key==='Enter')go()}}
function acctWin(){const W=$('cwin'),CS=window.CloudSave,I=CS&&CS.info?CS.info():{ok:false};
 const st=!I.ok?'<p class="accn">جاري الاتصال…</p>':`<div class="accs ${I.anon?'bad':'good'}">${I.anon?'⚠️ حسابك غير مربوط — لو انمسحت بيانات المتصفح أو غيّرت جوالك يضيع. اربطه الحين.':'✅ حسابك مربوط ومحفوظ، تقدر تدخل عليه من أي جهاز.'}</div>`;
 const row=(ic,t,v,btn)=>`<div class="accr"><span>${ic} ${t}</span>${v?`<b>${escA(v)}</b>`:btn}</div>`;
 const form=accMode?`<div class="gnew"><b>${accMode==='link'?'ربط بإيميل وكلمة سر':accMode==='login'?'دخول بحساب إيميل':'نسيت كلمة السر'}</b>
  <input id="accE" type="email" placeholder="الإيميل" autocomplete="email" dir="ltr">${accMode!=='reset'?'<input id="accP" type="password" placeholder="كلمة السر (٦ حروف أو أكثر)" autocomplete="'+(accMode==='link'?'new-password':'current-password')+'" dir="ltr">':''}
  <div class="gnb"><button class="abt" data-acx="go">${accMode==='link'?'ربط ✓':accMode==='login'?'دخول':'أرسل الرابط'}</button><button class="abt gr" data-acx="no">إلغاء</button></div>
  ${accMode==='login'?'<button class="accl" data-acm="reset">نسيت كلمة السر؟</button>':''}</div>`:'';
 W.innerHTML=`<div class="abox gbox" role="dialog" aria-label="حسابي"><div class="ahead"><span class="gsp"></span><b>🔐 حسابي</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">
 ${st}
 ${I.ok?`<div class="gsec"><h5>ربط الحساب</h5>
  ${row('<b class="gg">G</b>','قوقل',I.google?(I.gmail||'مربوط ✓'):'','<button class="abt" data-acg="link">ربط</button>')}
  ${row('✉️','الإيميل',I.email,'<button class="abt" data-acm="link">ربط</button>')}</div>
 <div class="gsec"><h5>رقم حسابك</h5><div class="accr"><b dir="ltr" style="font-size:11px;word-break:break-all">${escA(I.uid||'')}</b><button class="abt" data-acu="1">نسخ</button></div></div>
 <div class="gsec"><h5>عندك حساب ثاني؟</h5><p class="accn">ادخل على حسابك المحفوظ (من جوال ثاني مثلاً). ${I.anon?'⚠️ الحساب الحالي غير المربوط بيضيع.':''}</p>
  <div class="gnb"><button class="abt" data-acg="login"><b class="gg">G</b> دخول بقوقل</button><button class="abt" data-acm="login">✉️ دخول بالإيميل</button></div></div>
`:''}
 ${form}
 </div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=closeWin;
 const run=async(f,okFn)=>{try{const m=await f();if(m)G.toast(m);accMode='';acctWin()}catch(e){G.toast(e.message||'صار خطأ')}};
 W.querySelectorAll('[data-acu]').forEach(b=>b.onclick=()=>{const t=I.uid||'';(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>G.toast('انتسخ رقم حسابك ✓')).catch(()=>{prompt('انسخ رقم حسابك:',t)})});
 W.querySelectorAll('[data-acm]').forEach(b=>b.onclick=()=>{accMode=b.dataset.acm;acctWin();const i=$('accE');if(i)i.focus()});
 W.querySelectorAll('[data-acg]').forEach(b=>b.onclick=()=>{save();if(b.dataset.acg==='link')run(()=>CS.linkGoogle());else{if(I.anon&&!confirm('الحساب الحالي غير مربوط وبيضيع. متأكد؟'))return;run(()=>CS.loginGoogle())}});
 W.querySelectorAll('[data-acx]').forEach(b=>b.onclick=()=>{if(b.dataset.acx==='no'){accMode='';acctWin();return}
  const e=($('accE')||{}).value||'',p=($('accP')||{}).value||'';if(!e.trim()){G.toast('اكتب الإيميل');return}
  if(accMode==='reset'){run(()=>CS.resetPw(e));return}
  if(p.length<6){G.toast('كلمة السر لازم ٦ حروف أو أكثر');return}
  save();if(accMode==='link')run(()=>CS.linkEmail(e,p));else{if(I.anon&&!confirm('الحساب الحالي غير مربوط وبيضيع. متأكد؟'))return;run(()=>CS.loginEmail(e,p))}})}
/* ===== الشخصيات (أكثر من مدينة) ===== */
const CHR_MAX=3;let chNew=0;
function chMeta(){let m;try{m=JSON.parse(localStorage.getItem('sahra_ch')||'null')}catch(e){}if(!m||!m.list)m={act:0,list:[],t:0};
 const me={nm:S.name,civ:civ.id,pw:power()},o=m.list[m.act]||{};
 if(o.nm!==me.nm||o.civ!==me.civ||Math.abs((o.pw|0)-me.pw)>Math.max(1000,me.pw*.01)||o.nw){m.list[m.act]=me;try{localStorage.setItem('sahra_ch',JSON.stringify(m))}catch(e){}}
 return m}
function chHtml(){const m=chMeta();let h=m.list.map((c,i)=>c?`<div class="gch1 ${i===m.act?'':'oth'}" ${i===m.act?'':`data-ch="${i}" role="button"`}><div class="ghex sm"><div class="ghi">${c.civ?`<img src="lf_${HX(c.civ)}.webp" alt="">`:'<div class="hsil">؟</div>'}</div></div><div class="gid"><b>${escA(c.nm||'شخصية جديدة')}</b><span>القوة: ${fmt(c.pw|0)}</span></div>${i===m.act?'<i>الحالية</i>':'<em class="gsw">تبديل ⇄</em>'}</div>`:'').join('');
 if(m.list.length<CHR_MAX){h+=chNew?`<div class="gnew"><b>شخصية جديدة</b><p>تبدأ مدينة ثانية من الصفر. مدينتك الحالية تبقى محفوظة وترجع لها متى ما تبي.</p><input id="chNm" maxlength="16" placeholder="اسم الحاكم الجديد" autocomplete="off"><div class="gnb"><button class="abt" data-cha="ok">ابدأ ✓</button><button class="abt gr" data-cha="no">إلغاء</button></div></div>`
  :`<button class="gadd" data-cha="new"><span>＋</span>شخصية جديدة <small>(${m.list.length}/${CHR_MAX})</small></button>`}
 return h}
function chBind(){const W=$('cwin'),re=()=>{const sc=W.querySelector('.ain').scrollTop;setWin();W.querySelector('.ain').scrollTop=sc};
 W.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{if(!window.CloudSave)return;save();G.toast('جاري التبديل…');CloudSave.switchTo(+b.dataset.ch,{nm:S.name,civ:civ.id,pw:power()})});
 W.querySelectorAll('[data-cha]').forEach(b=>b.onclick=()=>{const a=b.dataset.cha;
  if(a==='new'){chNew=1;re();const i=$('chNm');if(i)i.focus();return}
  if(a==='no'){chNew=0;re();return}
  if(a==='ok'){if(!window.CloudSave)return;const v=($('chNm').value||'').trim().slice(0,16);if(v&&!b._ok){if(v.length<2)return G.toast('اكتب اسم من حرفين أو أكثر');nameOk('names',v).then(ok=>{if(ok){b._ok=1;b.click()}});return}try{if(v)localStorage.setItem('sahra_nm',v)}catch(e){}save();chNew=0;const m=chMeta();G.toast('جاري تجهيز الشخصية الجديدة…');CloudSave.switchTo(m.list.length,{nm:S.name,civ:civ.id,pw:power()})}})}
window.__ct={selB:id=>{sel=id==='wall'?'wall':S.blds.find(x=>x.id==id);drawBlds()},act:a=>act(a),S:()=>S,fns:{govWin,troopWin,healWin,bagWin,heroesWin,vipWin,skinWin,allyWin,acadWin,questWin,chestWin,shieldWin,buildMenu,trainWin,upWin,gearWin,tmWin,bon,power,heroStat}};
/* ===== لوحة المطوّر 👑 (تطلع لحساب المطوّر بس، والسيرفر يرفض أوامرها من أي حساب ثاني) ===== */
const isDev=()=>!!(window.CloudSave&&CloudSave.isAdm&&CloudSave.isAdm());
const dnm=n=>escA(n)+(isDev()&&S&&S.dvB!==0?' 👑':'');
let GCFG={};
/* الألقاب (مثل رايز): تعزيز أو عقوبة يحطها المطوّر على أي لاعب */
const TTL={
 vz:{nm:'الوزير',good:1,ef:{g_food:.1,g_wood:.1,g_stone:.1,g_gold:.1,prod_food:.1,prod_wood:.1,prod_stone:.1,prod_gold:.1},ds:'الجمع والإنتاج +١٠٪'},
 qa:{nm:'قائد الجيش',good:1,ef:{all:.05,army:.1},ds:'قوة الجيش +٥٪ · سعة التدريب +١٠٪'},
 mh:{nm:'المهندس',good:1,ef:{build:.1,res:.1},ds:'سرعة البناء والبحث +١٠٪'},
 tb:{nm:'الطبيب',good:1,ef:{heal:.2,trs:.1},ds:'سرعة العلاج +٢٠٪ · التدريب +١٠٪'},
 kh:{nm:'الخائن',good:0,ef:{all:-.1,g_food:-.2,g_wood:-.2,g_stone:-.2,g_gold:-.2},ds:'قوة الجيش −١٠٪ · الجمع −٢٠٪'},
 mt:{nm:'المتسوّل',good:0,ef:{prod_food:-.2,prod_wood:-.2,prod_stone:-.2,prod_gold:-.2,build:-.1},ds:'الإنتاج −٢٠٪ · البناء أبطأ ١٠٪'}};
function ttlAct(){const t=S&&S.ttl;return t&&TTL[t.k]&&(!t.until||t.until>Date.now())?t:null}
function ttlB(ef){const t=ttlAct();return t?(TTL[t.k].ef[ef]||0):0}
function mulB(ef){const m=GCFG.mul;if(!m||!(m.until>Date.now()))return 0;
 if(/^g_/.test(ef)&&m.gat>1)return m.gat-1;if(ef==='build'&&m.bld>1)return 1-1/m.bld;if(ef==='trs'&&m.trn>1)return 1-1/m.trn;return 0}
/* الأشياء اللي تنرسل بالبريد: جواهر، موارد، عناصر، جنود (tr_نوع_مستوى)، شارات قادة (hs_قائد) */
function dvGive(R){for(const r in R){const v=+R[r]||0;if(!v)continue;let m;
  if((m=/^tr_(inf|arc|cav|sie)_(\d)$/.exec(r))){syncTiers();S.troops[m[1]]=(S.troops[m[1]]||0)+v;S.tiers[m[1]][+m[2]]+=v}
  else if((m=/^cs_(\w+)$/.exec(r)))skGive(m[1],0);
  else if((m=/^hs_(\w+)$/.exec(r))){S.hsh=S.hsh||{};S.hsh[m[1]]=(S.hsh[m[1]]||0)+v}
  else if(r==='gem')S.gems+=v;else if(/^(food|wood|stone|gold)$/.test(r))S.res[r]=(S.res[r]||0)+v;else itAdd(r,v)}}
const DVNM=r=>{let m;if((m=/^cs_(\w+)$/.exec(r)))return (SKINS.find(k=>k.id===m[1])||{nm:'قلعة'}).nm;if(r==='gem')return 'جواهر';if(RNM[r])return RNM[r];if((m=/^tr_(\w+)_(\d)$/.exec(r)))return UNITS[m[1]].nm+' '+RMN[+m[2]];if((m=/^hs_(\w+)$/.exec(r)))return 'شارات '+(HEROES[m[1]]||{}).nm;return itNm(r)};
const attTxt=R=>Object.entries(R||{}).map(([r,v])=>DVNM(r)+' ×'+fmt(v)).join('، ');
/* البريد اللي يوصل من السيرفر (رسائل المطوّر وأوامره) */
function dvInbox(d){if(!S||!d)return false;
 if(d.cmd==='res'&&d.r){S.inc=S.inc||[];S.inc.push({r:d.r,from:String(d.from||'حاكم').slice(0,20),arr:+d.arr||Date.now()});save();return true}
 if(d.cmd==='hit'){pvHit(d);return true}
 if(d.cmd==='inc'){if(+d.arr>Date.now()-6e4&&Date.now()-(+d.at||0)<36e5){S.incA=(S.incA||[]).filter(q=>q.arr>Date.now()-6e4);S.incA.push({nm:String(d.nm||'').slice(0,20),al:String(d.al||'').slice(0,6),arr:+d.arr});save();G.toast('⚠️ '+S.incA.at(-1).nm+' طالع يهاجم مدينتك!')}return true}
 if(d.cmd==='reset'){try{for(const k of Object.keys(localStorage))if(/^sahra_(civ|city|map|ch|x\d)/.test(k))localStorage.removeItem(k)}catch(e){}setTimeout(()=>location.reload(),400);return true}
 if(d.cmd==='shield'){S.shield=d.h>0?Date.now()+d.h*36e5:0;try{shUI()}catch(e){}mlAdd('sys',d.h>0?'🛡️ وصلك درع سلام':'🛡️ انشال درعك',d.h>0?`حطّ لك المطوّر درع سلام لمدة ${d.h} ساعة.`:'المطوّر شال درع السلام عن مدينتك.',null,0,'المطوّر');save();return true}
 if(d.cmd==='title'){if(d.k&&TTL[d.k]){S.ttl={k:d.k,until:d.until||0};mlAdd('sys',(TTL[d.k].good?'👑 حصلت على لقب ':'⚠️ انحط عليك لقب ')+TTL[d.k].nm,TTL[d.k].ds+(d.until?' · ينتهي '+new Date(d.until).toLocaleDateString('ar-SA'):''),null,0,'الملك')}else{S.ttl=null;mlAdd('sys','انشال لقبك','المطوّر شال لقبك.',null,0,'الملك')}save();return true}
 if(d.cmd==='rename'&&d.nm){const o=S.name;S.name=String(d.nm).slice(0,16);mlAdd('sys','✏️ تغيّر اسمك','المطوّر غيّر اسمك من «'+o+'» إلى «'+S.name+'».',null,0,'المطوّر');save();hud();return true}
 if(d.cmd==='ban')return true;
 mlAdd(d.c||'sys',String(d.t||'رسالة').slice(0,60),String(d.b||'').slice(0,600),d.att&&Object.keys(d.att).length?d.att:null,0,d.from||'المطوّر');return true}
/* ===== ٣٠ ديسمبر: لاعب ثاني هاجم مدينتي — النتيجة محسوبة بالسيرفر وتوصل هنا ===== */
function pvHurt(T,f,away){/* f من الجنود ينجرحون: المستشفى أول، والزايد عن سعته يموت */const w={},dead={};let room=Math.max(0,hosCap()-woundTot());S.wounded=S.wounded||{};for(const u in T){const n=Math.min(T[u],Math.round(T[u]*f));if(!n)continue;const h=Math.min(n,room);room-=h;wAdd(u,h,((away?S.awayT:S.tiers)||{})[u]);w[u]=h;dead[u]=n-h}return {w,dead}}
function pvHit(d){if((+d.t||0)<=(+S.hitAt||0))return;S.hitAt=+d.t;syncTiers();const f=Math.max(0,Math.min(.1,+d.f||0)),T={...S.troops},H=pvHurt(T,f),lost={};
 for(const u in T){const n=(H.w[u]||0)+(H.dead[u]||0);if(!n)continue;S.troops[u]-=n;const a=S.tiers[u];let left=n;const sum=a.reduce((x,y)=>x+y,0)||1;for(let i=0;i<5;i++){const q=Math.min(a[i],Math.floor(n*a[i]/sum));a[i]-=q;left-=q}for(let i=0;i<5&&left>0;i++){const q=Math.min(a[i],left);a[i]-=q;left-=q}}
 for(const r of ['food','wood','stone','gold']){const v=Math.min(S.res[r]||0,Math.max(0,Math.floor(+((d.r||{})[r])||0)));if(v){S.res[r]-=v;lost[r]=v}}
 S.bu=+d.bu||0;S.incA=(S.incA||[]).filter(q=>q.arr>Date.now()+4000&&q.nm!==d.by);stA('dead',Object.values(H.dead).reduce((a,b)=>a+b,0));
 S.reports.unshift({kind:'dhit',win:!d.win,by:String(d.by||'حاكم').slice(0,20),tg:String(d.tg||'').slice(0,6),x:+d.x||0,y:+d.y||0,ap:+d.ap||0,bp:+d.dp||0,loot:lost,wounded:H.w,dead:H.dead,rn:d.rn|0,bu:S.bu,at:+d.at||Date.now(),read:false});S.reports=S.reports.slice(0,30);hud();save();mlBadge();
 G.toast(d.win?`💀 ${d.by} هاجم مدينتك وفاز، التقرير بالبريد`:`🛡️ مدينتك صدّت هجوم ${d.by}`);if(window.WMap&&WMap.nd)WMap.nd();if(d.win)setTimeout(()=>pvState(),1500)}
let PVS=null;
async function pvState(){try{PVS=await WMap.pvp('st');PVS.at=Date.now();S.bu=PVS.bu;if(PVS.mv){S.bu=0;G.toast('🔥 احترقت متانة مدينتك وانتقلت لمكان ثاني بالخريطة');mlAdd('sys','🔥 انتقلت مدينتك','متانة المدينة وصلت صفر من الحريق، فانتقلت لمكان عشوائي. الحريق انطفى والمتانة رجعت كاملة.',null,0,'النظام');WMap.rehome()}save()}catch(e){PVS=PVS||{err:1}}return PVS}
async function rfBack(u){const q=S.rfo&&S.rfo[u];if(!q)return;try{const r=await WMap.pvp('rback',{to:u}),H=pvHurt(q.T,Math.max(0,Math.min(1,1-(+r.k||0))),1);syncTiers();for(const t in q.T){const back=q.T[t]-(H.w[t]||0)-(H.dead[t]||0);awayBack(t,back,true);awayBack(t,q.T[t]-back,false);S.troops[t]=(S.troops[t]||0)+back;if(S.away)S.away[t]=Math.max(0,(S.away[t]||0)-q.T[t])}if(S.away&&!Object.values(S.away).some(v=>v>0))S.away=null;delete S.rfo[u];hud();save();G.toast('رجع تعزيزك من '+q.nm)}catch(e){G.toast(WMap.pvErr(e))}}
/* قسم «حالة الدفاع» بنافذة درع السلام */
function defHtml(){const s=PVS,sto=(S.blds.find(b=>b.t==='sto')||{lv:0}).lv,B=(S.bu||0)>Date.now(),O=Object.entries(S.rfo||{}),row=(a,b)=>`<div class="mrow" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:7px 0"><span>${a}</span><b>${b}</b></div>`;
 return `<h5 style="margin:14px 0 4px">حالة الدفاع</h5>`+row('زيادة الدفاع من القاعة',th()+'٪')+row('المستودع يحمي من كل مورد',fmt(10000*sto*sto))
 +(s&&s.mx?row('متانة المدينة',Math.round(100*s.du/s.mx)+'٪'):'')+row('الحريق',B?`<span style="color:#ff9d5c">🔥 باقي <i dir="ltr" style="font-style:normal">${shFmt(S.bu-Date.now())}</i></span>`:'ما فيه')
 +(B||s&&s.mx&&s.du<s.mx?`<div style="display:flex;gap:8px;margin:8px 0">${B?`<button class="abt" data-pv="douse" style="flex:1">إطفاء <img src="i_gem.webp" alt="" style="width:18px;height:18px;vertical-align:-4px"> 100</button>`:''}<button class="abt" style="flex:1" data-pv="fix">إصلاح ٢٥٪ مجاناً</button></div>`:'')
 +(s&&s.rf&&s.rf.length?`<p class="desc">تعزيزات عندك: ${s.rf.map(q=>escA(q.nm)+' ('+fmt(q.n)+')').join('، ')}</p>`:'')
 +O.map(([u,q])=>row('تعزيزك عند '+escA(q.nm)+' ('+fmt(Object.values(q.T).reduce((a,b)=>a+b,0))+')',`<button class="abt" data-pvr="${u}">رجّعه</button>`)).join('')}
function defBind(){const E=$('pvdef');if(!E)return;E.innerHTML=defHtml();
 E.querySelectorAll('[data-pvr]').forEach(b=>b.onclick=async()=>{b.disabled=true;await rfBack(b.dataset.pvr);defBind()});
 E.querySelectorAll('[data-pv]').forEach(b=>b.onclick=async()=>{const k=b.dataset.pv;if(k==='douse'&&S.gems<100)return G.toast('جواهرك ما تكفي');b.disabled=true;try{const r=await WMap.pvp(k);if(k==='douse'){S.gems-=100}PVS={...PVS,...r};S.bu=r.bu||0;hud();save();if(r.mv)WMap.rehome();G.toast(k==='douse'?'انطفى الحريق':'انصلح جزء من المتانة')}catch(e){G.toast(WMap.pvErr(e))}defBind()})}
/* الإعدادات العامة: بريد للكل، شريط الإعلان، المضاعفة */
function dvCfg(c){const lk0=GCFG.lkh,lo0=!!GCFG.lkoff;GCFG=c||{};if(!S)return;const lo=lo0!==!!GCFG.lkoff;if((lk0!==GCFG.lkh||lo)&&evTab==='luck'&&!lkBusy&&$('lkw')&&(lo||!document.querySelector('.lkov')))evWin();else if(lo&&!lkBusy&&$('cwin').querySelector('.evtabs'))evWin();if(lo)evBadge();
 S.bcs=S.bcs||[];let n=0;for(const m of (GCFG.bc||[])){if(!m||S.bcs.includes(m.id)||Date.now()-m.at>14*864e5)continue;S.bcs.push(m.id);mlAdd('sys',m.t,m.b,m.att&&Object.keys(m.att).length?m.att:null,1,m.from||'المطوّر');n++}
 if(S.bcs.length>60)S.bcs=S.bcs.slice(-60);if(n){mlBadge();save()}
 tickUI()}
function tickUI(){let e=$('dvtick');const t=GCFG.tick;const on=t&&t.msg&&(!t.until||t.until>Date.now());
 if(!on){if(e)e.remove();return}
 if(!e){e=document.createElement('div');e.id='dvtick';e.innerHTML='<span></span>';document.body.appendChild(e)}
 const sp=e.firstChild;if(sp.textContent!==t.msg){sp.textContent='📢 '+t.msg;sp.style.animationDuration=Math.max(12,t.msg.length*.35)+'s'}}
setInterval(()=>{try{tickUI()}catch(e){}},60e3);
/* الملف العام اللي يشوفه المطوّر */
function dvPub(){if(!S)return null;const away=S.away||{};let tr=0;for(const u in S.troops)tr+=(S.troops[u]|0)+(away[u]|0);
 return {nm:S.name,civ:civ.id,pw:power(),th:th(),gm:Math.round(S.gems),tr,rs:Math.round(['food','wood','stone','gold'].reduce((a,r)=>a+(S.res[r]||0),0)),al:S.ally?(S.ally.tg||''):'',an:S.ally?(S.ally.nm||''):'',vip:vipLv(),kp:(S.st&&S.st.kp)|0,ttl:ttlAct()?S.ttl.k:'',sh:S.shield>Date.now()?Math.round(S.shield):0,sk:skinOn()?S.skin.use:'',av:S.av||'',frm:myFr(),tro:trCode()}}
/* فحص الأسماء قبل الحفظ (الاسم ما يتكرر) */
async function nameOk(coll,v,old){if(!window.CloudSave||!CloudSave.claim)return true;G.toast('جاري التأكد من الاسم…');const ok=await CloudSave.claim(coll,v,old);if(!ok)G.toast('❌ «'+v+'» مستخدم، اختر غيره');return ok}
function nameLive(inp,coll){if(!inp||!window.CloudSave)return;let tm=0,lab=document.createElement('small');lab.className='nmchk';inp.after(lab);
 inp.addEventListener('input',()=>{clearTimeout(tm);const v=inp.value.trim();if(v.length<2){lab.textContent='';return}lab.textContent='…';lab.className='nmchk';
  tm=setTimeout(async()=>{const f=await CloudSave.isFree(coll,v);if(inp.value.trim()!==v)return;lab.textContent=f?'✅ متاح':'❌ الاسم مستخدم';lab.className='nmchk '+(f?'ok':'no')},450)})}

/* ===== النافذة ===== */
let dvTab='me',dvP=null,dvList=null,dvQ='';
/* ٢٤ ديسمبر (طلبه): اللوحة صارت شاشة رئيسية بمربعات، وكل مربع يفتح صفحة لحالها. [المفتاح، الاسم، الصورة، الشرح، التبويب، الأقسام اللي تطلع] */
const DVG=[['اللاعبين والتواصل',[['pl','اللاعبين','ic_mem.webp','بحث، هدايا، حظر','pl'],['ml','بريد للكل','bt_mail.webp','رسالة مع جوايز','cm','بريد'],['tk','شريط إعلان','al_flag.webp','كلام فوق الشاشة','cm','شريط']]],
 ['القلاع والمتجر',[['cs','خزنة القلاع','CAS','للبيع أو للأحداث','cs'],['ce','أحداث القلاع','bt_event.webp','نزّل قلعة بحدث','ce'],['of','عروض المتجر','bt_shop.webp','باقات بالريال','of']]],
 ['اللعبة',[['cd','أكواد الهدايا','ch_g.webp','سوّ كود جديد','gm','أكواد'],['mu','مضاعفة للكل','ic_wheat.webp','جمع وبناء وتدريب','gm','مضاعفة'],['mt','الصيانة','bt_build.webp','قفل وفتح اللعبة','gm','صيانة']]],
 ['حسابي أنا',[['m1','موارد وجيش','i_gem.webp','جواهر وجنود وعناصر','me','موارد|تسريع|جيش|عناصر'],['m2','القادة والمباني','bt_hero.webp','مستويات و VIP','me','القادة|المباني|VIP'],['m3','إعداداتي','al_set.webp','الاسم والنقل والأوضاع','me','تغيير|نقل|أوضاع']]]];
const DVA=DVG.flatMap(g=>g[1]);let dvPg='home',dvCs=null;
const dvItems=()=>{const L=['gkey','book'];for(const [k] of SPKD)for(const m of [1,5,15,60,180,480,1440,4320,10080])if(itInfo('sp_'+k+m))L.push('sp_'+k+m);for(const r in RPA)RPA[r].forEach((_,i)=>L.push('rp_'+r+i));for(const k in BST)L.push(k);return L};
const opt=(L,sel)=>L.map(([v,t])=>`<option value="${v}" ${v==sel?'selected':''}>${t}</option>`).join('');
const dvLog=(a,x)=>{try{CloudSave.adm.log(a,x)}catch(e){}};
const ago2=t=>{if(!t)return '—';const m=Math.floor((Date.now()-t)/6e4);return m<1?'الحين':m<60?m+' د':m<1440?Math.floor(m/60)+' س':Math.floor(m/1440)+' يوم'};
/* الأشياء اللي تقدر ترسلها لأي لاعب */
const dvSendL=()=>[['gem','💎 جواهر'],['food','طعام'],['wood','خشب'],['stone','حجر'],['gold','ذهب'],...['inf','arc','cav','sie'].flatMap(u=>[0,1,2,3,4].map(t=>['tr_'+u+'_'+t,UNITS[u].nm+' '+RMN[t]])),...Object.keys(HEROES).map(k=>['hs_'+k,'شارات '+HEROES[k].nm]),...SKINS.map(k=>['cs_'+k.id,'🏰 '+k.nm+' (دائمة)']),...dvItems().map(id=>[id,itNm(id)])];
let dvAtt={};
function dvAttHtml(){return `<div class="dvrow"><select id="dvAk">${opt(dvSendL(),'gem')}</select><input id="dvAn" type="number" inputmode="numeric" placeholder="الكمية" value="1000"><button class="abt" data-dv="attAdd">＋ أضف</button></div>
 <div class="dvatt">${Object.keys(dvAtt).length?Object.entries(dvAtt).map(([k,v])=>`<span>${escA(DVNM(k))} ×${fmt(v)} <button data-dv="attDel" data-k="${k}">✕</button></span>`).join(''):'<small>ما فيه مرفقات</small>'}</div>`}
async function dvLoadList(force){if(dvList&&!force)return dvList;try{dvList=await CloudSave.adm.list()}catch(e){dvList=[];G.toast('ما قدرت أجيب اللاعبين: '+(e.code||e.message))}return dvList}
function dvFlag(p){const h=p.h||[];const f=[];for(let i=1;i<h.length;i++){const a=h[i-1],b=h[i],hr=Math.max(.5,(b.t-a.t)/36e5);
  if(b.gm-a.gm>50000*hr)f.push(`جواهر +${fmt(b.gm-a.gm)} خلال ${ago2(a.t).replace('الحين','دقايق')}`);
  if(a.pw>1000&&b.pw>a.pw*2.5)f.push(`القوة ×${(b.pw/a.pw).toFixed(1)}`);
  if(b.tr-a.tr>2e6*hr)f.push(`جيش +${fmt(b.tr-a.tr)}`)}return f.slice(-4)}

async function devWin(tab){if(!isDev())return;if(tab){dvPg=tab;dvP=null;dvCs=null;dvAtt={}}const PG=DVA.find(x=>x[0]===dvPg);dvTab=PG?PG[4]:dvPg;const W=$('cwin'),sc0=!tab&&W.querySelector('.dvbox .ain'),scT=sc0?sc0.scrollTop:0;const me=CloudSave.uid();
 let body='';
 if(dvTab==='home'){const L=await dvLoadList(),now=Date.now(),day=new Date();day.setHours(0,0,0,0);const C=CloudSave.cfg()||{},mt=C.maint&&C.maint.on,mu=C.mul&&C.mul.until>now,sus=L.filter(p=>dvFlag(p).length).length;
  const on={mt:mt?'مقفلة':'',mu:mu?'شغّالة':'',tk:C.tick&&C.tick.msg&&(!C.tick.until||C.tick.until>now)?'شغّال':'',ce:casEv().length||'',of:(C.offers||[]).filter(o=>!o.off&&o.until>now).length||'',pl:sus?'🚨 '+sus:''};
  body=`<div class="dvhs"><span><b>${fmt(L.filter(p=>now-(p.at||0)<10*6e4).length)}</b>يلعبون الحين</span><span><b>${fmt(L.filter(p=>(p.at||0)>=day.getTime()).length)}</b>دخلوا اليوم</span><span><b>${fmt(L.filter(p=>(p.c||0)>=day.getTime()).length)}</b>جدد اليوم</span><span><b>${fmt(L.length)}</b>كل اللاعبين</span></div>
  ${mt?'<div class="accs bad">⛔ اللعبة مقفلة على اللاعبين الحين</div>':''}`+DVG.map(([t,X])=>`<h4 class="dvgt">${t}</h4><div class="dvgr">${X.map(x=>`<button data-dt="${x[0]}"><img src="${x[2]==='CAS'?skImg('conq'):x[2]}" alt=""><b>${x[1]}</b><small>${x[3]}</small>${on[x[0]]?`<i>${on[x[0]]}</i>`:''}</button>`).join('')}</div>`).join('')+`<button class="abt big" data-dt="lg">📜 سجل كل اللي سويته</button>`}
 else if(dvTab==='cs'){const M={sale:'للبيع',ev:'بحدث','':'بالخزنة'},st=k=>casEv().find(e=>e.sk===k.id)?'ev':skMode(k);
  if(dvCs){const k=SKINS.find(x=>x.id===dvCs),m=skMode(k)==='sale';
   body=`<div class="gsec dvcs"><img src="${skImg(k.id)}" alt=""><div><b>${k.nm}</b><small>${k.tx}</small><span class="dvm ${st(k)||'vl'}">${M[st(k)]}</span>${k.ach?`<small>🎖️ وتنفتح بعد بإنجاز: ${k.ach==='vip10'?'VIP 10':'القاعة مستوى ٢٥'}</small>`:''}</div></div>
   <div class="gsec"><h5>🛒 البيع بالجواهر</h5><div class="dvrow"><label>سعر ٣٠ يوم<input id="dvK3" type="number" inputmode="numeric" value="${skP(k,'p30')}"></label><label>سعر دائم<input id="dvKp" type="number" inputmode="numeric" value="${skP(k,'pp')}"></label></div>
    <button class="abt big gr" data-dv="ksale">${m?'احفظ السعر':'نزّلها للبيع بالمتجر'}</button>${m?'<button class="abt big rd" data-dv="kvault">شيلها من البيع ورجّعها للخزنة</button>':''}</div>
   <div class="gsec"><h5>🏆 نزّلها بحدث</h5><button class="abt big" data-dv="kev">سوّ حدث لهالقلعة</button></div>
   <div class="gsec"><h5>🎁 أرسلها هدية للاعب</h5><div class="dvrow"><input id="dvKn" placeholder="اسم اللاعب"><button class="abt gr" data-dv="kgift">أرسل</button></div></div>
   <small class="anote">اللي اشتراها أو كسبها قبل تبقى عنده حتى لو رجّعتها للخزنة.</small>`}
  else body=`<p class="anote">اضغط أي قلعة وحدد: للبيع، أو بحدث، أو تبقى بالخزنة وما يشوفها اللاعبين.</p>`+['sale','ev',''].map(g=>{const X=SKINS.filter(k=>st(k)===g);return `<h4 class="dvgt">${{sale:'🛒 للبيع بالجواهر',ev:'🏆 نازلة بحدث الحين','':'🔒 بالخزنة'}[g]} (${X.length})</h4>${X.length?`<div class="dvgr">${X.map(k=>`<button data-dv="kop" data-k="${k.id}"><img src="${skImg(k.id)}" alt="" loading="lazy"><b>${k.nm}</b><small>${g==='sale'?fmt(skP(k,'p30'))+' / '+fmt(skP(k,'pp')):k.ach?'إنجاز':k.ty}</small></button>`).join('')}</div>`:'<p class="anote">ما فيه</p>'}`}).join('')}
 else if(dvTab==='ce'){const now=Date.now(),L=(GCFG.casev||[]).slice().sort((a,b)=>b.at-a.at);
  body=`<div class="gsec"><h5>🏆 حدث جديد</h5><div class="dvrow"><label>القلعة<select id="dvE1">${opt(SKINS.map(k=>[k.id,k.nm]),dvCs||'')}</select></label></div><input id="dvE2" class="shin" maxlength="30" placeholder="اسم الحدث، مثلاً: ليلة القلاع">
   <div class="dvrow"><label>كيف يكسبها اللاعب<select id="dvE3">${opt([['barb','يهزم البرابرة'],['gat','يجمع الموارد'],['war','يدرّب ويبني'],['login','يسجّل دخوله كل يوم']],'barb')}</select></label><label>كم نقطة<input id="dvE4" type="number" inputmode="numeric" value="100"></label></div><small class="anote" id="dvEh"></small>
   <div class="dvrow"><label>مدة الحدث<select id="dvE5">${opt([[1,'يوم'],[3,'٣ أيام'],[7,'أسبوع'],[14,'أسبوعين'],[30,'شهر']],7)}</select></label><label>القلعة تبقى عنده<select id="dvE6">${opt([[0,'دائمة'],[7,'أسبوع'],[30,'٣٠ يوم']],0)}</select></label></div>
   <button class="abt big gr" data-dv="emk">نزّل الحدث الحين</button></div>
  <div class="gsec"><h5>فعالية الحظ</h5><div class="accr dvev"><img src="lk_icon.webp?v=1" alt=""><span><b>فعالية الحظ</b><small>${lkOn()?'✅ مفتوحة للاعبين':'🔒 مقفلة، ما يشوفها إلا أنت'}</small></span><button class="abt ${lkOn()?'rd':'gr'}" data-dv="lktg">${lkOn()?'اقفلها':'افتحها'}</button></div></div>
  <div class="gsec"><h5>أحداثك</h5>${L.map(e=>{const k=SKINS.find(x=>x.id===e.sk),on=!e.off&&e.until>now;return k?`<div class="accr dvev"><img src="${skImg(k.id)}" alt=""><span><b>${escA(e.nm)}</b><small>${k.nm} · ${CST[e.t][0]} · ${fmt(e.g)} نقطة</small><small>${on?'✅ شغّال · باقي '+bttl(e.until-now):'⏸️ انتهى'}</small></span>${on?`<button class="abt rd" data-dv="eoff" data-k="${e.id}">وقّف</button>`:`<button class="abt rd" data-dv="edel" data-k="${e.id}">حذف</button>`}</div>`:''}).join('')||'<p class="anote">ما فيه أحداث للحين</p>'}</div>`}
 else if(dvTab==='me'){const bl=[...new Set(S.blds.map(b=>b.t))].filter(k=>T[k]&&!/^d_/.test(k)&&k!=='road'&&k!=='palm').map(k=>[k,T[k].nm]);bl.unshift(['all','كل المباني']);
  body=`<div class="gsec"><h5>💎 موارد وجواهر</h5><div class="dvrow"><select id="dvR">${opt([['gem','جواهر'],['food','طعام'],['wood','خشب'],['stone','حجر'],['gold','ذهب'],['allr','كل الموارد']],'gem')}</select><input id="dvRn" type="number" inputmode="numeric" value="1000000"><button class="abt" data-dv="res">أضف</button></div></div>
  <div class="gsec"><h5>⚡ تسريع فوري</h5><button class="abt big" data-dv="fin">خلّص كل البناء والتدريب والبحث والعلاج الحين (${S.jobs.length})</button></div>
  <div class="gsec"><h5>🦸 القادة</h5><div class="gnb"><button class="abt" data-dv="hAll">افتح كل القادة</button><button class="abt" data-dv="hMax">كل قادتي ★٥ وأعلى مستوى</button></div>
   <div class="dvrow"><select id="dvH">${opt(Object.keys(HEROES).map(k=>[k,HEROES[k].nm]),civ.id)}</select><select id="dvHs">${opt([1,2,3,4,5].map(n=>[n,'★'+n]),5)}</select><button class="abt" data-dv="hOne">طبّق</button></div></div>
  <div class="gsec"><h5>⚔️ جيش فوري</h5><div class="dvrow"><select id="dvU">${opt(U4N,'inf')}</select><select id="dvUt">${opt(RMN.map((r,i)=>[i,r]),4)}</select><input id="dvUn" type="number" inputmode="numeric" value="100000"><button class="abt" data-dv="tr">أضف</button></div></div>
  <div class="gsec"><h5>🎒 عناصر الحقيبة</h5><div class="dvrow"><select id="dvI">${opt(dvItems().map(id=>[id,itNm(id)]),'gkey')}</select><input id="dvIn" type="number" inputmode="numeric" value="10"><button class="abt" data-dv="it">أضف</button></div></div>
  <div class="gsec"><h5>🏰 المباني</h5><div class="dvrow"><select id="dvB">${opt(bl,'all')}</select><select id="dvBl">${opt(Array.from({length:MAXLV},(_,i)=>[i+1,'مستوى '+(i+1)]),MAXLV)}</select><button class="abt" data-dv="bld">طبّق</button></div></div>
  <div class="gsec"><h5>👑 VIP</h5><div class="dvrow"><select id="dvV">${opt(Array.from({length:VIPMAX},(_,i)=>[i+1,'VIP '+(i+1)]),vipLv())}</select><button class="abt" data-dv="vip">طبّق</button></div></div>
  <div class="gsec"><h5>✏️ تغيير مجاني</h5><div class="dvrow"><input id="dvNm" maxlength="16" placeholder="اسمك الجديد" value=""><button class="abt" data-dv="nm">غيّر الاسم</button></div>
</div>
  <div class="gsec"><h5>🗺️ نقل المدينة</h5><div class="dvrow"><input id="dvX" type="number" inputmode="numeric" placeholder="X (١٥٠–٣٢٠)"><input id="dvY" type="number" inputmode="numeric" placeholder="Y (٢٦٠–٤٣٠)"><button class="abt" data-dv="tp">انقل</button></div><small class="anote">لو تركتها فاضية تنتقل لمكان عشوائي. لازم جيوشك تكون بالمدينة.</small></div>
  <div class="gsec"><h5>⚙️ أوضاع</h5>
   <div class="accr"><span>🧪 وضع الاختبار (كل شي ببلاش ما ينقص منك)</span><button class="abt ${S.dvT!==0?'gr':''}" data-dv="tst">${S.dvT!==0?'شغّال ✓':'طافي'}</button></div>
   <div class="accr"><span>👑 شارة المطوّر جنب اسمك</span><button class="abt ${S.dvB!==0?'gr':''}" data-dv="bdg">${S.dvB!==0?'ظاهرة ✓':'مخفية'}</button></div>
   <div class="accr"><span>👻 وضع التخفي بالخريطة</span><small>ينفتح مع اللاعبين الحقيقيين بالخريطة</small></div></div>`}
 else if(dvTab==='pl'){
  if(dvP){const p=dvP;const fl=dvFlag(p);const T2=p.ttl&&TTL[p.ttl]?TTL[p.ttl].nm:'بدون';
   body=`<button class="abt" data-dv="plBack">‹ رجوع للقائمة</button>
   <div class="gsec dvcard"><div class="dvph"><img src="lf_${HX(escA(p.civ||'fr'))}.webp" alt=""><div><b>${escA(p.nm||'—')}${p.uid===me?' 👑':''}</b><small dir="ltr">${escA(p.uid)}</small><small>${p.al?'['+escA(p.al)+'] '+escA(p.an||''):'بدون تحالف'} · آخر دخول ${ago2(p.at)} · ${p.acc?'مربوط ✅':'غير مربوط'}</small></div></div>
    <div class="dvst"><span>القوة<b>${fmt(p.pw|0)}</b></span><span>القاعة<b>${p.th|0}</b></span><span>الجواهر<b>${fmt(p.gm|0)}</b></span><span>الجيش<b>${fmt(p.tr|0)}</b></span><span>الموارد<b>${fmt(p.rs|0)}</b></span><span>VIP<b>${p.vip|0}</b></span><span>القتل<b>${fmt(p.kp|0)}</b></span><span>اللقب<b>${T2}</b></span></div>
    ${fl.length?`<div class="dvwarn">🚨 كشف الغش: ${fl.map(escA).join(' · ')}</div>`:'<div class="dvok">✅ ما فيه زيادات مشبوهة</div>'}</div>
   <div class="gsec"><h5>🎁 إرسال (يوصله بالبريد)</h5>${dvAttHtml()}<input id="dvMt" class="shin" maxlength="60" placeholder="عنوان الرسالة" value="هدية من المطوّر 🎁"><textarea id="dvMb" class="shin" rows="2" maxlength="400" placeholder="نص الرسالة (اختياري)"></textarea><button class="abt big gr" data-dv="send">إرسال ✉️</button></div>
   <div class="gsec"><h5>🏰 مدينته</h5><button class="abt" data-dv="view">شوف مدينته وجيشه وموارده</button><div id="dvView"></div></div>
   <div class="gsec"><h5>🛡️ الدرع</h5><div class="dvrow"><select id="dvSh">${opt([[8,'٨ ساعات'],[24,'يوم'],[72,'٣ أيام'],[168,'أسبوع'],[0,'شيل الدرع']],24)}</select><button class="abt" data-dv="shd">طبّق</button></div></div>
   <div class="gsec"><h5>👑 لقب الملك</h5><div class="dvrow"><select id="dvTt">${opt([['','شيل اللقب'],...Object.entries(TTL).map(([k,t])=>[k,(t.good?'⬆️ ':'⬇️ ')+t.nm+' — '+t.ds])],p.ttl||'vz')}</select><select id="dvTd">${opt([[1,'يوم'],[3,'٣ أيام'],[7,'أسبوع'],[0,'دائم']],7)}</select><button class="abt" data-dv="ttl">طبّق</button></div></div>
   <div class="gsec"><h5>✏️ تعديل</h5><div class="dvrow"><input id="dvRn2" maxlength="16" placeholder="اسم جديد له"><button class="abt" data-dv="ren">غيّر اسمه</button></div></div>
   <div class="gsec"><h5>⛔ الحظر والحذف</h5><div class="dvrow"><select id="dvBn">${opt([[1,'ساعة'],[24,'يوم'],[72,'٣ أيام'],[168,'أسبوع'],[-1,'دائم'],[0,'فك الحظر']],24)}</select><input id="dvBr" maxlength="80" placeholder="السبب"><button class="abt" data-dv="ban">طبّق</button></div>
    <div class="gnb"><button class="abt rd" data-dv="rst">♻️ تصفير حسابه</button><button class="abt rd" data-dv="del">🗑️ حذف (حظر دائم + مسح)</button></div></div>`}
  else{const L=await dvLoadList();const q=CloudSave.norm(dvQ);const F=(q?L.filter(p=>CloudSave.norm(p.nm).includes(q)||p.uid.includes(dvQ)):L).sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,80);
   body=`<div class="gsec"><h5>🔎 ابحث عن لاعب بالاسم أو رقم الحساب</h5><div class="dvrow"><input id="dvQ" placeholder="اكتب الاسم" value="${escA(dvQ)}"><button class="abt" data-dv="q">بحث</button><button class="abt" data-dv="rl">↻</button></div></div>
   <div class="gsec"><h5>💎 إرسال جواهر سريع</h5><div class="dvrow"><input id="dvGn" placeholder="اسم اللاعب"><input id="dvGa" type="number" inputmode="numeric" placeholder="الكمية" value="1000"><button class="abt gr" data-dv="gq">إرسال</button></div><div id="dvGres"></div></div>
   <div class="gsec"><h5>اللاعبين (${L.length})</h5>${F.map(p=>`<button class="dvpl" data-dv="pl" data-u="${escA(p.uid)}"><img src="lf_${HX(escA(p.civ||'fr'))}.webp" alt=""><div><b>${escA(p.nm||'—')}${p.uid===me?' 👑':''}</b><small>قوة ${fmt(p.pw|0)} · قاعة ${p.th|0} · ${ago2(p.at)}${dvFlag(p).length?' · 🚨':''}</small><small dir="ltr" class="dvid">${escA(p.uid.slice(0,10))}…</small></div></button>`).join('')||'<p class="anote">ما فيه أحد</p>'}</div>`}}
 else if(dvTab==='gm'){const L=await dvLoadList();let CD=[];try{CD=await CloudSave.adm.codes()}catch(e){}const now=Date.now(),day=new Date();day.setHours(0,0,0,0);const C=CloudSave.cfg()||{},m=C.maint||{},mu=C.mul||{};const muOn=mu.until>now;
  body=`<div class="gsec"><h5>📊 إحصائيات اللعبة</h5><div class="dvst"><span>المسجلين<b>${fmt(L.length)}</b></span><span>يلعبون الحين<b>${fmt(L.filter(p=>now-(p.at||0)<10*6e4).length)}</b></span><span>دخلوا اليوم<b>${fmt(L.filter(p=>(p.at||0)>=day.getTime()).length)}</b></span><span>جدد اليوم<b>${fmt(L.filter(p=>(p.c||0)>=day.getTime()).length)}</b></span><span>مربوطين<b>${fmt(L.filter(p=>p.acc).length)}</b></span><span>مشبوهين 🚨<b>${fmt(L.filter(p=>dvFlag(p).length).length)}</b></span></div><button class="abt" data-dv="rl">↻ تحديث</button></div>
  <div class="gsec"><h5>🛠️ صيانة اللعبة</h5><div class="accs ${m.on?'bad':'good'}">${m.on?'⛔ اللعبة مقفلة على اللاعبين الحين':'✅ اللعبة مفتوحة'}</div><input id="dvMm" class="shin" maxlength="120" placeholder="رسالة الصيانة" value="${escA(m.msg||'نسوي تحديث جديد، نرجع لكم بعد شوي 🛠️')}"><button class="abt big ${m.on?'gr':'rd'}" data-dv="mt">${m.on?'افتح اللعبة':'اقفل اللعبة للصيانة'}</button></div>
  <div class="gsec"><h5>✖️ مضاعفة للكل</h5>${muOn?`<div class="accs good">شغّالة: ${mu.gat>1?'الجمع ×'+mu.gat+' ':''}${mu.bld>1?'البناء ×'+mu.bld+' ':''}${mu.trn>1?'التدريب ×'+mu.trn:''} · تنتهي بعد ${bttl(mu.until-now)}</div>`:''}
   <div class="dvrow"><label>الجمع<select id="dvMg">${opt([[1,'×١'],[2,'×٢'],[3,'×٣']],mu.gat||2)}</select></label><label>البناء<select id="dvMb2">${opt([[1,'×١'],[2,'×٢'],[3,'×٣']],mu.bld||1)}</select></label><label>التدريب<select id="dvMt2">${opt([[1,'×١'],[2,'×٢'],[3,'×٣']],mu.trn||1)}</select></label></div>
   <div class="dvrow"><select id="dvMh">${opt([[1,'ساعة'],[3,'٣ ساعات'],[6,'٦ ساعات'],[24,'يوم'],[72,'٣ أيام']],6)}</select><button class="abt gr" data-dv="mul">شغّل</button>${muOn?'<button class="abt rd" data-dv="mulOff">وقّف</button>':''}</div></div>
  <div class="gsec"><h5>🎁 أكواد الهدايا</h5><div class="dvrow"><input id="dvCc" maxlength="24" placeholder="الكود مثلاً EID2026" dir="ltr" autocapitalize="characters"><button class="abt" data-dv="cRnd">🎲 عشوائي</button></div>
   <div class="dvrow"><label>كم مرة ينستخدم<select id="dvCm">${opt([[0,'بلا حد'],[1,'مرة وحدة'],[10,'١٠'],[50,'٥٠'],[100,'١٠٠'],[500,'٥٠٠'],[1000,'١٠٠٠']],0)}</select></label><label>ينتهي بعد<select id="dvCd">${opt([[1,'يوم'],[3,'٣ أيام'],[7,'أسبوع'],[30,'شهر'],[0,'ما ينتهي']],7)}</select></label></div>
   <small class="anote">جايزة الكود:</small>${dvAttHtml()}<button class="abt big gr" data-dv="cMk">سوّ الكود</button>
   ${CD.length?CD.map(c=>{const ex=c.until&&c.until<now,full=c.max&&(c.n|0)>=c.max;return `<div class="accr"><span><b dir="ltr">${escA(c.k)}</b> <small>${escA(attTxt(c.att))}</small><br><small>انستخدم ${fmt(c.n|0)}${c.max?' من '+fmt(c.max):''} · ${ex?'⌛ منتهي':full?'خلص':c.until?'ينتهي بعد '+bttl(c.until-now):'ما ينتهي'}</small></span><button class="abt rd" data-dv="cDel" data-k="${escA(c.k)}">حذف</button></div>`}).join(''):'<p class="anote">ما فيه أكواد للحين</p>'}</div>
  <div class="gsec"><h5>⏳ تنفتح مع اللاعبين الحقيقيين بالخريطة والتحالف</h5><p class="anote">التحكم بالفعاليات · كنوز ووحوش نادرة · التحكم بالبرابرة · إدارة التحالفات · مراقبة الدردشة · وضع التخفي</p></div>`}
 else if(dvTab==='cm'){const C=CloudSave.cfg()||{},tk=C.tick||{},now=Date.now();
  body=`<div class="gsec"><h5>📢 شريط إعلان فوق الشاشة</h5>${tk.msg&&(!tk.until||tk.until>now)?`<div class="accs good">شغّال: ${escA(tk.msg)}</div>`:''}<input id="dvTk" class="shin" maxlength="140" placeholder="مثلاً: تحديث جديد الليلة الساعة ١٠ 🔥" value="${escA(tk.msg||'')}"><div class="dvrow"><select id="dvTh">${opt([[1,'ساعة'],[6,'٦ ساعات'],[24,'يوم'],[72,'٣ أيام'],[0,'لين أوقفه']],24)}</select><button class="abt gr" data-dv="tk">انشر</button>${tk.msg?'<button class="abt rd" data-dv="tkOff">وقّف</button>':''}</div></div>
  <div class="gsec"><h5>✉️ بريد لكل اللاعبين (مع جوائز)</h5><input id="dvBt" class="shin" maxlength="60" placeholder="العنوان" value="هدية للجميع 🎁"><textarea id="dvBb" class="shin" rows="3" maxlength="500" placeholder="نص الرسالة"></textarea>${dvAttHtml()}<button class="abt big gr" data-dv="bc">أرسل للكل</button><small class="anote">توصل لكل لاعب أول ما يفتح اللعبة (خلال أسبوعين).</small></div>
  `}
 else if(dvTab==='of'){const C=CloudSave.cfg()||{},O=(C.offers||[]).slice().sort((a,b)=>(b.at||0)-(a.at||0)),now=Date.now();
  body=`<div class="gsec"><h5>🛒 عرض جديد بالمتجر (بفلوس حقيقية)</h5><input id="dvOn" class="shin" maxlength="40" placeholder="اسم العرض مثلاً: عرض العيد 🔥">
   <div class="dvrow"><label>السعر<select id="dvOp">${opt(Object.entries(BP).map(([k,v])=>[k,v+' ريال']),'a')}</select></label><label>قيمة العرض ٪ (اكتبها)<input id="dvOv" type="number" inputmode="numeric" min="1" max="99999" placeholder="مثلاً 500" value="500"></label></div>
   <div class="dvrow"><label>المدة<select id="dvOd">${opt([[1,'ساعة'],[6,'٦ ساعات'],[24,'يوم'],[72,'٣ أيام'],[168,'أسبوع']],24)}</select></label><label>كم مرة لكل لاعب<select id="dvOl">${opt([[1,'مرة وحدة'],[3,'٣ مرات'],[0,'بلا حد']],1)}</select></label><label>الصورة<select id="dvOi">${opt([['rise','الصعود'],['king','الملك'],['war','الحرب'],['hero','القادة'],['build','البناء'],['daily','اليومي']],'king')}</select></label></div>
   <small class="anote">وش فيه العرض:</small>${dvAttHtml()}<button class="abt big gr" data-dv="oMk">انشر العرض</button><small class="anote">يطلع لكل اللاعبين فوق بالمتجر ← الباقات، بعدّاد تنازلي، ويختفي لحاله لما يخلص الوقت. الدفع الحقيقي يشتغل بعد الإطلاق على آبل.</small></div>
   <div class="gsec"><h5>عروضك</h5>${O.length?O.map(o=>{const on=!o.off&&o.until>now;return `<div class="accr"><span><b>${escA(o.nm)}</b> · ${BP[o.p]} ريال<br><small>${escA(attTxt(o.att))}</small><br><small>${on?'✅ شغّال · باقي '+bnLeft(o.until-now):o.off?'⏸️ موقّف':'⌛ خلص وقته'}</small></span><span style="display:flex;gap:4px">${on?`<button class="abt" data-dv="oOff" data-k="${escA(o.id)}">وقّف</button>`:''}<button class="abt rd" data-dv="oDel" data-k="${escA(o.id)}">حذف</button></span></div>`}).join(''):'<p class="anote">ما فيه عروض للحين</p>'}</div>`}
 else if(dvTab==='lg'){let L=[];try{L=await CloudSave.adm.logs()}catch(e){}
  body=`<div class="gsec"><h5>📜 سجل المطوّر</h5>${L.length?L.map(x=>`<div class="dvlg"><b>${escA(x.a)}</b><span>${escA(x.x||'')}</span><small>${new Date(x.at).toLocaleString('ar-SA')}</small></div>`).join(''):'<p class="anote">ما فيه شي للحين</p>'}</div>`}
 W.innerHTML=`<div class="abox gbox dvbox" role="dialog" aria-label="لوحة المطوّر"><div class="ahead"><span class="gsp"></span><b>${PG?PG[1]:dvPg==='lg'?'السجل':'لوحة المطوّر'}</b><button class="ax" aria-label="إغلاق">✕</button></div><div class="ain">${body}</div></div>`;
 W.classList.add('on');W.querySelector('.ax').onclick=()=>dvPg==='home'?closeWin():dvAct('bk');
 W.querySelectorAll('[data-dt]').forEach(b=>b.onclick=()=>{dvP=null;dvAtt={};devWin(b.dataset.dt)});
 if(PG&&PG[5]){const re=new RegExp(PG[5]);W.querySelectorAll('.dvbox .ain>.gsec').forEach(s=>{const h=s.querySelector('h5');if(!h||!re.test(h.textContent))s.style.display='none'})}
 if(scT)W.querySelector('.ain').scrollTop=scT;
 const eh=()=>{const h=$('dvEh');if(h)h.textContent=CST[V('dvE3')][1]};eh();if($('dvE3'))$('dvE3').onchange=eh;
 nameLive($('dvNm'),'names');nameLive($('dvRn2'),'names');
 const q=$('dvQ');if(q)q.onkeydown=e=>{if(e.key==='Enter'){dvQ=q.value.trim();devWin()}};
 W.querySelector('.dvbox').onclick=e=>{const b=e.target.closest('[data-dv]');if(b)dvAct(b.dataset.dv,b).catch(er=>G.toast('صار خطأ: '+(er.code||er.message)))}}
const V=id=>($(id)||{}).value;
async function dvAct(a,b){const A=CloudSave.adm,p=dvP,now=Date.now();const done=(t,x)=>{G.toast(t);dvLog(t,x)};
 if(a==='res'){const r=V('dvR'),n=Math.max(0,+V('dvRn')||0);if(r==='gem')S.gems+=n;else for(const k of (r==='allr'?['food','wood','stone','gold']:[r]))S.res[k]=(S.res[k]||0)+n;save();hud();return done('أضفت لنفسك '+fmt(n)+' '+(r==='gem'?'جوهرة':r==='allr'?'من كل الموارد':RNM[r]))}
 if(a==='fin'){const n=S.jobs.length;for(const j of S.jobs)j.end=now;try{tick()}catch(e){}refresh();return done('خلصت '+n+' شغلة ⚡')}
 if(a==='hAll'){for(const k in HEROES)if(!S.heroes.includes(k))S.heroes.push(k);save();return done('انفتحت كل القادة 🦸')}
 if(a==='hMax'||a==='hOne'){S.hlv=S.hlv||{};S.hxp=S.hxp||{};const K=a==='hMax'?S.heroes.filter(k=>HEROES[k]):[V('dvH')],st=a==='hMax'?5:+V('dvHs');for(const k of K){if(!S.heroes.includes(k))S.heroes.push(k);S.hlv[k]=st;S.hxp[k]=hXpTo(k,HMAXL(st))}save();return done(a==='hMax'?'كل قادتك صاروا ★٥ وأعلى مستوى':HEROES[K[0]].nm+' صار ★'+st+' وأعلى مستوى')}
 if(a==='tr'){const u=V('dvU'),t=+V('dvUt'),n=Math.max(0,+V('dvUn')||0);syncTiers();S.troops[u]=(S.troops[u]||0)+n;S.tiers[u][t]+=n;save();hud();return done('أضفت '+fmt(n)+' '+UNITS[u].nm+' '+RMN[t])}
 if(a==='it'){const id=V('dvI'),n=Math.max(1,+V('dvIn')||1);itAdd(id,n);save();return done('أضفت '+itNm(id)+' ×'+n)}
 if(a==='bld'){const k=V('dvB'),l=Math.min(MAXLV,Math.max(1,+V('dvBl')||1));if(k==='wall'||k==='all')S.wall=l;for(const x of S.blds)if((k==='all'&&T[x.t]&&T[x.t].pw!=null&&!/^d_/.test(x.t))||x.t===k)x.lv=l;refresh();return done((k==='all'?'كل المباني':k==='wall'?'السور':T[k].nm)+' صارت مستوى '+l)}
 if(a==='vip'){const l=+V('dvV');vipS().pts=VIPT[l];save();hud();return done('صار VIP '+l)}
 if(a==='nm'){const v=(V('dvNm')||'').trim().slice(0,16);if(v.length<2)return G.toast('اكتب اسم من حرفين أو أكثر');if(!await nameOk('names',v,S.name))return;const o=S.name;S.name=v;save();hud();devWin();return done('غيّرت اسمك','من '+o+' إلى '+v)}
 
 if(a==='tp'){const x=+V('dvX'),y=+V('dvY');if(S.away&&Object.values(S.away).some(v=>v>0))return G.toast('رجّع جيوشك للمدينة أول');if(!window.WMap)return;const ok=await WMap.tele(x&&y?'adv':'rnd',x||null,y||null);if(ok)done('انتقلت مدينتك 🗺️',x&&y?x+','+y:'عشوائي');return}
 if(a==='tst'){S.dvT=S.dvT!==0?0:1;save();devWin();return G.toast(S.dvT?'وضع الاختبار شغّال 🧪':'وضع الاختبار طافي')}
 if(a==='bdg'){S.dvB=S.dvB!==0?0:1;save();hud();devWin();return}
 /* اللاعبين */
 if(a==='q'){dvQ=(V('dvQ')||'').trim();return devWin()}
 if(a==='rl'){await dvLoadList(1);return devWin()}
 if(a==='pl'){const L=await dvLoadList();dvP=L.find(x=>x.uid===b.dataset.u)||null;dvAtt={};return devWin()}
 if(a==='bk'){if(dvP){dvP=null;dvAtt={};return devWin()}if(dvTab==='cs'&&dvCs){dvCs=null;return devWin()}return devWin('home')}
 if(a==='plBack'){dvP=null;dvAtt={};return devWin()}
 if(a==='attAdd'){const k=V('dvAk'),n=Math.max(1,+V('dvAn')||0);dvAtt[k]=(dvAtt[k]||0)+n;const cc=V('dvCc'),cm=V('dvCm'),cd=V('dvCd'),OF=['dvOn','dvOp','dvOv','dvOd','dvOl','dvOi'].map(V);const box=b.closest('.gsec');const t=$('dvMt')&&$('dvMt').value,bb=$('dvMb')&&$('dvMb').value,bt=$('dvBt')&&$('dvBt').value,bb2=$('dvBb')&&$('dvBb').value;await devWin();if($('dvMt')&&t!=null)$('dvMt').value=t;if($('dvMb')&&bb!=null)$('dvMb').value=bb;if($('dvBt')&&bt!=null)$('dvBt').value=bt;if($('dvBb')&&bb2!=null)$('dvBb').value=bb2;if($('dvCc')&&cc!=null){$('dvCc').value=cc;$('dvCm').value=cm;$('dvCd').value=cd}if($('dvOn')&&OF[0]!=null)['dvOn','dvOp','dvOv','dvOd','dvOl','dvOi'].forEach((id,i)=>$(id).value=OF[i]);return}
 if(a==='attDel'){delete dvAtt[b.dataset.k];return devWin()}
 if(a==='gq'){const nm=(V('dvGn')||'').trim(),n=Math.max(1,+V('dvGa')||0);if(nm.length<2)return G.toast('اكتب اسم اللاعب');const L=await dvLoadList(1),k=CloudSave.norm(nm),M=L.filter(x=>CloudSave.norm(x.nm)===k);const R=$('dvGres');
  if(!M.length){R.innerHTML='<p class="anote">❌ ما فيه لاعب بهالاسم</p>';return}
  R.innerHTML=M.map(x=>`<div class="accr"><span><b>${escA(x.nm)}</b> <small dir="ltr">${escA(x.uid.slice(0,12))}…</small> · قوة ${fmt(x.pw|0)}</span><button class="abt gr" data-dv="gqGo" data-u="${escA(x.uid)}" data-n="${n}">أرسل ${fmt(n)} 💎</button></div>`).join('');return}
 if(a==='gqGo'){const u=b.dataset.u,n=+b.dataset.n,L=dvList||[],x=L.find(y=>y.uid===u)||{};await A.send(u,{t:'هدية من المطوّر 💎',b:'وصلتك '+fmt(n)+' جوهرة من المطوّر.',att:{gem:n},from:'المطوّر'});b.disabled=true;b.textContent='انرسلت ✓';return done('أرسلت '+fmt(n)+' جوهرة لـ '+(x.nm||u))}
 if(!p&&['send','view','shd','ttl','ren','ban','rst','del'].includes(a))return;
 if(a==='send'){if(!Object.keys(dvAtt).length&&!(V('dvMb')||'').trim())return G.toast('أضف مرفقات أو اكتب رسالة');const att={...dvAtt};await A.send(p.uid,{t:(V('dvMt')||'رسالة من المطوّر').trim(),b:(V('dvMb')||'').trim()||('وصلتك: '+attTxt(att)),att,from:'المطوّر'});dvAtt={};devWin();return done('أرسلت لـ '+p.nm,attTxt(att))}
 if(a==='view'){const d=await A.user(p.uid);const E=$('dvView');if(!d){E.innerHTML='<p class="anote">ما فيه بيانات</p>';return}
  let act=0;try{act=(JSON.parse(d.sahra_ch||'{}').act)|0}catch(e){}let c=null;try{c=JSON.parse(d[act?'sahra_city@'+act:'sahra_city']||'null')}catch(e){}
  if(!c){E.innerHTML='<p class="anote">ما قدرت أقرأ مدينته</p>';return}
  const bl={};for(const x of c.blds||[]){if(!T[x.t]||/^d_|road|palm/.test(x.t))continue;const k=T[x.t].nm;bl[k]=Math.max(bl[k]||0,x.lv||1)}
  const tr=c.troops||{},ti=c.tiers||{};
  E.innerHTML=`<div class="dvst">${Object.entries(c.res||{}).map(([r,v])=>`<span>${RNM[r]||r}<b>${fmt(Math.round(v))}</b></span>`).join('')}<span>جواهر<b>${fmt(Math.round(c.gems||0))}</b></span><span>الدرع<b>${c.shield>now?bttl(c.shield-now):'لا'}</b></span></div>
   <h6>المباني (أعلى مستوى)</h6><div class="dvst">${Object.entries(bl).map(([k,v])=>`<span>${k}<b>${v}</b></span>`).join('')}</div>
   <h6>الجيش</h6><div class="dvst">${U4N.map(([u,nm])=>`<span>${nm}<b>${fmt(tr[u]|0)}</b><small>${(ti[u]||[]).map((n,i)=>n?RMN[i]+':'+fmt(n):'').filter(Boolean).join(' ')}</small></span>`).join('')}</div>
   <h6>القادة</h6><p class="anote">${(c.heroes||[]).map(k=>(HEROES[k]||{}).nm+' ★'+((c.hlv||{})[k]||1)).join('، ')||'—'}</p>
   <h6>التحالف</h6><p class="anote">${c.ally?'['+escA(c.ally.tg||'')+'] '+escA(c.ally.nm||'')+' · '+((c.ally.mem||[]).length+1)+' عضو':'بدون'}</p>`;return dvLog('شفت مدينة '+p.nm)}
 if(a==='shd'){const h=+V('dvSh');await A.send(p.uid,{cmd:'shield',h});return done(h?'حطيت درع '+h+' ساعة لـ '+p.nm:'شلت درع '+p.nm)}
 if(a==='ttl'){const k=V('dvTt'),d=+V('dvTd');await A.send(p.uid,{cmd:'title',k:k||null,until:k&&d?now+d*864e5:0});return done(k?'عطيت '+p.nm+' لقب '+TTL[k].nm:'شلت لقب '+p.nm)}
 if(a==='ren'){const v=(V('dvRn2')||'').trim().slice(0,16);if(v.length<2)return G.toast('اكتب اسم');if(!await CloudSave.isFree('names',v))return G.toast('❌ الاسم مستخدم');
  const db=A.db(),k=CloudSave.norm(v);await db.collection('names').doc(k).set({uid:p.uid,v,t:now});try{if(p.nm&&CloudSave.norm(p.nm)!==k)await A.freeName(p.nm)}catch(e){}
  await A.send(p.uid,{cmd:'rename',nm:v});return done('غيّرت اسم '+p.nm,'إلى '+v)}
 if(a==='ban'){const h=+V('dvBn'),why=(V('dvBr')||'').trim();if(p.uid===CloudSave.uid())return G.toast('ما تقدر تحظر نفسك 😅');const until=h<0?-1:h>0?now+h*36e5:0;
  await A.setUser(p.uid,{ban:until,banR:why});if(until)await A.send(p.uid,{cmd:'ban',until,why});return done(until?'حظرت '+p.nm+' '+(h<0?'دائم':h+' ساعة'):'فكيت حظر '+p.nm,why)}
 if(a==='rst'){if(p.uid===CloudSave.uid())return G.toast('استخدم إعادة البداية من حسابك');if(!confirm('تصفير حساب '+p.nm+'؟ يرجع يبدأ من الصفر وما ينرجع.'))return;await A.send(p.uid,{cmd:'reset'});await A.wipeUser(p.uid);return done('صفّرت حساب '+p.nm)}
 if(a==='del'){if(p.uid===CloudSave.uid())return G.toast('ما تقدر تحذف نفسك 😅');if(!confirm('حذف '+p.nm+'؟ ينحظر دائم وتنمسح بياناته واسمه.'))return;await A.setUser(p.uid,{ban:-1,banR:'حذف الحساب'});await A.send(p.uid,{cmd:'ban',until:-1,why:'حذف الحساب'});await A.wipeUser(p.uid);await A.setUser(p.uid,{ban:-1,banR:'حذف الحساب'});try{await A.freeName(p.nm)}catch(e){}await A.delPub(p.uid);dvList=null;dvP=null;devWin();return done('حذفت حساب '+p.nm)}
 /* اللعبة */
 if(a==='mt'){const C=CloudSave.cfg()||{},on=!(C.maint&&C.maint.on);await A.cfg({maint:{on,msg:(V('dvMm')||'').trim()}});setTimeout(()=>devWin(),600);return done(on?'قفلت اللعبة للصيانة 🛠️':'فتحت اللعبة ✅')}
 if(a==='mul'){const g=+V('dvMg'),bl=+V('dvMb2'),t=+V('dvMt2'),h=+V('dvMh');if(g<2&&bl<2&&t<2)return G.toast('اختر مضاعفة وحدة على الأقل');await A.cfg({mul:{gat:g,bld:bl,trn:t,until:now+h*36e5}});setTimeout(()=>devWin(),600);return done('شغّلت المضاعفة للكل','جمع×'+g+' بناء×'+bl+' تدريب×'+t+' لمدة '+h+' ساعة')}
 if(a==='mulOff'){await A.cfg({mul:{until:0}});setTimeout(()=>devWin(),600);return done('وقّفت المضاعفة')}
 if(a==='oMk'){const nm=(V('dvOn')||'').trim();if(nm.length<2)return G.toast('اكتب اسم العرض');if(!Object.keys(dvAtt).length)return G.toast('أضف وش فيه العرض');
  const C=CloudSave.cfg()||{},L=(C.offers||[]).filter(o=>o.until>now-30*864e5).slice(-19),h=+V('dvOd'),att={...dvAtt};
  const ov=Math.round(+V('dvOv')||0);if(ov<1)return G.toast('اكتب نسبة العرض');L.push({id:'o'+now,nm,att,p:V('dvOp'),val:ov,lim:+V('dvOl'),img:V('dvOi'),until:now+h*36e5,at:now});await A.cfg({offers:L});dvAtt={};setTimeout(()=>devWin(),600);return done('نشرت عرض '+nm,BP[V('dvOp')]+' ريال · '+attTxt(att))}
 if(a==='oOff'||a==='oDel'){const k=b.dataset.k,C=CloudSave.cfg()||{};let L=(C.offers||[]).slice();const o=L.find(x=>x.id===k);if(!o)return;
  if(a==='oDel'){if(!confirm('تحذف العرض «'+o.nm+'»؟'))return;L=L.filter(x=>x.id!==k)}else o.off=1;await A.cfg({offers:L});setTimeout(()=>devWin(),600);return done((a==='oDel'?'حذفت عرض ':'وقّفت عرض ')+o.nm)}
 if(a==='cRnd'){const ch='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let k='';for(let i=0;i<8;i++)k+=ch[Math.floor(Math.random()*ch.length)];$('dvCc').value=k;return}
 if(a==='cMk'){const k=CloudSave.codeK(V('dvCc'));if(k.length<3)return G.toast('اكتب كود من ٣ حروف أو أكثر');if(!Object.keys(dvAtt).length)return G.toast('أضف جايزة للكود');
  const ex=(await A.codes()).find(c=>c.k===k);if(ex&&!confirm('الكود «'+k+'» موجود. تبي تبدله بالجديد؟ (اللي استخدموه قبل ما يقدرون يستخدمونه مرة ثانية)'))return;
  const mx=+V('dvCm'),d=+V('dvCd'),att={...dvAtt};await A.codeSet(k,{att,max:mx,until:d?now+d*864e5:0});dvAtt={};await devWin();return done('سويت كود '+k,attTxt(att)+(mx?' · '+mx+' مرة':'')+(d?' · '+d+' يوم':''))}
 if(a==='cDel'){const k=b.dataset.k;if(!confirm('تحذف الكود «'+k+'»؟'))return;await A.codeDel(k);await devWin();return done('حذفت كود '+k)}
 /* خزنة القلاع وأحداثها */
 const re2=()=>setTimeout(()=>devWin(),600),KK=dvCs&&SKINS.find(k=>k.id===dvCs);
 if(a==='kop'){dvCs=b.dataset.k;await devWin();$('cwin').querySelector('.ain').scrollTop=0;return}
 if(a==='ksale'){const x=Math.round(+V('dvK3')),y=Math.round(+V('dvKp'));if(!(x>0&&y>0))return G.toast('اكتب السعرين');await A.cfg({cas:{[KK.id]:{m:'sale',p30:x,pp:y}}});re2();return done('نزّلت '+KK.nm+' للبيع 🛒',fmt(x)+' / '+fmt(y))}
 if(a==='kvault'){await A.cfg({cas:{[KK.id]:{m:''}}});re2();return done('رجّعت '+KK.nm+' للخزنة 🔒')}
 if(a==='kev'){const k=dvCs;await devWin('ce');$('dvE1').value=k;return}
 if(a==='kgift'){const nm=(V('dvKn')||'').trim();if(nm.length<2)return G.toast('اكتب اسم اللاعب');const L=await dvLoadList(1),n=CloudSave.norm(nm),x=L.find(p=>CloudSave.norm(p.nm)===n);if(!x)return G.toast('❌ ما فيه لاعب بهالاسم');if(!confirm('ترسل «'+KK.nm+'» لـ '+x.nm+'؟'))return;
  await A.send(x.uid,{t:'وصلتك قلعة هدية 🏰',b:'هدية من المطوّر: '+KK.nm,att:{['cs_'+KK.id]:1},from:'المطوّر'});return done('أرسلت '+KK.nm+' لـ '+x.nm)}
 if(a==='emk'){const sk=V('dvE1'),nm=(V('dvE2')||'').trim(),g=Math.round(+V('dvE4')),d=+V('dvE5');if(nm.length<2)return G.toast('اكتب اسم الحدث');if(!(g>0))return G.toast('اكتب عدد النقاط');if(V('dvE3')==='login'&&g>d)return G.toast('الدخول نقطة باليوم، والحدث '+d+' يوم بس');if(casEv().find(e=>e.sk===sk))return G.toast('هالقلعة نازلة بحدث الحين');
  const L=(GCFG.casev||[]).filter(e=>e.until>now-30*864e5).slice(-14);L.push({id:'v'+now,sk,nm,t:V('dvE3'),g,until:now+d*864e5,d:+V('dvE6'),at:now});await A.cfg({casev:L});re2();return done('نزّلت حدث '+nm+' 🏆',SKINS.find(k=>k.id===sk).nm)}
 if(a==='lktg'){if(await lkTog())re2();return}
 if(a==='eoff'||a==='edel'){const L=(GCFG.casev||[]).map(e=>({...e})),e=L.find(x=>x.id===b.dataset.k);if(!e)return;if(!confirm((a==='eoff'?'توقف':'تحذف')+' حدث «'+e.nm+'»؟'))return;if(a==='eoff')e.off=1;await A.cfg({casev:a==='edel'?L.filter(x=>x!==e):L});re2();return done((a==='eoff'?'وقّفت':'حذفت')+' حدث '+e.nm)}
 /* التواصل */
 if(a==='tk'){const msg=(V('dvTk')||'').trim();if(!msg)return G.toast('اكتب الإعلان');const h=+V('dvTh');await A.cfg({tick:{msg,until:h?now+h*36e5:0}});setTimeout(()=>devWin(),600);return done('نشرت إعلان',msg)}
 if(a==='tkOff'){await A.cfg({tick:{msg:'',until:0}});setTimeout(()=>devWin(),600);return done('وقّفت الإعلان')}
 if(a==='bc'){const t=(V('dvBt')||'').trim(),bb=(V('dvBb')||'').trim();if(!t)return G.toast('اكتب العنوان');if(!bb&&!Object.keys(dvAtt).length)return G.toast('اكتب رسالة أو أضف جوائز');if(!confirm('ترسلها لكل اللاعبين؟'))return;
  const C=CloudSave.cfg()||{},L=(C.bc||[]).filter(m=>now-m.at<14*864e5).slice(-19);L.push({id:'b'+now,t,b:bb||('وصلتك: '+attTxt(dvAtt)),att:{...dvAtt},at:now,from:'المطوّر'});await A.cfg({bc:L});const x=attTxt(dvAtt);dvAtt={};setTimeout(()=>devWin(),600);return done('أرسلت بريد للكل',t+(x?' · '+x:''))}
}

function dvInfo(r){let m;if((m=/^cs_(\w+)$/.exec(r)))return {nm:DVNM(r),rar:5,img:skImg(m[1])};if((m=/^tr_(\w+)_(\d)$/.exec(r)))return {nm:DVNM(r),rar:+m[2]+1,img:'p_'+m[1]+(+m[2]?(+m[2]+1):'')+'.webp'};if((m=/^hs_(\w+)$/.exec(r)))return {nm:DVNM(r),rar:4,img:'lead_'+HX(m[1])+'.webp'};return {nm:r,rar:1,img:''}}
try{window.__CB={lands:landsSet,unplace:()=>{if(place)cancelPlace()},pick:id=>{sel=S.blds.find(x=>x.id==id)||null;drawBlds()},act:a=>act(a),ids:()=>S.blds.map(b=>b.id+':'+b.t+':'+b.lv)}}catch(e){}try{window.__CW={frWin,acadWin,acctWin,allyWin,bagWin,chestWin,codeWin,evWin,govWin,healWin,heroesWin,infoWin,mailWin,questWin,rankWin,shieldWin,shopWin,skinWin,speedWin,tradeWin,trainWin,troopWin,trophyWin,upWin,vipWin}}catch(e){}
window.City={raSrv,raErr,srvNow,rals:ralAll,ralDoc:id=>ralAll().find(r=>r.id===id)||null,ralPut:(id,r)=>{RA.rTmp=RA.rTmp||{};RA.rTmp[id]={at:Date.now(),r}},ralReady:()=>!!(RA.aid&&RA.meta),myUid:()=>raUid()||'',aCol,lands:landsNow,landsSync,tBuildOn,tFind,gemAdd:n=>{if(!S)return;S.gems=(S.gems|0)+n;save()},topTier:u=>{const a=S&&S.tiers&&S.tiers[u];if(!a)return 1;for(let i=4;i>=0;i--)if((a[i]|0)>0)return i+1;return 1},itAdd:(id,n)=>{if(!S)return;itAdd(id,n);save()},itNm:id=>itNm(id),resNow:()=>S?{...S.res,gems:S.gems}:null,aTag:()=>S&&S.ally?S.ally.tg||'':'',aBoss:()=>aBoss(),aLead:()=>aLead(),terrDel,aGift:(r,why)=>raGift(r,why),trade:u=>{if(S)tradeWin(u||null)},carts:()=>S&&S.trd?S.trd.filter(c=>c.t1>Date.now()):[],power:()=>S?power():0,raInfo,raJoin,raInvite,raMe:()=>({aid:RA.aid||'',r:RA.myR|0,has:!!(S&&S.ally)}),spyRep:r=>{if(!S)return;S.reports=S.reports||[];S.reports.unshift({...r,at:Date.now(),read:false});S.reports=S.reports.slice(0,30);hud();save()},thLv:()=>S?(S.blds.find(b=>b.t==='th')||{lv:1}).lv:1,__up:()=>{const b=S.blds.find(x=>x.t==='th')||S.blds[0];upFx(b,1234);return b.t},pay:n=>{const ok=shGo({g:n});if(ok){save();hud()}return ok},refund:n=>{S.gems+=n;save();hud()},busy:()=>{if(!S||!S.away)return false;const o={};for(const q of Object.values(S.rfo||{}))for(const u in q.T)o[u]=(o[u]||0)+q.T[u];return Object.entries(S.away).some(([u,v])=>v>(o[u]||0))},burn:()=>S&&S.bu||0,rfOut:u=>S&&S.rfo?S.rfo[u]||null:null,rfSend(u,nm,T){sendOut(T);S.rfo=S.rfo||{};S.rfo[u]={nm,T,at:Date.now()};hud();save()},rfBack:u=>rfBack(u),pub:dvPub,inbox:dvInbox,cfg:dvCfg,ready:()=>!!S,devWin,skinFx:(c,x,y,w,h,t)=>{const k=skinOn();if(k&&S.skin.use)skinFx(c,S.skin.use,x,y,w,h,t)},skinOn:()=>!!skinOn(),skinSrc:()=>{const k=skinOn();return k?k.src:null},skinSale:i=>{const L=SKINS.filter(k=>skMode(k)==='sale'&&SKAR[k.id]!==-1);return L.length?skImg(L[i%L.length].id):null},skinSrcOf:id=>{const k=id&&SKINS.find(x=>x.id===id);return k&&SKAR[id]!==-1?skImg(id):null},skinFxOf:(c,id,x,y,w,h,t)=>{if(id&&SKINS.find(x=>x.id===id))skinFx(c,id,x,y,w,h,t)},stat:(k,n)=>{if(S){stA(k,n);save()}},chatSys:t=>{try{chatSys(t)}catch(e){}},hasAlly:()=>!!(S&&S.ally),terr:()=>S&&S.ally?S.ally.terr||null:null,terrBuild,farmOk,NODES,bearStart,bearHit,bearRank,trapSt,palClaim,palDone:wk=>!!(S&&S.palC&&S.palC[wk]),flagInfo:()=>{const T=tAt2()||{};return {n:(T.flags||[]).length,cap:flagCap(),ar:Math.floor(T.ar||0),cost:FLAG_COST,near:flagNear}},allyMem:()=>S&&S.ally?S.ally.mem:[],rallySet(d){if(!S)return;S.rl=d;save()},rallyGet:()=>S?S.rl||null:null,cancelOut(T){for(const u in T){S.troops[u]=(S.troops[u]||0)+T[u];if(S.away&&S.away[u])S.away[u]=Math.max(0,S.away[u]-T[u])}if(S.away&&!Object.values(S.away).some(v=>v>0))S.away=null;hud();save()},tv:ef=>S?bon(ef):0,allyAtk:()=>{const x=S&&S.ally?alySup('atk'):null;return x?x.pw:0},shield:()=>shLeft(),breakShield,snapshot,ringPx:()=>1440*WS*cam.s,open,name:()=>S.name,troops:()=>({...S.troops}),tiersNow:()=>{syncTiers();const o={};for(const u in S.tiers)o[u]=S.tiers[u].slice();return o},prefTiers:TT=>{PREFT=TT?JSON.parse(JSON.stringify(TT)):null},heroes:()=>S?[...team()]:[],owned:()=>S?(S.heroes||[]).filter(k=>HEROES[k]):[],setTeam(a){const o=(S.heroes||[]).filter(k=>HEROES[k]);S.team=[...new Set(a)].filter(k=>o.includes(k)).slice(0,4);if(!S.team.length&&o.length)S.team=[o[0]];save()},heroStat:k=>heroStat(k),heroRar:k=>HEROES[k]?HEROES[k].rar:'',bstL:()=>S?['bs_atk20','bs_atk10','bs_mar8'].map(id=>{const x=BST[id],a=bstAct(x.k);return {id,nm:x.nm,img:x.img,n:(S.items&&S.items[id])|0,act:a&&a.v===x.v?bstFmt(a.e-Date.now()):''}}):[],bstUse:id=>{const x=BST[id];if(!S||!x||!((S.items[id]|0)>0))return false;const a=bstAct(x.k);if(a&&!confirm(a.v===x.v?'عندك نفسه شغّال، تبي تجدد وقته؟':'عندك معزز ثاني شغّال، تبي تبدله؟'))return false;S.items[id]--;S.bst=S.bst||{};S.bst[x.k]={e:Date.now()+x.h*36e5,v:x.v};save();hud();bstUI();G.toast('تفعّل: '+x.nm);return true},heroLvl:k=>S?hLvl(k).l:0,tierF:u=>tierF(u),sendOut,returnHome,mailMap:()=>{winOverMap();mailWin()},n9:N9I,n9ch:N9CH,n9sync:()=>{n9Sync();chatBar()},navMap:k=>{if(k==='chat'){winOverMap();allyWin('chat');return}const f={hero:heroesWin,bag:()=>bagWin(),shop:()=>shopWin(),ally:()=>allyWin(),chat:()=>allyWin(),quest:()=>questWin()}[k];if(f){winOverMap();f()}},buildOpen:()=>buildMenu(),reports:()=>S.reports,markRead(){S.reports.forEach(r=>r.read=true);save()},loot(r){for(const k in r)S.res[k]=(S.res[k]||0)+r[k];hud();save()},back(){if(!wkRAF){wkLast=0;wkRAF=requestAnimationFrame(wkStep)}cam.s=Math.max(minS(),Math.min(1,vp.clientWidth/1100));const b=S.blds.find(x=>x.t==='th');center(X(b.i+7.5,b.j+7.5),Y(b.i+7.5,b.j+7.5)+40);drawBlds()}};
}

/* ٢٠ ديسمبر: صور النوافذ والأزرار والأيقونات تتحمل وتنفك بالخلفية وحدة ورا وحدة، عشان أي شي تضغطه يطلع على طول */
(()=>{const L='al_banner.webp,al_flag.webp,al_flagb.webp,al_fort.webp?v=2,al_hand.webp,al_sup.webp,al_trap.webp?v=3,b_bar.webp,b_farm.webp,b_farm3.webp,b_gold3.webp,b_hos.webp,b_qua3.webp,b_saw.webp,b_saw3.webp,b_tav.webp,b_th.webp,b_trade3.webp,bt.webp?v=1,bt_ally.webp,bt_build.webp,bt_city.webp,bt_event.webp,bt_hero.webp,bt_mail.webp,bt_map.webp,bt_quest.webp,bt_search.webp,bt_shop.webp,fx_ahit.webp,fx_arrow.webp,fx_bfly.webp,fx_bird.webp,fx_glint.webp,fx_hit.webp,fx_rock.webp,fx_shield.webp,fx_snow.webp,fx_tp_beam.webp,fx_tp_swirl.webp,fx_up_glow.webp,fx_up_star.webp,i_axe.webp,i_fast.webp,i_food.webp,i_gem.webp,i_gem.webp?v=2,i_gold.webp,i_info.webp,i_move.webp,i_stone.webp,i_train.webp,i_up.webp,i_wood.webp,ic_axe.webp,ic_cal.webp,ic_crown.webp,ic_cup.webp,ic_gift.webp,ic_heal.webp,ic_kp.webp,ic_lock.webp,ic_mail.webp,ic_mem.webp,ic_power.webp,ic_rally.webp,ic_rep.webp,ic_shield.webp,ic_speed.webp,ic_swords.webp,ic_sys.webp,ic_th.webp,ic_upg.webp,ic_warn.webp,ic_wheat.webp,ic_wheel.webp,it_bag.webp,it_book.webp,it_spb.webp,it_spg.webp,it_sph.webp,it_spt.webp,lf_barb.webp,mi_city.webp?v=1,mi_fort.webp?v=1,mi_pal.webp?v=1,mr_n.webp?v=1,mr_r.webp?v=1,pin_b.webp?v=1,pin_g.webp?v=1,pin_o.webp?v=1,rs_food.webp,rs_gold.webp,rs_stone.webp,rs_wood.webp,sk_conq.webp,sk_falcon.webp,sk_lion.webp,sk_storm.webp,ui2_fill_g.webp?v=1,ui2_fill_t.webp?v=1,ui2_shield.webp?v=1,ui2_thumb_b.webp?v=1,ui2_thumb_g.webp?v=1,ui2_trk_c.webp?v=1,ui3_bar.webp?v=1,ui3_lock.webp?v=1,ui3_march.webp?v=1,ui3_search.webp?v=1,ui3_search.webp?v=2,ui4_ap.webp?v=1,ui4_ic_axe.webp?v=1,ui4_ic_back.webp?v=1,ui4_ic_chk0.webp?v=1,ui4_ic_chk1.webp?v=1,ui4_ic_clock.webp?v=1,ui4_ic_fill.webp?v=1,ui4_ic_help.webp?v=1,ui4_ic_hglass.webp?v=1,ui4_ic_info.webp?v=1,ui4_ic_share.webp?v=1,ui4_ic_tri.webp?v=1,ui4_pill_atk.webp?v=1,ui4_pill_more.webp?v=1,ui4_pill_xp.webp?v=1,ui4_rar_blue.webp?v=1,ui4_rar_gold.webp?v=1,ui4_rar_gray.webp?v=1,ui4_rar_green.webp?v=1,ui4_rar_purple.webp?v=1,ui5_sr_bar.webp,ui5_sr_food.webp,ui5_sr_gold.webp,ui5_sr_stone.webp,ui5_sr_wood.webp,ui7_hs_add.webp?v=1,ui7_hs_ring.webp?v=1,ui_btn_blue.webp?v=1,ui_btn_blue.webp?v=2,ui_btn_gold.webp?v=1,ui_btn_gold.webp?v=2,ui_btn_red.webp?v=1,ui_btn_red.webp?v=2,ui_hex_add.webp?v=1,ui_hex_add.webp?v=2,ui_hex_frame.webp?v=1,ui_hex_frame.webp?v=2,ui_panel.webp?v=1,ui_panel.webp?v=2,ui_pw_plate.webp,ui_ribbon.webp?v=1,ui_ribbon.webp?v=2,ui_ring.webp?v=1,ui_ring.webp?v=2,ui_sec_add.webp?v=1,ui_sec_add.webp?v=2,ui_sl_fill.webp?v=1,ui_sl_fill.webp?v=2,ui_sl_thumb.webp?v=1,ui_sl_thumb.webp?v=2,ui_sl_track.webp?v=1,ui_sl_track.webp?v=2,ui_tile.webp?v=1,ui_tile.webp?v=2,ui_win.webp?v=1,ui_win.webp?v=2'.split(',');const K=window.__PRE=[];let i=0;const nx=()=>{if(i>=L.length)return;const im=new Image();im.decoding='async';im.src=L[i++];K.push(im);const go=()=>setTimeout(()=>window.requestIdleCallback?requestIdleCallback(nx,{timeout:600}):nx(),40);if(im.decode)im.decode().then(go,go);else{im.onload=im.onerror=go}};const st=()=>setTimeout(nx,4000);if(document.readyState==='complete')st();else addEventListener('load',st,{once:true})})();
