import re
s=open('map.js').read()
EX=open('/home/claude/ex_rle.txt').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a); assert n==cnt,(a[:80],n); s=s.replace(a,b)
rep("const MS=1000,KID=1,","const MS=1000,XMIN=-440/* ١٧ ديسمبر: الخريطة كبرت يسار ٤٤٠ (قطع اليسار الثمان) — الإحداثيات القديمة ما تغيرت، والعرض للاعب X+٤٤٠ */,DX=v=>Math.round(v)-XMIN,KID=1,")
rep("const m=img('gm_2.webp?v=2');if(!ready(m))return false;const k=m.naturalWidth/MS,[xa,xb,ya,yb]=view(2),x0=Math.max(0,xa)",
    "const m=img('gm_3.webp?v=1');if(!ready(m))return false;const k=m.naturalWidth/(MS-XMIN),[xa,xb,ya,yb]=view(2),x0=Math.max(XMIN,xa)")
rep("if(x1>x0&&y1>y0)c.drawImage(m,x0*k,y0*k,(x1-x0)*k,(y1-y0)*k,","if(x1>x0&&y1>y0)c.drawImage(m,(x0-XMIN)*k,y0*k,(x1-x0)*k,(y1-y0)*k,")
rep("for(let i=Math.max(0,Math.floor(x0/u));i<=Math.min(n-1,Math.floor((x1-.01)/u));i++)","for(let i=Math.max(Math.floor(XMIN/u),Math.floor(x0/u));i<=Math.min(n-1,Math.floor((x1-.01)/u));i++)")
rep("img(L[1]+i+'_'+j+'.webp?v=2')","img(L[1]+i+'_'+j+'.webp?v='+(i<=1?3:2))")
rep("img('gmt_'+(i>>1)+'_'+(j>>1)+'.webp?v=2')","img('gmt_'+(i>>1)+'_'+(j>>1)+'.webp?v='+((i>>1)<=0?3:2))")
rep("const x0=SX(0),y0=SY(0),x1=SX(MS),y1=SY(MS);\n c.save();c.beginPath();c.rect(x0,y0,x1-x0,y1-y0);c.clip();","const x0=SX(TL()?XMIN:0),y0=SY(0),x1=SX(MS),y1=SY(MS);\n c.save();c.beginPath();c.rect(x0,y0,x1-x0,y1-y0);c.clip();")
rep("c.rect(SX(0),SY(MS),MS*s,-MS*s);c.fill('evenodd');","c.rect(SX(XMIN),SY(MS),(MS-XMIN)*s,-MS*s);c.fill('evenodd');")
rep("else if(sd===2)edge(IN-T/2-off,u,-Math.PI/2,i);","else if(sd===2)edge(XMIN+IN-T/2-off,u,-Math.PI/2,i);")
rep("for(let t=-800;t<=MS+800;t+=190,i++){const u=t+sh;","for(let t=(sd===0||sd===2?XMIN:0)-800;t<=MS+800;t+=190,i++){const u=t+sh;")
rep("[[0,0,1,1],[MS,0,-1,1],[0,MS,1,-1],[MS,MS,-1,-1]]","[[XMIN,0,1,1],[MS,0,-1,1],[XMIN,MS,1,-1],[MS,MS,-1,-1]]")
rep("t=-450+r()*(MS+900),d=70+r()*430,x=sd===0?t:sd===1?MS+d:sd===2?t:-d,","t=-450+r()*(MS+900),d=70+r()*430,tx=XMIN-450+(t+450)*(MS-XMIN+900)/(MS+900),x=sd===0?tx:sd===1?MS+d:sd===2?tx:XMIN-d,")
rep("const minS=()=>TL()?Math.max(.55,Math.max(W,H)/MS*1.05):.55","const minS=()=>TL()?Math.max(.55,Math.max(W/(MS-XMIN),H/MS)*1.05):.55")
rep("const hx=Math.min(MS/2,W/2/cam.s),hy=Math.min(MS/2,H/2/cam.s*.8);cam.x=Math.max(hx,Math.min(MS-hx,cam.x));",
    "const hx=Math.min((MS-XMIN)/2,W/2/cam.s),hy=Math.min(MS/2,H/2/cam.s*.8);cam.x=Math.max(XMIN+hx,Math.min(MS-hx,cam.x));")
rep("function explored(x,y){if(x<0||y<0","function explored(x,y){if(x<(TL()?XMIN:0)||y<0")
rep("if(wx>2&&wy>2&&wx<MS-2&&wy<MS-2&&explored(wx,wy)<.4)scoutWin(wx,wy,x,y);else if(wx>2&&wy>2&&wx<MS-2&&wy<MS-2)landPop",
    "if(wx>XMIN+2&&wy>2&&wx<MS-2&&wy<MS-2&&explored(wx,wy)<.4)scoutWin(wx,wy,x,y);else if(wx>XMIN+2&&wy>2&&wx<MS-2&&wy<MS-2)landPop")
rep("function tpOk(x,y){if(x<10||","function tpOk(x,y){if(x<(TL()?XMIN:0)+10||")
rep("TPG={x:snap(Math.max(5,Math.min(MS-5,x)))","TPG={x:snap(Math.max((TL()?XMIN:0)+5,Math.min(MS-5,x)))")
rep("$('mgx').value=Math.round(cam.x);","$('mgx').value=DX(cam.x);")
rep("$('mfg').onclick=()=>{const x=+$('mfx').value,y=+$('mfy').value;if(!(x>=0&&y>=0&&x<=MS&&y<=MS))return G.toast('اكتب X و Y صح (٠–'+MS+')');",
    "$('mfg').onclick=()=>{const x=+$('mfx').value+XMIN,y=+$('mfy').value;if(!(x>=XMIN&&y>=0&&x<=MS&&y<=MS))return G.toast('اكتب X و Y صح (X ٠–'+(MS-XMIN)+'، Y ٠–'+MS+')');")
rep("const x=+$('mgx').value,y=+$('mgy').value;$('mgo').classList.remove('on');if(x>=0&&y>=0&&x<=MS&&y<=MS)flyTo",
    "const x=+$('mgx').value+XMIN,y=+$('mgy').value;$('mgo').classList.remove('on');if(x>=XMIN&&y>=0&&x<=MS&&y<=MS)flyTo")
s=s.replace('id="mfx" type="number" inputmode="numeric" min="0" max="${MS}"','id="mfx" type="number" inputmode="numeric" min="0" max="${MS-XMIN}"')
s=s.replace('id="mgx" type="number" inputmode="numeric" min="0" max="${MS}"','id="mgx" type="number" inputmode="numeric" min="0" max="${MS-XMIN}"')
n0=len(re.findall(r"X:\$\{",s))
s=re.sub(r"X:\$\{((?:[^{}]|\{[^{}]*\})*?)\}",lambda m:"X:${DX("+m.group(1)+")}",s)
print('X displays',n0, s.count("X:${DX("))
rep("\n gmBox=(x,y)=>{","\n EXK=(()=>{const r='"+EX+"'.split(','),a=new Uint8Array(126000);let p=0,v=0;for(const x of r){const n=parseInt(x,36);if(v)a.fill(1,p,p+n);p+=n;v^=1}return a})()/* ١٧ ديسمبر: عوائق الجزء الجديد يسار (x من -٤٤٠ لين ٦٤) ٢٥٢×٥٠٠ من صورة القطع */,\n BLK=(i,j)=>i<32?EXK[j*252+i+220]:(GMK[j*500+i]||BMK[j*500+i]),\n gmBox=(x,y)=>{")
rep("const i0=Math.max(0,Math.floor((x-14)/2)),i1=Math.min(499,Math.floor((x+14)/2)),j0=Math.max(0,Math.floor((y-14)/2)),j1=Math.min(499,Math.floor((y+6)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(GMK[j*500+i]||BMK[j*500+i])return true;return false}",
    "if(x<XMIN+6)return true;const i0=Math.max(-220,Math.floor((x-14)/2)),i1=Math.min(499,Math.floor((x+14)/2)),j0=Math.max(0,Math.floor((y-14)/2)),j1=Math.min(499,Math.floor((y+6)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(BLK(i,j))return true;return false}")
rep("gmHit=(x,y,d)=>{const i0=Math.max(0,Math.floor((x-d)/2)),i1=Math.min(499,Math.floor((x+d)/2)),j0=Math.max(0,Math.floor((y-d)/2)),j1=Math.min(499,Math.floor((y+d)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(GMK[j*500+i])return true;return false}",
    "gmHit=(x,y,d)=>{const i0=Math.max(-220,Math.floor((x-d)/2)),i1=Math.min(499,Math.floor((x+d)/2)),j0=Math.max(0,Math.floor((y-d)/2)),j1=Math.min(499,Math.floor((y+d)/2));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(i<32?EXK[j*252+i+220]:GMK[j*500+i])return true;return false}")
rep("const free=(x,y,d)=>{if(x<4||y<4","const free=(x,y,d)=>{if(x<(TL()?XMIN:0)+4||y<4")
rep(" /* وحوش الظلام: ٤٠ لكل مستوى (١–٣٠) موزعة على الخريطة كلها */",
""" /* ١٧ ديسمبر: الجزء الجديد يسار — مدن وهمية وبرابرة وموارد بنفس الكثافة (بعشوائية مستقلة عشان الباقي ما يتغير) */
 if(TL()){const r2=rng(5151),W2=-XMIN;for(let k=0;k<420*CAF*W2/MS;k++){const x=Math.round(XMIN+r2()*W2),y=Math.round(r2()*MS);if(free(x,y,CSZ()*10)&&!(GMON&&GTON===2&&gmBox(x,y)))city(x,y)}
  for(let k=0;k<2600*AF*W2/MS;k++){const x=Math.round(XMIN+r2()*W2),y=Math.round(r2()*MS);if(!free(x,y,3.2)||Math.hypot(x-H[0],y-H[1])<7)continue;
   if(r2()<.5){const d=Math.hypot(x-H[0],y-H[1]);const l=Math.max(1,Math.min(25,Math.round(1+d/14+r2()*3)));const o={k:'bar',x,y,lv:l};if(((x*73856093^y*19349663)>>>0)%8===0)o.f=1;bars.push(o);put(o)}
   else{const t=['food','wood','stone','gold'][Math.floor(r2()*r2()*4)];const l=1+Math.floor(r2()*r2()*4);const o={k:'res',x,y,t,lv:l,amt:(l*20000+Math.floor(r2()*8000))};res.push(o);put(o)}}}
 /* وحوش الظلام: ٤٠ لكل مستوى (١–٣٠) موزعة على الخريطة كلها */""")
open('map.js','w').write(s)
print('done')
