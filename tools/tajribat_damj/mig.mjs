import {DB} from './run.mjs';const B='http://127.0.0.1:8200';const P=async(p,b,u)=>(await fetch(B+p,{method:'POST',headers:{Authorization:'Bearer '+(u||'')},body:JSON.stringify(b||{})})).json();
const set=(p,o)=>P('/set',{p,o}),db=async p=>(await fetch(B+'/db?'+p)).json(),W=t=>new Promise(f=>setTimeout(f,t));await W(300);
await set('config/world',{ms:1000,fx:'1217b',n:120});const N=120;
for(let i=0;i<N;i++){const cx=-43+Math.floor(Math.random()*142),cy=1+Math.floor(Math.random()*98),x=cx*10+5,y=cy*10+5,u='p'+i;await set('cells/'+cx+'_'+cy,{uid:u,x,y,t:1000+i});await set('pub/'+u,{nm:u,x,y,th:5});await set('srv/'+u,{tpA:2,tpR:5,c:1})}
await set('alliances/A1',{terr:{fort:{x:-200,y:300,end:5,dur:1800},flags:[{x:-185,y:300,end:5,dur:600},{x:500,y:500,end:5,dur:600}],farm:null,traps:[],ar:90000,at:Date.now(),rb:0}});
await set('alliances/B1',{terr:{fort:{x:500,y:470,end:5,dur:1800},flags:[],farm:null,traps:[],ar:90000,at:Date.now(),rb:0}});
let r;for(let i=0;i<40;i++){r=await P('/home',{},'p'+(i%5));const w=await db('config/world');if(String(w.fx).startsWith('1230m')){console.log('خلصت بعد',i+1,'طلبات',w);break}}
const {okCell,over}=await (async()=>{const s=(await import('fs')).readFileSync('/tmp/sv/t.mjs','utf8');const i=s.indexOf('const PZP ='),j=s.indexOf('const inZone');return new Function("const MS=1000,CELL=10,PAL_AT=16*3600e3,PAL_DUR=6*3600e3,WK=7*864e5,palWk=n=>Math.floor((n-PAL_AT)/WK)*WK+PAL_AT,ctr=c=>c*CELL+CELL/2;"+s.slice(i,j)+"return {okCell,over:(a,b,x,y)=>Math.abs(a-x)<24&&Math.abs(b-y)<22,obs}")()})();
const C=(await db('cells')).map(x=>x[1]);const bad=C.filter(c=>!okCell(Math.floor(c.x/10),Math.floor(c.y/10))).length;let mm=0;for(const c of C){const p=await db('pub/'+c.uid);if(p.x!==c.x||p.y!==c.y)mm++}
let ov=0;for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)if(over(C[i].x,C[i].y,C[j].x,C[j].y))ov++;console.log('قلاع',C.length,'على مكان غلط',bad,'ما تطابق',mm,'أزواج متداخلة قبل الدخول',ov);
let mv=0;for(let i=0;i<N;i++){const q=await P('/home',{},'p'+i);if(q.err||!q.ok)console.log(q);if(q.comp)mv++}
const D=(await db('cells')).map(x=>x[1]);let o2=0;for(let i=0;i<D.length;i++)for(let j=0;j<i;j++)if(over(D[i].x,D[i].y,D[j].x,D[j].y))o2++;console.log('بعد الدخول',D.length,'متداخلة',o2,'تعويض',mv,'غلط',D.filter(c=>!okCell(Math.floor(c.x/10),Math.floor(c.y/10))).length);
console.log('A1',JSON.stringify((await db('alliances/A1')).terr));console.log('B1',JSON.stringify((await db('alliances/B1')).terr));
console.log('جديد',await P('/home',{x:-300,y:200},'new1'),'نقل لجبل',(await P('/move',{mode:'adv',x:500,y:500},'p1')).err,'عشوائي',await P('/move',{mode:'rnd'},'p1'));
// بناء بالجيش
const A=(await db('alliances/A1'));A.terr=null;await P('/del',{p:'alliances/A1'});delete A.terr;await set('alliances/A1',A);
let f=null;for(let x=100;x<900&&!f;x+=20)for(let y=100;y<900;y+=20){const q=await P('/aly/terr',{k:'fort',x,y,sp:1,army:1},'u1');if(q.terr){f=q.terr.fort;break}else if(!/bad_target|t_land/.test(q.err))console.log(q)}
console.log('حصن',f);const s1=await P('/aly/tbw',{k:'fort',x:f.x,y:f.y,on:1},'u2');console.log('وصل',(s1.terr.fort.end-Date.now())/1000|0,s1.terr.fort.bu);await P('/aly/tbw',{k:'fort',x:f.x,y:f.y,on:1},'u3');await P('/aly/tbw',{k:'fort',x:f.x,y:f.y,on:0},'u2');const s2=await P('/aly/tbw',{k:'fort',x:f.x,y:f.y,on:0},'u3');console.log('طلعوا',s2.terr.fort.rem,s2.terr.fort.end>Date.now()+1e10);process.exit()
