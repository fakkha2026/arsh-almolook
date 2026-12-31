import './shift.mjs';const WK=6048e5,AT=576e5,ws=Math.floor((__real()-AT)/WK)*WK+AT+WK,at=ms=>__off(ws+ms-__real());at(-3600e3);await import('./run.mjs');await new Promise(f=>setTimeout(f,300));
const B='http://127.0.0.1:8200',P=async(p,b,u)=>(await fetch(B+p,{method:'POST',headers:{Authorization:'Bearer '+(u||'')},body:JSON.stringify(b||{})})).json(),db=async p=>(await fetch(B+'/db?'+p)).json(),set=(p,o)=>P('/set',{p,o});
const PZ=(x,y)=>Math.hypot(x-500,y-500)<150;const us=[...Array(40)].map((_,i)=>'t'+i);for(const u of us){await set('pub/'+u,{nm:u,aid:'A1',pw:1e6});await set('srv/'+u,{tpA:3,tpR:1})}
for(const u of us){await P('/home',{x:200,y:200},u)}
const spots=[];for(let y=390;y<620;y+=13)for(let x=380;x<640;x+=17)if(Math.hypot(x-500,y-500)>50)spots.push([x,y]);
const go=async()=>{const c={};let i=0;for(const u of us)for(let k=0;k<7;k++){const [x,y]=spots[(i++*37)%spots.length];const j=await P('/move',{mode:'adv',x,y,pay:1},u);const e=j.err||'نجح';c[e]=(c[e]||0)+1;if(!j.err)break}return c};
console.log('قبل الحرب:',await go());at(60e3);console.log('وقت الحرب:',await go());let L=(await db('pub')).filter(([k])=>k[0]==='t').map(([,p])=>[p.x,p.y]);console.log('بالساحة',L.filter(p=>PZ(...p)).length,'متراكبة',L.filter((p,i)=>L.some((q,j)=>j>i&&Math.abs(p[0]-q[0])<24&&Math.abs(p[1]-q[1])<22)).length);
at(6*3600e3+60e3);for(let i=0;i<12;i++){await P('/home',{x:200,y:200},'t'+i);const n=(await db('pub')).filter(([k,p])=>k[0]==='t'&&PZ(p.x,p.y)).length;if(i<3||!n)console.log('بعد الحرب، باقي بالساحة:',n);if(!n)break;at(6*3600e3+60e3+(i+1)*21e3)}
L=(await db('pub')).filter(([k])=>k[0]==='t').map(([,p])=>[p.x,p.y]);console.log('متراكبة بعد النقل',L.filter((p,i)=>L.some((q,j)=>j>i&&Math.abs(p[0]-q[0])<24&&Math.abs(p[1]-q[1])<22)).length);process.exit()
