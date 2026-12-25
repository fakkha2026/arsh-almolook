# صفحة أوصاف خريطة النجمة ٨×٨ (١٥ تصميم تغطي ٣٠ قطعة) — تنبني منها tools/khareeta.html
import html
# رمز: (الاسم، طولية؟، وصف الجبال، حواف ممتدة)
D={
'M':('سلسلة مائلة من فوق يسار لتحت يمين',0,'سلسلة جبال واحدة مائلة من أعلى اليسار إلى أسفل اليمين في وسط الصورة',()),
'N':('سلسلة مائلة من تحت يسار لفوق يمين',0,'سلسلة جبال واحدة مائلة من أسفل اليسار إلى أعلى اليمين في وسط الصورة',()),
'J':('سلسلة طولية بالنص',0,'سلسلة جبال واحدة تمتد من أعلى الصورة إلى أسفلها في الوسط، وتنتهي قبل الحافتين',()),
'O':('سلسلة بالعرض بالنص',0,'سلسلة جبال واحدة بالعرض في وسط الصورة، وتنتهي قبل الحافتين',()),
'A':('سهل فاضي',0,'بدون أي جبال: سهل عشب مفتوح فيه صخور صغيرة وثلاث أو أربع شجرات صنوبر متباعدة فقط',()),
'B':('حد الخريطة العلوي',0,'سلسلة جبال متصلة بدون فتحات على طول الحافة العلوية',('اليسرى','اليمنى')),
'C':('حد الخريطة السفلي',0,'سلسلة جبال متصلة بدون فتحات على طول الحافة السفلية، قممها كاملة وغير مقصوصة',('اليسرى','اليمنى')),
'D':('حد الخريطة اليسار',0,'سلسلة جبال متصلة بدون فتحات على طول الحافة اليسرى، من أعلى الصورة إلى أسفلها',('العلوية','السفلية')),
'E':('حد الخريطة اليمين',0,'سلسلة جبال متصلة بدون فتحات على طول الحافة اليمنى، من أعلى الصورة إلى أسفلها',('العلوية','السفلية')),
'F':('ركن فوق يسار',0,'سلسلة جبال متصلة على شكل زاوية: على طول الحافة العلوية وطول الحافة اليسرى',('اليمنى','السفلية')),
'G':('ركن فوق يمين',0,'سلسلة جبال متصلة على شكل زاوية: على طول الحافة العلوية وطول الحافة اليمنى',('اليسرى','السفلية')),
'H':('ركن تحت يسار',0,'سلسلة جبال متصلة على شكل زاوية: على طول الحافة السفلية وطول الحافة اليسرى',('اليمنى','العلوية')),
'I':('ركن تحت يمين',0,'سلسلة جبال متصلة على شكل زاوية: على طول الحافة السفلية وطول الحافة اليمنى',('اليسرى','العلوية')),
'K':('حد يسار طولي',1,'سلسلة جبال متصلة بدون فتحات على طول الحافة اليسرى',('العلوية','السفلية')),
'L':('حد يمين طولي',1,'سلسلة جبال متصلة بدون فتحات على طول الحافة اليمنى',('العلوية','السفلية')),
}
ORDER='MNJOABCDEFGHIKL'
AR=lambda i:str(i).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
NO=lambda k:AR(ORDER.index(k)+1)
def prompt(k):
    name,tall,mt,run=D[k]
    p=['ارسم قطعة من خريطة لعبة استراتيجية على الجوال. الصورة المرفقة هي الأسلوب المطلوب: نفس الصخور والعشب والأشجار ونفس زاوية الميلان ونفس الإضاءة بالضبط. لا تنسخ أماكن الجبال منها.','',
     'المقاس والوضوح:',f'- صورة {"طويلة بنسبة 1:2" if tall else "عريضة بنسبة 2:1"}.','- أعلى دقة ووضوح ممكن (4K)، حواف صخور حادة وتفاصيل عشب واضحة بدون أي تغبيش.','',
     'الميلان:','- منظر من الأعلى بميلان 45 درجة مثل ألعاب الممالك، تبان واجهة الجبل كاملة من القاعدة إلى القمة.','- الجبال والأشجار مرسومة أطول من الطبيعي بمرة ونصف.','- بدون سماء أو أفق، وحجم الأشياء واحد في أعلى الصورة وأسفلها.','',
     'الجبال:',f'- {mt}.']
    if k!='A': p+=['- جبال شاهقة جداً بقمم مدببة حادة متفاوتة، أعلى قمة أطول من شجرة الصنوبر بأربع إلى خمس مرات.','- ظل واضح على الأرض، وشجيرات وصخور صغيرة عند القاعدة فقط.']
    p+=['','ترتيب المساحة:','- المنظر مرتب ومريح للعين وغير مزدحم.','- أغلب الصورة أرض عشب مستوية وفاضية، لأن اللاعبين يضعون فيها قلاعهم وجيوشهم.','- الأشجار قليلة وعند قاعدة الجبل فقط، ولا شجر متفرق في العشب.','- طرق ترابية رفيعة وخفيفة تختفي قبل ما توصل لحواف الصورة.','','الحواف:']
    if k=='A': p=[x.replace('الأشجار قليلة وعند قاعدة الجبل فقط، ولا شجر متفرق في العشب.','الأشجار قليلة ومتباعدة.') for x in p]
    if run: p+=['- الجبال على حد الخريطة تكمل في الصورة المجاورة: عند الحافة '+' والحافة '.join(run)+' تستمر السلسلة إلى آخر الصورة بدون ما تنتهي.','- أي حافة ما عليها سلسلة تكون عشب فقط بلون متساوٍ.']
    else: p+=['- لا جبل ولا شجرة ولا طريق يلمس حواف الصورة. حول الأطراف الأربعة عشب فقط بلون متساوٍ.']
    p+=['','ممنوع: مبانٍ، قلاع، أشخاص، ماء، سحب، كتابة، إطار.']
    return '\n'.join(p)
# توزيع القطع على الخريطة (عمود، صف، عرض، ارتفاع)
rows=['FBBG','DA J E'.replace(' ',''),'DMNE','K..L','K..L','DNJE','DAME','HCCI']
cells=''
for r,row in enumerate(rows):
    if r in (3,4):
        if r==3: cells+=f'<div style="grid-area:4/1/6/2">{NO("K")}</div><div style="grid-area:4/8/6/9">{NO("L")}</div><div class="s" style="grid-area:4/4/6/6">الساحة</div>'
        a,b=('M','O') if r==3 else ('A','A')
        cells+=f'<div style="grid-area:{r+1}/2/{r+2}/4">{NO(a)}</div><div style="grid-area:{r+1}/6/{r+2}/8">{NO(b)}</div>'
    else:
        for c,k in enumerate(row): cells+=f'<div style="grid-area:{r+1}/{2*c+1}/{r+2}/{2*c+3}">{NO(k)}</div>'
cards=''
for i,k in enumerate(ORDER,1):
    cards+=f'<section><h2>{AR(i)}. {D[k][0]}</h2>{"<b>ابدأ بهذي وأرسلها لي قبل الباقي</b>" if i==1 else ""}<button onclick="cp(this,\'{k}\')">نسخ الوصف</button><details><summary>عرض الوصف</summary><pre id="p{k}">{html.escape(prompt(k))}</pre></details></section>'
page=f'''<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>أوصاف الخريطة</title>
<style>body{{font-family:sans-serif;background:#1d1730;color:#f4f0ff;margin:auto;padding:16px;max-width:640px}}.g{{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,9vw);max-width:100%;gap:2px;direction:ltr}}@media(min-width:640px){{.g{{grid-template-rows:repeat(8,58px)}}}}.g div{{display:flex;align-items:center;justify-content:center;background:#3b2f63;border-radius:4px}}.g .s{{background:#7a2b22}}section{{background:#2a2147;border-radius:10px;padding:12px;margin:12px 0}}h2{{margin:0 0 8px;font-size:18px}}h2 span{{float:left;color:#f0b23c}}b{{display:block;color:#8fe08f;margin-bottom:8px}}button{{font-size:18px;padding:10px 18px;border:0;border-radius:8px;background:#f0b23c;color:#221a05;width:100%}}pre{{white-space:pre-wrap;font-family:inherit}}summary{{margin-top:8px}}img{{width:100%;border-radius:8px}}</style>
<h1>خريطة النجمة ٨×٨</h1><p>١٥ تصميم تغطي الخريطة كلها. لكل تصميم: محادثة جديدة في جيمني، أرفق صورة الأسلوب، والصق الوصف.</p>
<h2>صورة الأسلوب (اضغط عليها مطولاً واحفظها)</h2><img src="newmap/jadeeda/05.jpg" alt="صورة الأسلوب"><h2>توزيع التصاميم</h2><div class="g">{cells}</div>{cards}
<script>function cp(b,n){{var t=document.getElementById("p"+n).textContent;var done=function(){{b.textContent="انتسخ ✓"}};var old=function(){{var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove();done()}};navigator.clipboard?navigator.clipboard.writeText(t).then(done,old):old()}}</script></html>'''
open(__file__.replace('awsaf_khareeta.py','khareeta.html'),'w').write(page)
