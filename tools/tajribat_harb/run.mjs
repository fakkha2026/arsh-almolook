import http from 'http';import W from './t.mjs';
export const DB=new Map();let clk=1;const val=v=>JSON.parse(JSON.stringify(v));
const gp=(o,p)=>p.reduce((a,k)=>a&&a[k]&&(a[k].mapValue?a[k].mapValue.fields||{}:a[k]),o);
function setP(F,path,src){const ks=path.split('.');let d=F,s=src;for(let i=0;i<ks.length-1;i++){if(!d[ks[i]]||!d[ks[i]].mapValue)d[ks[i]]={mapValue:{fields:{}}};d[ks[i]].mapValue.fields=d[ks[i]].mapValue.fields||{};d=d[ks[i]].mapValue.fields;s=s&&s[ks[i]]&&s[ks[i]].mapValue?s[ks[i]].mapValue.fields||{}:undefined}const k=ks.at(-1);if(s&&s[k]!==undefined)d[k]=val(s[k]);else delete d[k]}
const rf=globalThis.fetch;globalThis.fetch=async(u,o={})=>{u=String(u);if(!u.includes('firestore'))return rf(u,o);const R=(b,s=200)=>new Response(JSON.stringify(b),{status:s});
 await new Promise(f=>setTimeout(f,Math.random()*15));
 if(u.endsWith(':commit')){const w=JSON.parse(o.body).writes;const nm=x=>(x.update?x.update.name:x.delete).split('/documents/')[1];
  for(const x of w){const c=x.currentDocument;if(!c)continue;const d=DB.get(nm(x));if('exists'in c&&c.exists!==!!d)return R({e:'FAILED_PRECONDITION'},409);if(c.updateTime&&(!d||d.t!==c.updateTime))return R({e:'FAILED_PRECONDITION'},400)}
  for(const x of w){const n=nm(x);if(x.delete){DB.delete(n);continue}const old=DB.get(n);let F;if(x.updateMask){F=old?val(old.f):{};for(const p of x.updateMask.fieldPaths)setP(F,p.replaceAll('`',''),x.update.fields)}else F=x.update.fields;DB.set(n,{f:F,t:'t'+(++clk)})}return R({})}
 const path=u.split('/documents/')[1].split('?')[0],d=DB.get(path);if(d)return R({name:'x/'+path,fields:d.f,updateTime:d.t});
 if(path.split('/').length%2){const docs=[...DB].filter(([k])=>k.startsWith(path+'/')&&k.split('/').length===path.split('/').length+1).map(([k,v])=>({name:'x/'+k,fields:v.f,updateTime:v.t}));return R({documents:docs})}return R({},404)};
const V=v=>v===null||v===undefined?{nullValue:null}:typeof v==='number'?(Number.isInteger(v)?{integerValue:String(v)}:{doubleValue:v}):typeof v==='string'?{stringValue:v}:Array.isArray(v)?{arrayValue:{values:v.map(V)}}:{mapValue:{fields:Fd(v)}},Fd=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,V(v)]));
const U=v=>'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:'stringValue'in v?v.stringValue:'booleanValue'in v?v.booleanValue:'mapValue'in v?Uf(v.mapValue.fields||{}):'arrayValue'in v?(v.arrayValue.values||[]).map(U):null,Uf=f=>Object.fromEntries(Object.entries(f).map(([k,v])=>[k,U(v)]));
const put=(k,o)=>DB.set(k,{f:Fd(o),t:'t'+(++clk)});
put('alliances/A1',{nm:'النمور',tg:'NMR',lead:'u1',n:3});[['u1','سعد',5],['u2','فهد',1],['u3','خالد',1]].forEach(([u,nm,r])=>{put('pub/'+u,{nm,aid:'A1',ar:r,al:'NMR',an:'النمور',pw:5e6,th:20,civ:'fr',at:Date.now()});put('alliances/A1/mem/'+u,{r,j:1})});
put('pub/u9',{nm:'غازي',al:'WLF',an:'الذئاب',aid:'B1',ar:5,pw:5e6,th:20,civ:'fr',at:Date.now()});put('alliances/B1',{nm:'الذئاب',tg:'WLF',lead:'u9',n:1});put('alliances/B1/mem/u9',{r:5,j:1});
http.createServer(async(q,s)=>{const C={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'};if(q.method==='OPTIONS'){s.writeHead(200,C);return s.end()}let b='';for await(const c of q)b+=c;
 if(q.url.startsWith('/db?')){const p=decodeURIComponent(q.url.slice(4)),n=p.split('/').length;const O=n%2?[...DB].filter(([k])=>k.startsWith(p+'/')&&k.split('/').length===n+1).map(([k,v])=>[k.split('/').at(-1),Uf(v.f)]):DB.has(p)?Uf(DB.get(p).f):null;s.writeHead(200,C);return s.end(JSON.stringify(O))}
 if(q.url==='/set'){const {p,o}=JSON.parse(b);const old=DB.has(p)?Uf(DB.get(p).f):{};put(p,{...old,...o});s.writeHead(200,C);return s.end('{}')}if(q.url==='/del'){DB.delete(JSON.parse(b).p);s.writeHead(200,C);return s.end('{}')}
 if(q.url==='/pw'){const d=DB.get('alliances/A1'),a=Uf(d.f);for(const r of Object.values(a.ral||{}))for(const u in r.j)r.j[u].pw=8e7;put('alliances/A1',a);s.writeHead(200,C);return s.end('{}')}
 if(q.url==='/ff'){const{ms}=JSON.parse(b);const d=DB.get('alliances/A1'),a=Uf(d.f);for(const r of Object.values(a.ral||{}))r.until-=ms;put('alliances/A1',a);s.writeHead(200,C);return s.end('{}')}
 const r=await W.fetch(new Request('http://x'+q.url,{method:q.method,headers:q.headers,body:b||undefined}),{});s.writeHead(r.status,{...C,'Content-Type':'application/json'});s.end(await r.text())}).listen(8200,()=>console.log('up'));
