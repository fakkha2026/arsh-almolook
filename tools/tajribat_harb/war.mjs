import './shift.mjs';const WK=6048e5,AT=576e5,ws=Math.floor((__real()-AT)/WK)*WK+AT+WK; // خميس اليوم ٧م
const at=ms=>__off(ws+ms-__real());at(-3600e3);await import('./run.mjs');await new Promise(f=>setTimeout(f,300));
const B='http://127.0.0.1:8200',P=async(p,b,u)=>(await fetch(B+p,{method:'POST',headers:{Authorization:'Bearer '+(u||'')},body:JSON.stringify(b||{})})).json(),db=async p=>(await fetch(B+'/db?'+p)).json(),set=(p,o)=>P('/set',{p,o});
const N=20,AL=['A','B','C'];for(const a of AL){await set('alliances/'+a+'x',{nm:'تحالف '+a,tg:a+a+a,lead:a+0,n:N});for(let i=0;i<N;i++){const u=a+i;await set('pub/'+u,{nm:'لاعب '+u,aid:a+'x',ar:i?1:5,al:a+a+a,pw:[4e5,1e6,3e6,8e6][i%4],th:15,civ:'ar',at:Date.now()});await set('alliances/'+a+'x/mem/'+u,{r:i?1:5,j:1})}}
await set('config/palace',{wk:ws-WK,h:{aid:'Bx',tg:'BBB',nm:'تحالف B',at:1,by:'x',lu:'B0'},g:12e6,d:{B0:5e6,A1:2e6},n:{B0:'لاعب B0',A1:'لاعب A1'},a:{B0:'Bx',A1:'Ax'},l:{}});
const hit=(u,ap,n)=>P('/aly/pal',{ap,n},u);
console.log('قبل الفتح بساعة:',(await hit('A0',1e6)).err);at(5e3);
await set('pub/zz',{nm:'بدون',aid:'',pw:1e6});console.log('بدون تحالف:',(await hit('zz',1e6)).err);
console.log('غش (١٠٠٠ مليار بقوة ٤٠٠ ألف):',JSON.stringify((await hit('A0',1e12)).pal.d));
at(40e3);const all=AL.flatMap(a=>[...Array(N)].map((_,i)=>a+i));
let r=await Promise.all(all.map(u=>hit(u,3e6)));const c=x=>x.reduce((o,j)=>{const k=j.err||j.res;o[k]=(o[k]||0)+1;return o},{});console.log('٦٠ لاعب بنفس اللحظة:',c(r));
at(80e3);r=[];for(let k=0;k<60;k+=5)r.push(...await Promise.all(all.slice(k,k+5).map(u=>hit(u,3e6))));console.log('٥ مع بعض كل مرة:',c(r));
let p=await db('config/palace');console.log('الحالة:',p.h&&p.h.tg,Math.round(p.g),'مشاركين',Object.keys(p.d).length,'حجم',JSON.stringify(p).length);
at(200e3);console.log('جيشين لنفس اللاعب ورا بعض:',(await hit('A5',2e6)).res,(await hit('A5',2e6)).err);
await set('pub/big',{nm:'المطوّر',aid:'Ax',pw:5e9});await set('alliances/Ax/mem/big',{r:1,j:1});const d0=((await db('config/palace')).d.big||0);r=await hit('big',4e9);console.log('لاعب قوته ٥ مليار أرسل ٤ مليار، انحسب:',r.err||r.pal.d.big);
// حشد: القائد A3 قوي وعضوين
at(400e3);const O={k:'bar',pal:1,lv:25,x:500,y:500,nm:'قلعة الظلام'};let rj=await P('/aly/rnew',{pw:6e6,w:5,o:O,hx:300,hy:300,mul:1},'A3');console.log('حشد',rj.err||rj.id);for(const u of['A2','A6'])await P('/aly/rjoin',{id:rj.id,pw:2e6},u);
const b0=(await db('config/palace')).d;console.log('قبل الانطلاق (مرفوض مثل ضربة عادية):',(await P('/aly/pal',{ap:0,apr:1e7,n:3,rid:rj.id},'A2')).res);at(400e3+320e3);
const rs=await Promise.all([P('/aly/pal',{ap:1e7,n:3,rid:rj.id},'A3'),P('/aly/pal',{ap:0,apr:1e7,n:3,rid:rj.id},'A2'),P('/aly/pal',{ap:0,apr:1e7,n:3,rid:rj.id},'A6')]);const b1=(await db('config/palace')).d;
console.log('الحشد انحسب مرة:',rs.map(x=>x.err||x.res),'زيادة المساهمة:',['A3','A2','A6'].map(u=>b1[u]-(b0[u]||0)));
at(6*3600e3-5e3);console.log('قبل القفل بـ٥ ث:',(await hit('C1',2e6)).res);at(6*3600e3+30e3);console.log('بعد القفل بـ٣٠ ث:',(await hit('C2',2e6)).res||'مرفوض');at(6*3600e3+90e3);console.log('بعد دقيقة ونص:',(await hit('C3',2e6)).err);
p=await db('config/palace');console.log('الفائز',p.h.tg,'محفوظ الأسبوع اللي قبل:',!!p.last,p.last&&p.last.h.tg,'win',p.win&&p.win.tg);process.exit()
