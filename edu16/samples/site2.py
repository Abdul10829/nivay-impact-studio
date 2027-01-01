import sys,subprocess,glob,os,re,base64; sys.path.insert(0,'gen'); sys.path.insert(0,'rt'); os.environ['NV_BLUE']='1'
import hawiya
from PIL import Image
from wz import *
from playwright.sync_api import sync_playwright
W=1588
def pdf(k): L=glob.glob(f'out/{k}/*.pdf'); L.sort(key=os.path.getmtime); return L[-1]
def pg(k,n,o): subprocess.run(['pdftoppm','-f',str(n),'-l',str(n),'-singlefile','-png','-scale-to-x',str(W),'-scale-to-y','2246',pdf(k),f'big/{o}'],check=True)
for k,n,o in [('rt1',1,'impact-2'),('rt1',2,'impact-3'),('rt1',8,'impact-4'),('rt1',1,'impact-advanced-2'),('bc',1,'impact-evidence-2'),('bc',2,'impact-evidence-3'),('bc',8,'impact-evidence-4'),('rt1',1,'season-bundle-3'),('rt1',2,'season-bundle-4'),('rt7',1,'school-programs-1'),('rt7',2,'school-programs-2'),('rt7',4,'school-programs-3')]: pg(k,n,o)
card=open('out/rt1/card.txt').read(); D=[(int(AR2(a)),int(AR2(b))) for a,b in re.findall(r'[٠-٩]+\) ([٠-٩]+) - ([٠-٩]+)',card)] if False else [(int(a),int(b)) for a,b in re.findall(r'[٠-٩]+\) ([٠-٩]+) - ([٠-٩]+)',card)]
assert len(D)==24
raw=lambda H,R:f'<section class="pg" style="background:#fff"><div style="padding:40px 54px 0"><h1 style="font-size:34px;color:#1C2A36">قبل: درجاتك زي ما هي</h1><p style="color:#565F68;margin-bottom:14px">ملف Excel أو صورة الكشف</p><table class="rw"><tr>{"".join(f"<th>{h}</th>" for h in H)}</tr>{"".join("<tr>"+"".join(f"<td>{AR(c)}</td>" for c in r)+"</tr>" for r in R)}</table></div></section>'
RC='.rw th{background:#ECEEF0;color:#333;border:1px solid #cfd4d8;text-align:center!important}.rw td{border:1px solid #cfd4d8;background:#fff!important;padding:3px 8px;font-size:19px;line-height:1.45}'
r1=raw(['الاسم','القبلي من ٢٠','البعدي من ٢٠'],[(f'طالب {i+1}',a,b) for i,(a,b) in enumerate(D)])
q=lambda t,u:f'<div style="text-align:center"><div style="border:2px solid #3E6EA5;border-radius:10px;padding:12px;display:inline-block">{qr(u).replace("150","210")}</div><b style="display:block;color:#3E6EA5;margin-top:8px">{t}</b></div>'
L=[('الأمن والسلامة','live.html'),('التوجيه الصحي','qiyas-alathar.html'),('الثقافة والقراءة','shawahid-aladaa.html'),('المبادرات الطلابية','taqrir-barnamaj.html')]
qp=page('تقرير برامج الفصل الأول','التقرير الختامي','<h2>شواهد البرامج</h2><p class="note" style="margin-bottom:26px">كل باركود في ملفك يفتح شواهد برنامجه. وهنا يفتح صفحة نموذج.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:34px">'+''.join(q(t,'https://edu.nivay.store/'+u) for t,u in L)+'</div>','اسم المدرسة',6,6).replace('صفحة ٦ من ٦','الشواهد')
exec(open('gen/xl.py').read().split('from playwright')[0].split("subprocess.run(")[0]); exec("\n".join(l for l in open('gen/xl.py').read().split('from playwright')[0].split('\n') if not l.startswith('subprocess') and not l.startswith('import')))
xs=css.replace('height:650px','height:1414px').replace('padding:3px 6px}td.k','padding:9px 8px}td.k').replace('font:400 19px','font:400 22px')
rows=[[c.value for c in r] for r in g.iter_rows(min_row=5,max_row=28,min_col=1,max_col=11)]
P2=S('الدرجات','<h3>درجات الطلبة</h3><table>'+p2.split('<table>')[1].split('</tr>')[0]+'</tr>'+''.join(f'<tr><td>{AR(r[0])}</td><td>{r[1]}</td>'+''.join(f'<td style="background:#FBF7F0">{AR(int(v))}</td>' for v in r[2:6])+f'<td class="b">{AR(int(r[7]))}</td><td>{pc(r[8])}</td><td style="background:{C[r[9]]}">{r[9]}</td></tr>' for r in rows)+'</table>')
P1=p1.replace('grid-template-columns:1fr 1fr">','grid-template-columns:1fr;gap:34px">').replace('width="440" height="172"','width="700" height="312"')
P1=P1.replace('<b>توزيع','<b style="display:block">توزيع'); P3=p3.replace('height:52px','height:96px')
with sync_playwright() as p:
    b=p.chromium.launch(); z=b.new_page(viewport=dict(width=794,height=1123),device_scale_factor=2)
    z.set_content(doc([r1,qp],RC)); z.evaluate('document.fonts.ready'); E=z.query_selector_all('.pg')
    for o in('impact-1','impact-evidence-1','season-bundle-1'): E[0].screenshot(path=f'big/{o}.png')
    E[1].screenshot(path='big/school-programs-4.png')
    import glob as G
    z.goto('file://'+os.path.abspath(G.glob('out/rt2/*.src.html')[0])); z.evaluate("Promise.all([...document.fonts].map(f=>f.load())).then(()=>1)")
    K=z.evaluate("DATA.rows.map(r=>r.k.map(Number))"); SK=z.evaluate("DATA.skills.map(s=>s.n)")
    z.evaluate('GO()'); z.wait_for_timeout(400); hawiya.paint(z); z.wait_for_timeout(300)
    for n,o in((4,'impact-advanced-3'),(5,'impact-advanced-4'),(8,'impact-advanced-5'),(7,'season-bundle-5')): z.query_selector_all('.page')[n-1].screenshot(path=f'big/{o}.png')
    y=b.new_page(viewport=dict(width=794,height=1123),device_scale_factor=2); y.set_content(doc([raw(['الاسم']+SK,[[f'طالب {i+1}']+r for i,r in enumerate(K)])],RC)); y.evaluate('document.fonts.ready'); y.query_selector('.pg').screenshot(path='big/impact-advanced-1.png')
    q_=b.new_page(viewport=dict(width=1000,height=1414),device_scale_factor=1.588); q_.set_content(f'<meta charset=utf-8><style>{xs}</style><body dir=rtl>{P2}{P1}{P3}'); q_.evaluate('document.fonts.ready')
    for i,e in enumerate(q_.query_selector_all('.x')): e.screenshot(path=f'big/analyzer-{i+1}.png')
    import shutil; shutil.copy('big/analyzer-2.png','big/season-bundle-2.png')
    b.close()
wm=Image.open('gen/wm.png').convert('RGBA').resize((1588,2247)).crop((0,0,1588,2246)); wm.putalpha(wm.getchannel('A').point(lambda v:int(v*.075)))
for f in sorted(glob.glob('big/*.png')):
    n=os.path.basename(f)[:-4]; m=Image.open(f).convert('RGBA'); m=m.resize((1588,2246),Image.LANCZOS); m.alpha_composite(wm); m=m.convert('RGB')
    for w in(1588,800,400):
        o=f'ss/site/img/{n}-{w}.webp'; assert os.path.exists(o),o; h=Image.open(o).height; m.resize((w,h),Image.LANCZOS).save(o,quality=84,method=6)
    print(n,end=' ')
