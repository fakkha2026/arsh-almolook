import './run.mjs';const B='http://127.0.0.1:8200';const P=async(p,b,u)=>(await fetch(B+p,{method:'POST',headers:{Authorization:'Bearer '+(u||'')},body:JSON.stringify(b||{})})).json();
const S=(u,op,b)=>P('/pvp/'+op,b,u),db=async p=>(await fetch(B+'/db?'+p)).json(),set=(p,o)=>P('/set',{p,o});await new Promise(f=>setTimeout(f,300));
const city=(o={})=>JSON.stringify({blds:[{t:'th',lv:10},{t:'sto',lv:10}],troops:{inf:20000,arc:20000},res:{food:5e6,wood:3e6,stone:1.5e6,gold:5e5},dfp:{p:1e6,n:40000},...o});
for(const [u,x] of [['victim1',305],['attack1',505],['allyof1',705]]){await set('pub/'+u,{nm:u,aid:u==='attack1'?'':'A1',al:'',x,y:u==='victim1'?255:455,th:10});await set('cells/'+Math.floor(x/10)+'_'+(u==='victim1'?25:45),{uid:u,x,y:u==='victim1'?255:455,t:1});await set('users/'+u,{sahra_city:city()})}
const h={to:'victim1',ap:2e6,n:30000,cap:9e5};
console.log('تحالفه',(await S('allyof1','hit',h)).err,'| نفسه',(await S('victim1','hit',h)).err,'| عدد غلط',(await S('attack1','hit',{...h,n:9e5})).err);
await set('pub/victim1',{sh:Date.now()+1e6});console.log('درع',(await S('attack1','hit',h)).err);await set('pub/victim1',{sh:0});
console.log('خسارة',await S('attack1','hit',{...h,ap:5e5}));await new Promise(f=>setTimeout(f,2100));
console.log('تعزيز',await S('allyof1','rein',{to:'victim1',n:10000,pw:1e6}),(await S('allyof1','rein',{to:'victim1',n:1,pw:1})).err,(await S('attack1','rein',{to:'victim1',n:1,pw:1})).err);
console.log('مع التعزيز',await S('attack1','hit',h));console.log('سريع',(await S('attack1','hit',h)).err);await new Promise(f=>setTimeout(f,2100));
console.log('فوز ١',await S('attack1','hit',{...h,ap:4e6}));await new Promise(f=>setTimeout(f,2100));console.log('فوز ٢',await S('attack1','hit',{...h,ap:4e6,cap:3e6}));await new Promise(f=>setTimeout(f,2100));console.log('فوز ٣ (المفروض الباقي بس)',await S('attack1','hit',{...h,ap:4e6,cap:3.5e6}));
console.log('حالة',await S('victim1','st'));console.log('تجسس',await S('attack1','spy',h));console.log('إصلاح',await S('victim1','fix'),(await S('victim1','fix')).err,'إطفاء',await S('victim1','douse'));
const I=await db('users/victim1/inbox');console.log('البريد',I.length,I.map(([k,d])=>d.cmd||d.t));const hs=I.filter(([,d])=>d.cmd==='hit').map(([,d])=>d);console.log('مجموع المنهوب طعام',hs.reduce((a,d)=>a+(d.r.food||0),0),'(الحد ٤ مليون)');
await set('users/victim1',{sahra_city:city({hitAt:Date.now(),res:{food:1e6}})});await new Promise(f=>setTimeout(f,2100));console.log('بعد التطبيق',await S('attack1','hit',{...h,ap:4e6}));
await set('srv/victim1',{du:100,bu:Date.now()+1e6,dt:Date.now()-2e5});const o=await db('pub/victim1');console.log('متانة صفر',(await S('attack1','hit',h)).err??'', 'من',o.x,o.y);await new Promise(f=>setTimeout(f,2100));const z=await S('attack1','hit',h);const n=await db('pub/victim1');console.log('إلى',n.x,n.y,z.err||'','الخانة القديمة',await db('cells/30_25'));
console.log('رجوع التعزيز',await S('allyof1','rback',{to:'victim1'}),await S('allyof1','rback',{to:'victim1'}),(await db('srv/victim1')).rf);process.exit()
