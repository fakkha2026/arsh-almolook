# صفحة أوصاف الخريطة الجديدة: كل مربعين بصورة (تنبني منها tools/khareeta.html)
import html
LAYOUT=['سلسلة طويلة منحنية يسار، وسلسلتان قصيرتان يمين','سلسلة على شكل زاوية في الوسط، وسلسلتان في ركنين متقابلين','ثلاث سلاسل مائلة متوازية بينها ممرات واسعة',
 'سلسلة بالعرض في الأعلى، وسلسلتان مائلتان في الأسفل','سلسلتان على شكل قوسين متقابلين، وجبل منفرد ضخم','سلسلة على شكل S، وسلسلة قصيرة في كل طرف']
ARENA={8,11}; DONE={5}
def prompt(n):
    r,c=(n-1)//3,(n-1)%3
    sides=[s for s,on in (('العلوية',r==0),('السفلية',r==5),('اليسرى',c==0),('اليمنى',c==2)) if on]
    p=['ارسم خريطة جديدة للعبة استراتيجية مثل ألعاب الممالك على الجوال. الصورة المرفقة للأسلوب والألوان فقط، لا تنسخ أماكن الجبال أو الطرق منها.','',
     'المقاس والوضوح:','- صورة عريضة بنسبة 2:1.','- أعلى دقة ووضوح ممكن (4K)، تفاصيل حادة بدون أي تغبيش.','',
     'زاوية النظر:','- منظر من الأعلى بميلان 45 درجة، تبان واجهات الجبال كاملة من القاعدة إلى القمة.','- ارسم الجبال والأشجار أطول من الطبيعي بمرة ونصف.','- بدون خط أفق أو سماء، وحجم الأشياء واحد في أعلى الصورة وأسفلها.','',
     'التصميم:',f'- {LAYOUT[(n-1)%len(LAYOUT)]}.','- جبال شاهقة وضخمة بقمم مدببة حادة متفاوتة، أطول من أشجار الصنوبر بأربع مرات على الأقل.','- ممرات واسعة مفتوحة، وأغلب الصورة أرض عشب مفتوحة لأن اللاعبين يبنون فيها قلاعهم.','- ظل واضح لكل جبل، وصخور صغيرة وصنوبر عند القاعدة.','',
     'الطرق:','- طرق ترابية رفيعة تتصل ببعضها وتمر من الممرات.']
    ex=[]
    if c>0: ex.append('منتصف الحافة اليسرى')
    if c<2: ex.append('منتصف الحافة اليمنى')
    if r>0: ex.append('الحافة العلوية عند ربع العرض وعند ثلاثة أرباعه')
    if r<5: ex.append('الحافة السفلية عند ربع العرض وعند ثلاثة أرباعه')
    p+=['- يخرج طريق من: '+'، و'.join(ex)+'.','','الحواف:']
    if sides:
        p+=[f'- على الحافة {s} سلسلة جبال متصلة بدون أي فتحة، بطول الحافة كلها (هذا حد العالم).' for s in sides]
        p+=['- باقي الحواف عشب فقط بلون متساوٍ، لا يلمسها جبل ولا شجرة.']
    else: p+=['- لا جبل ولا شجرة تلمس حواف الصورة، حول الأطراف الأربعة عشب فقط بلون متساوٍ.']
    p+=['','الأسلوب:','- نفس رسم ولون صخور وعشب العينة، ونفس اتجاه الإضاءة.','- بدون مبانٍ أو قلاع أو أشخاص أو ماء أو سحب أو كتابة أو إطار.','- لا تكرر نفس الجبل.']
    return '\n'.join(p)
cells=''.join(f'<div class="c {"a" if n in ARENA else "d" if n in DONE else ""}">{"الساحة" if n in ARENA else str(n)+(" ✓" if n in DONE else "")}</div>' for n in range(1,19))
cards=''.join(f'<section><h2>صورة {n}</h2><button onclick="cp(this,{n})">نسخ الوصف</button><details><summary>عرض الوصف</summary><pre id="p{n}">{html.escape(prompt(n))}</pre></details></section>' for n in range(1,19) if n not in ARENA|DONE)
page=f'''<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>أوصاف الخريطة</title>
<style>body{{font-family:sans-serif;background:#1d1730;color:#f4f0ff;margin:0;padding:16px;max-width:640px;margin:auto}}.g{{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;direction:ltr}}.c{{aspect-ratio:2;display:flex;align-items:center;justify-content:center;background:#3b2f63;border-radius:6px}}.a{{background:#7a2b22}}.d{{background:#2f6b3a}}section{{background:#2a2147;border-radius:10px;padding:12px;margin:12px 0}}h2{{margin:0 0 8px;font-size:18px}}button{{font-size:18px;padding:10px 18px;border:0;border-radius:8px;background:#f0b23c;color:#221a05;width:100%}}pre{{white-space:pre-wrap;font-family:inherit}}summary{{margin-top:8px}}</style>
<h1>أوصاف الخريطة الجديدة</h1><p>كل صورة = مربعين. أرفق «عينة أسلوب الجبال»، وافتح محادثة جديدة في جيمني لكل صورة.</p><div class="g">{cells}</div>{cards}
<script>function cp(b,n){{var t=document.getElementById("p"+n).textContent;var done=function(){{b.textContent="انتسخ ✓"}};var old=function(){{var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove();done()}};navigator.clipboard?navigator.clipboard.writeText(t).then(done,old):old()}}</script></html>'''
open(__file__.replace('awsaf_khareeta.py','khareeta.html'),'w').write(page)
