# صفحة أوصاف فيديو الأبطال الـ١٢ (صورة + وصف + زر نسخ) ← tools/fidyo.html
L=[('elodie','إيلودي','f','الراية','واللبس والراية','ترفع الراية فوق وتصرخ، ثم تطعن قدامها براس الراية'),
('bastian','باستيان','m','البوق','واللبس والبوق','ياخذ نفس وينفخ خدوده وينفخ بالبوق بقوة لقدام وجسمه يهتز'),
('gonzalo','غونزالو','m','الباب','واللبس وباب الخشب اللي عليه السهام','يرفع باب الخشب قدامه ويصدم فيه بقوة'),
('pedro','بيدرو','m','السيف','واللبس والسيف وقطعة الشطرنج الذهبية','طعنة مبارزة سريعة بالسيف لقدام ورجله متقدمة، وقطعة الشطرنج بيده الثانية'),
('valentina','فالنتينا','f','الرمح','واللبس والرمح الذهبي','تلف الرمح الذهبي وتطعن فيه لقدام بقوة وعباءتها تطير'),
('ganzo','غانزو','m','القوس','واللبس وقوس التنين الأحمر','يسحب القوس ويطلق السهام النارية لقدام، والقوس يبقى بيده'),
('bulat','بولات','m','الرمح','وفرو الذيب والرمح','يرفع الرمح بيدينه الثنتين فوق راسه ويضرب فيه لقدام وتحت بقوة'),
('sarna','سارنا','f','القوس','واللبس والقوس الفضي','تنط نطة خفيفة وتسحب القوس وتطلق سهم أزرق مضيء لقدام'),
('faris','فارس','m','الصقر على يده','والشماغ والقوس والصقر','يمد يده ويطلق الصقر لقدام، والصقر يضرب بمخالبه ويرجع على يده بدون ما يطلع من الصورة'),
('reem','ريم','f','الخنجرين','واللبس والخنجرين الذهبيين','تدور دورة سريعة وتضرب بالخنجرين ورا بعض لقدام'),
('thorgan','ثورغان','m','المطرقة والمنجنيق','واللبس والمطرقة النارية والمنجنيق الصغير على ظهره','يرفع المطرقة النارية فوق راسه ويضرب فيها قدامه، والمنجنيق يبقى على ظهره'),
('frida','فريدا','f','الفأس والدرع','واللبس وفأس الثلج والدرع','تصد بالدرع، ثم تضرب بفأس الثلج ضربة عريضة لقدام')]
CAM='الكاميرا من فوق بزاوية مايلة مثل ألعاب الاستراتيجية، وثابتة تماماً بدون حركة أو تقريب.'
def T(k,n,g,w,h,a):
  raml=' وبدون الرمل اللي حول رجولها.' if k=='reem' else ''
  bg='الخلفية وردي سادة #FF00FF، بدون ظل وبدون أرض وبدون غبار'+(' وبدون رمل' if k=='reem' else '')+' وبدون أعداء.'
  if g=='m':return f'هذا البطل بنفس الشكل والألوان {h} بالضبط مثل الصورة، بدون أي سلاح أو لبس جديد. {CAM} يمشي بمكانه كأنه على جهاز مشي وما يطلع من نص الصورة، والجسم كامل و{w} ظاهرين طول الوقت. الفيديو ٣ أجزاء بالترتيب: أول ٣ ثواني يمشي باتجاه تحت يمين ورجوله تتحرك خطوة خطوة. بعدها يلف ويعطينا ظهره ويمشي ٣ ثواني باتجاه فوق يمين. بعدها يلف لتحت يمين ويهاجم مرتين: {a}. {bg}'
  return f'هذي البطلة بنفس الشكل والألوان {h} بالضبط مثل الصورة، بدون أي سلاح أو لبس جديد.{raml} {CAM} تمشي بمكانها كأنها على جهاز مشي وما تطلع من نص الصورة، والجسم كامل و{w} ظاهرين طول الوقت. الفيديو ٣ أجزاء بالترتيب: أول ٣ ثواني تمشي باتجاه تحت يمين ورجولها تتحرك خطوة خطوة. بعدها تلف وتعطينا ظهرها وتمشي ٣ ثواني باتجاه فوق يمين. بعدها تلف لتحت يمين وتهاجم مرتين: {a}. {bg}'
c=''.join(f'<section><h2>{i+1}. {x[1]}</h2><img src="karton/bidaya_{x[0]}.png" alt="{x[1]}"><div class="b"><button data-s="karton/bidaya_{x[0]}.png" data-n="{x[1]}.png">احفظ الصورة</button><button class="c">انسخ الوصف</button></div><p>{T(*x)}</p></section>' for i,x in enumerate(L))
open('tools/fidyo.html','w').write('''<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>فيديوهات الأبطال</title><style>
body{margin:0;background:#262b62;color:#fff;font:17px/1.7 system-ui,sans-serif;padding:16px;max-width:560px;margin:auto}h1{font-size:23px;margin:4px 0}h2{font-size:21px;margin:0 0 8px}
.i{color:#c9cdf5;margin:0 0 16px}section{background:#343a80;border-radius:16px;padding:14px;margin-bottom:16px}section.ok h2:after{content:" ✓";color:#7ee08a}img{width:100%;border-radius:12px;display:block}
.b{display:flex;gap:8px;margin:10px 0}button{flex:1;min-height:48px;border:0;border-radius:12px;background:#7178dc;color:#fff;font:700 17px system-ui,sans-serif}button.c{background:#35a746}p{margin:0;font-size:15px;color:#e3e5fb;user-select:text;-webkit-user-select:text}</style>
<h1>فيديوهات الأبطال الـ12</h1><p class="i">لكل بطل: افتح محادثة جديدة، أرفق صورته، والصق وصفه.</p>'''+c+'''<script>
document.querySelectorAll('.c').forEach(b=>b.onclick=async()=>{const s=b.closest('section'),p=s.querySelector('p');let ok=1;try{await navigator.clipboard.writeText(p.textContent)}catch(e){const r=document.createRange();r.selectNodeContents(p);const g=getSelection();g.removeAllRanges();g.addRange(r);try{ok=document.execCommand('copy')}catch(e){ok=0}}b.textContent=ok?'انتسخ ✓':'انسخه يدوي';if(ok)s.classList.add('ok');setTimeout(()=>b.textContent='انسخ الوصف',1600)});
document.querySelectorAll('[data-s]').forEach(async b=>{let f;b.onclick=async()=>{try{f=f||new File([await(await fetch(b.dataset.s)).blob()],b.dataset.n,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=b.dataset.s;a.download=b.dataset.n;document.body.append(a);a.click();a.remove()}});
</script></html>''')
