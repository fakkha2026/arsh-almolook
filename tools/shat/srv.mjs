import './run.mjs';await new Promise(f=>setTimeout(f,300));
const B='http://127.0.0.1:8200',P=async(p,b,u)=>(await fetch(B+p,{method:'POST',headers:{Authorization:'Bearer '+(u||'')},body:JSON.stringify(b||{})})).json(),db=async p=>(await fetch(B+'/db?'+p)).json(),set=(p,o)=>P('/set',{p,o});
const us=[...Array(12)].map((_,i)=>'p'+i);for(const u of us)await set('pub/'+u,{nm:'لاعب '+u,th:u==='p11'?3:10,civ:'ar',al:'NMR'});
const e=j=>j.err||'تم';
console.log('١٠ مع بعض:',(await Promise.all(us.slice(0,10).map(u=>P('/wc/say',{tx:'هلا '+u},u)))).map(e).join(' '));
console.log('محفوظ',(await db('config/wchat')).m.length);
console.log('تكرار سريع:',e(await P('/wc/say',{tx:'x'},'p0')),'| قاعة ٣:',e(await P('/wc/say',{tx:'x'},'p11')),'| فاضي:',e(await P('/wc/say',{tx:'  '},'p10')));
await set('users/p10',{ban:-1});console.log('محظور:',e(await P('/wc/say',{tx:'x'},'p10')));await set('users/p10',{ban:0});
await P('/wc/say',{tx:'يا كلـب انت fuck you، كلبشة وكسبنا الحرب'},'p10');let m=(await db('config/wchat')).m;console.log('فلتر:',m.at(-1).tx);
const id=m.at(-1).i;for(const u of ['p1','p1','p2'])await P('/wc/rep',{i:id},u);console.log('بعد بلاغين:',(await db('config/wchat')).m.some(x=>x.i===id));await P('/wc/rep',{i:id},'p3');console.log('بعد ٣:',(await db('config/wchat')).m.some(x=>x.i===id));
console.log('حذف من لاعب:',e(await P('/wc/del',{i:m[0].i},'p1')),'| من المطور:',e(await P('/wc/del',{i:m[0].i},'o5js8T8pWJPMcrik4ny4H00LjZK2')),(await db('config/wchat')).m.length);
console.log('ترجمة:',JSON.stringify(await P('/wc/tr',{tx:'السلام عليكم، مين يبي تحالف قوي؟',to:'ru'},'p1')),e(await P('/wc/tr',{tx:'x y',to:'xx'},'p1')),e(await P('/wc/tr',{tx:'FAIL',to:'ru'},'p1')));
const r=[];for(let i=0;i<25;i++)r.push(e(await P('/wc/tr',{tx:'a'+i,to:'ar'},'p5')));console.log('حد الدقيقة:',r.filter(x=>x==='تم').length,r.at(-1));process.exit()
