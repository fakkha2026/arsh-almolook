s=open('/tmp/c1.py').read()
a=s.index("  g.goto(U)");b=s.index("  # حساب كامل");c=s.index("  g.evaluate(\"__ct.selB");d=s.index("  print(er)\nfinally")
J='''()=>{for(let i=1;i<9999;i++){clearInterval(i);clearTimeout(i)}window.requestAnimationFrame=()=>0;
const a=[...document.querySelectorAll('.ardi')],w=a[0].parentElement,x0=parseFloat(a[0].style.left),y0=parseFloat(a[0].style.top);
document.documentElement.style.zoom=1;document.querySelectorAll('.cplate').forEach(e=>e.remove());document.getElementById('wks').style.display='none';document.documentElement.className='';
const h=document.createElement('div');h.id='HH';h.style.cssText='position:fixed;left:0;top:0;width:2560px;height:1440px;overflow:hidden;z-index:2147483647;background:#85a049';
const bl=document.getElementById('blds');document.querySelectorAll('#ov,#wks').forEach(e=>e.innerHTML='');
h.appendChild(w);document.documentElement.appendChild(h);
const W=11400,k=2560/W;w.style.cssText+=';position:absolute;left:0;top:0;transform-origin:0 0;transition:none;transform:scale('+k+') translate('+(-(x0+5040-W/2))+'px,'+(-(y0+2050-W*9/32))+'px)';
return [x0,y0,[...new Set([...bl.querySelectorAll('*')].map(e=>e.tagName+'.'+(e.getAttribute('class')||'')))].join(' '),[...w.children].map(e=>e.id+'.'+e.className).join(' ')]}'''
s=s[:a]+"  g.goto(U);g.wait_for_function('window.__ct&&__ct.S()',timeout=90000);g.wait_for_timeout(4000)\n"+s[b:c]+"  g.set_viewport_size({'width':2560,'height':1440});g.wait_for_timeout(1500);print(g.evaluate(JJ));g.wait_for_timeout(1500);g.screenshot(path='/tmp/a.png')\n"+s[d:]
s=s.replace("device_scale_factor=1.5","device_scale_factor=1")
JJ=J;exec(s)
