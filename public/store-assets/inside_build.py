import json,base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
css=open('/home/claude/store/new/a4.html').read(); css=css[css.index('@font'):css.index('*{box')]
LB='/home/claude/lib-wt/maktaba/files/'
G='/home/claude/shop/g/'
C={'280288676':(160,268,840,940),'1014897574':(160,268,840,940),'1230983768':(160,268,840,940)}
def uri(im):
    b=io.BytesIO();im.convert('RGB').save(b,'JPEG',quality=93);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
def lib(n): return uri(Image.open(LB+n+'.webp'))
def crop(f,box): return uri(Image.open(G+f).crop(box))
Y,GR,BL,PU,PK,SK,PE,NV='#FFC93C','#006C35','#1D5FAD','#6B2FD0','#FFD3E1','#CBE6FF','#F8B89A','#0E2F55'
dark={GR,BL,PU,NV}
J=[]
def two(p,t,s,a,b,c):J.append((p,t,s,[lib(a),lib(b)],c,'two'))
def one(p,t,s,a,c):J.append((p,t,s,[lib(a)],c,'one'))
def st(p,t,s,L,c):J.append((p,t,s,L,c,'st'))
D='نموذج ببيانات تجريبية'
two(538112779,'وش داخل التقرير؟','النتائج قبل وبعد، ودرجة كل طالب وطالبة',"impact-2","impact-5",GR)
two(1439490958,'التقرير ومعه شواهده','النتائج، ثم كل شاهد في صفحته',"impact-2","merge-3",BL)
two(1804490960,'تحليل كل مهارة','المهارات من الأضعف، ونتيجة كل طالب وطالبة',"skills-2","impact-3",Y)
two(764667607,'تقرير لكل صف','نتائج واضحة وتوصيات لكل فئة',"impact-2","impact-4",SK)
two(522099810,'تقرير لكل مادة','مقارنة قبل وبعد، ورسم لكل نتيجة',"impact-2","impact-3",PE)
two(1128181585,'أرقامك في جدول مرتب','القبلي والبعدي والفرق لكل صف',"impact-5","impact-4",SK)
two(173387322,'المدرسة كلها في تقرير','مقارنة ورسوم وترتيب حسب الأثر',"multi-2","multi-4",GR)
two(1776751760,'أثر كل برنامج بالأرقام','قبل وبعد، ونسبة الإتقان',"multi-3","multi-2",PU)
two(561712267,'كل برامجك بتصميم واحد','النتائج والشواهد بالباركود',"multi-2","program-4",Y)
two(1949454506,'البرامج واستباناتها','مقارنة البرامج ونتائج الاستبانة',"multi-2","survey-3",PK)
two(1330082203,'مبادرتك خطوة بخطوة','خطة التنفيذ، والشواهد، والاعتماد',"initiative-4","initiative-5",GR)
two(589247623,'وش نضيف لملفك؟','فهرس الشواهد وعناصر الأداء بالباركود',"merge-2","portfolio-3",Y)
two(1278999305,'وش تشمل الباقة؟','تقرير الأثر، واستبانة النشاط',"impact-2","survey-2",PK)
two(136214682,'وش تشمل الباقة؟','ملف الإنجاز، والمبادرة، وتقرير الأثر',"portfolio-3","initiative-2",PE)
two(166149035,'ملف مبادرتك بعد التعديل','الفكرة، والأهداف، وخطة التنفيذ',"initiative-3","initiative-4",PU)
two(1985508052,'كل شاهد في صفحته','فهرس وترقيم، والصور واضحة',"merge-2","merge-4",BL)
one(1398787345,'كذا تفتح من الجوال','رابط وباركود، والنتيجة تظهر لك',"vt-1",GR)
two(1092772250,'من داخل الملف','عناصر الأداء بتصميم يخصك',"portfolio-3","portfolio-5",SK)
two(827812471,'من داخل التقرير','الأهداف، والأدوات، والنتائج',"program-2","program-3",Y)
two(629284977,'الملف ومعه الإنفوجرافيك','ملخص المبادرة في صفحة، وتفاصيلها',"initiative-2","initiative-3",SK)
two(1673575216,'من داخل التقرير','خطوات الدرس، والنتائج، والشواهد',"lesson-2","lesson-3",BL)
two(241034746,'من داخل الملف','الفهرس، وكل بند بباركود شواهده',"admin-2","admin-3",PK)
one(83778300,'دعوة بهوية مدرستك','جاهزة للطباعة والإرسال',"invite-1",Y)
two(2135413250,'من داخل الاختبار','الأسئلة، ونموذج الإجابة',"test-3","test-5",PE)
one(2135282495,'كذا يشوفها الطلاب والطالبات','١٠ أسئلة من درسك',"qz-1",PU)
two(1700682799,'من داخل الاستبانة','العبارات، ثم النتائج محللة',"survey-2","survey-3",PK)
two(1305267236,'المبادرة باختبارها وشواهدها','الاختبار، والشواهد بالباركود',"test-3","initiative-5",Y)
two(989592454,'من داخل الخريطة','المهارات من الأضعف، وبطاقة لكل مهارة',"skills-2","skills-3",GR)
two(79716572,'اختبار ثم تقرير','القياس قبل وبعد، والنتيجة بالأرقام',"test-3","impact-2",BL)
two(1663764573,'من داخل الملف','السيرة، وعناصر الأداء بالباركود',"portfolio-2","portfolio-3",PU)
two(1615553743,'من داخل الخطة','المهارات الضعيفة، وجدول المتابعة',"remedial-2","remedial-4",BL)
two(122780193,'وش تشمل الباقة؟','تقرير الأثر، والخطة العلاجية، ومعهما المحلل',"impact-2","remedial-2",GR)
st(1346502741,'من داخل المحلل','إتقان كل مجال، وخطة التحسين',[lib('nafsx-1'),lib('nafsx-2')],BL)
R='لقطة من الملف، ببيانات تجريبية'
st(1846278379,'صفحة شاهد جاهزة','تطلع تلقائيًا من درجاتك',[crop('1846278379_8',(50,248,850,722))],GR)
st(280288676,'من داخل الملف','النقاط والمجموعات والواجبات في لوحة',[crop('280288676_7',C['280288676'])],Y)
st(1014897574,'من داخل الملف','وش المكتمل، ووش ناقصه شاهد',[crop('1014897574_7',C['1014897574'])],PK)
st(1230983768,'من داخل اللوحة','الحضور والواجبات والمهام في صفحة',[crop('1230983768_7',C['1230983768'])],SK)
st(1341439687,'من داخل الخطة','الاحتياج، والهدف، وموعد التطبيق',[crop('1341439687_5',(50,382,850,620))],SK)
st(1965031797,'من داخل النماذج','نماذج مرتبة، تعبّيها وتطبعها',[crop('1965031797_5',(96,234,800,770))],PE)
E1=crop('1600383827_5',(50,264,848,740));E2=crop('1517599883_6',(50,322,850,682))
st(1600383827,'من داخل السجل','العناصر الـ١١، ووش ينقصه شاهد',[E1],GR)
st(1517599883,'من داخل الملف','مؤشر جاهزية لكل عنصر',[E2],PU)
st(970508794,'من داخل الملف','أوامر جاهزة، تنسخها وتعبّي بياناتك',[crop('970508794_5',(134,232,764,772))],Y)
st(2032733739,'من داخل الباقة','مؤشر الجاهزية، وسجل الشواهد',[E2,E1],BL)
st(1170888724,'من داخل الباقة','مؤشر الجاهزية، وسجل الشواهد',[E2,E1],PE)
real={1846278379,280288676,1014897574,1230983768,1341439687,1965031797,1600383827,1517599883,970508794,2032733739,1170888724}
H='<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>'+css+'''*{box-sizing:border-box;margin:0}.b{width:1200px;height:1200px;position:relative;overflow:hidden;font-family:Plex;padding:64px 70px;color:#0E1F2C}.dk{color:#fff}h1{font-size:76px;line-height:1.25;font-weight:700}p{font-size:38px;line-height:1.5;margin-top:6px}.f{position:absolute;bottom:26px;right:70px;font-size:26px;z-index:9;background:#0E1F2C;color:#fff;padding:6px 20px;border-radius:10px}
.i{position:absolute;box-shadow:0 14px 40px rgba(0,0,0,.28);border-radius:10px;background:#fff}
.two .i{width:620px;top:300px}.two .i1{right:60px;transform:rotate(-2deg);z-index:2}.two .i2{left:-40px;top:370px;transform:rotate(3deg)}
.one .i{width:660px;top:300px;left:270px}
.st .z{position:absolute;left:70px;right:70px;top:290px;bottom:100px;display:flex;flex-direction:column;gap:30px;justify-content:center;align-items:center}.st .i{position:static;max-width:100%;max-height:100%;min-height:0;object-fit:contain}.st.n1 .i{width:1060px;height:800px;width:auto}.st.w .i{width:1060px;height:auto}.st.n2 .i{height:385px;width:auto}
</style>'''
import re
for p,t,s,L,c,k in J:
    im=[Image.open(io.BytesIO(base64.b64decode(x.split(',')[1]))) for x in L]
    w=' w' if len(L)==1 and im[0].width/im[0].height>1.35 else ''
    imgs=''.join(f'<img class="i i{n+1}" src="{x}">' for n,x in enumerate(L))
    if k=='st': imgs=f'<div class="z">{imgs}</div>'
    H+=f'<div class="b {k} n{len(L)}{w} {"dk" if c in dark else ""}" id="x{p}" style="background:{c}"><h1>{t}</h1><p>{s}</p>{imgs}<div class="f">{R if p in real else D}</div></div>'
open('n.html','w').write(H)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':1200});g.goto('file:///home/claude/shop/n/n.html');g.wait_for_timeout(1500)
    for j in J: g.locator('#x%d'%j[0]).screenshot(path=f'{j[0]}.jpg',type='jpeg',quality=90)
json.dump([j[0] for j in J],open('ids.json','w'))
W=Image.new('RGB',(9*265,((len(J)+8)//9)*265))
for i,j in enumerate(J): W.paste(Image.open(f'{j[0]}.jpg').resize((260,260)),(i%9*265,i//9*265))
W.save('/tmp/n.jpg',quality=88);print(len(J))
