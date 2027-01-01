import sys,subprocess,openpyxl; sys.path.insert(0,'gen')
from wz import FONT,AR
subprocess.run('soffice --headless --convert-to xlsx:"Calc MS Excel 2007 XML" --outdir c b.xlsx',shell=True,cwd='xl',capture_output=True)
w=openpyxl.load_workbook('xl/c/b.xlsx',data_only=True)
an,g,pl=w['التحليل'],w['الدرجات'],w['الخطة العلاجية']
pc=lambda v:AR(f'{round(float(v)*100)}%')
C={'متقدم':'#DDF0E4','متمكن':'#DFE8F8','يحتاج دعمًا':'#FFF3D0','علاجي':'#FBE0DF'}
css=FONT+"""*{box-sizing:border-box;margin:0;padding:0}body{font:400 19px/1.4 P;direction:rtl;color:#16241c;width:1000px}.x{width:1000px;height:650px;background:#fff;position:relative;overflow:hidden}
.h{background:#005C2F;color:#fff;height:56px;display:flex;justify-content:space-between;align-items:center;padding:0 24px;font-weight:700;font-size:23px}.h span{font-weight:400;font-size:18px}
.t{position:absolute;inset:auto 0 0;height:46px;background:#EEF1EF;display:flex;gap:4px;padding:0 16px;font-size:17px;border-top:1px solid #cfd6d2}.t i{font-style:normal;padding:9px 18px}.t i.on{background:#fff;font-weight:700;color:#005C2F;border-bottom:5px solid #005C2F}
.c{padding:18px 24px}h3{background:#005C2F;color:#fff;text-align:center;font-size:22px;padding:7px;margin-bottom:12px}
table{width:100%;border-collapse:collapse}th{background:#005C2F;color:#fff;font-weight:600;padding:6px;font-size:18px}td{border:1px solid #BFE0CD;text-align:center;padding:3px 6px}td.k{background:#E6F6EE;font-weight:600;text-align:right;padding-inline-start:12px}.g{display:grid;gap:18px}.b{font-weight:700;color:#005C2F}
"""
T=['الإعدادات','الدرجات','التحليل','الخطة العلاجية','صفحة الشاهد']
S=lambda on,b:f'<div class="x"><div class="h">محلل نتائج الطلاب<span>Excel</span></div><div class="c">{b}</div><div class="t">'+''.join(f'<i class="{"on" if t==on else ""}">{t}</i>' for t in T)+'</div></div>'
k=''.join(f'<tr><td class="k">{an.cell(r,1).value}</td><td class="b">{pc(an.cell(r,2).value) if 5<=r<=8 else AR(int(an.cell(r,2).value))}</td></tr>' for r in range(4,10))
cat=''.join(f'<tr><td style="background:{C[an.cell(r,4).value]};font-weight:600">{an.cell(r,4).value}</td><td>{AR(int(an.cell(r,5).value))}</td><td>{pc(an.cell(r,6).value)}</td></tr>' for r in range(4,8))
sk=[(an.cell(r,1).value,float(an.cell(r,2).value)) for r in range(13,17)]
V=[int(an.cell(r,5).value) for r in range(4,8)]; m=max(V)
ch='<svg viewBox="0 0 440 200" width="440" height="172">'+''.join(f'<rect x="{440-(i+1)*108+22}" y="{160-v/m*125:.0f}" width="62" height="{v/m*125:.0f}" fill="#0A7F47"/><text x="{440-(i+1)*108+53}" y="{152-v/m*125:.0f}" text-anchor="middle" font-weight="700" font-size="20">{AR(v)}</text><text x="{440-(i+1)*108+53}" y="186" text-anchor="middle" font-size="18">{an.cell(4+i,4).value}</text>' for i,v in enumerate(V))+'<path d="M0 161h440" stroke="#8aa396"/></svg>'
bars=''.join(f'<div style="display:grid;grid-template-columns:140px 1fr 56px;gap:10px;align-items:center;margin-bottom:12px"><span>{n}</span><u style="display:block;height:24px;background:#E6F6EE"><s style="display:block;height:24px;width:{v*100:.0f}%;background:#0A7F47"></s></u><b class="b">{pc(v)}</b></div>' for n,v in sk)
p1=S('التحليل',f'<h3>تحليل النتائج</h3><div class="g" style="grid-template-columns:1fr 1fr"><table><tr><th>المؤشر</th><th>القيمة</th></tr>{k}</table><table style="align-self:start"><tr><th>الفئة</th><th>العدد</th><th>النسبة</th></tr>{cat}</table><div><b>متوسط الإتقان لكل مهارة</b><div style="margin-top:10px">{bars}</div></div><div><b>توزيع الطلبة على الفئات</b>{ch}</div></div>')
rows=[[c.value for c in r] for r in g.iter_rows(min_row=5,max_row=14,min_col=1,max_col=11)]
p2=S('الدرجات','<h3>درجات الطلبة</h3><table><tr><th>#</th><th>الطالب/ة</th>'+''.join(f'<th>{n}</th>' for n,_ in sk)+'<th>المجموع</th><th>النسبة</th><th>الفئة</th></tr>'+''.join(f'<tr><td>{AR(r[0])}</td><td>{r[1]}</td>'+''.join(f'<td style="background:#FBF7F0">{AR(int(v))}</td>' for v in r[2:6])+f'<td class="b">{AR(int(r[7]))}</td><td>{pc(r[8])}</td><td style="background:{C[r[9]]}">{r[9]}</td></tr>' for r in rows)+'</table>')
PR=[[c.value for c in r] for r in pl.iter_rows(min_row=4,max_row=8,min_col=1,max_col=4)]
ACT={'الفهم القرائي':'أسئلة فهم قصيرة بعد كل فقرة','القراءة الجهرية':'قراءة ثنائية مع زميل','معاني المفردات':'بطاقات كلمات من الدرس','الإملاء':'إملاء قصير لكل قاعدة'}
p3=S('الخطة العلاجية','<h3>الخطة العلاجية: الأسماء تُسحب تلقائيًا</h3><table><tr><th>#</th><th>الطالب/ة</th><th>النسبة قبل</th><th>أضعف مهارة</th><th>الإجراء العلاجي</th><th>النسبة بعد</th></tr>'+''.join(f'<tr style="height:52px"><td>{AR(int(r[0]))}</td><td>{r[1]}</td><td class="b">{pc(r[2])}</td><td style="background:#E6F6EE">{r[3]}</td><td style="background:#FBF7F0">{ACT[r[3]]}</td><td style="background:#FBF7F0"></td></tr>' for r in PR)+'</table><p style="margin-top:18px;color:#4a5b51">الخانات الكريمية تعبّيها أنت، والخضراء تنحسب لحالها.</p>')
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); q=b.new_page(viewport=dict(width=1000,height=650),device_scale_factor=1.2)
    q.set_content(f'<meta charset=utf-8><style>{css}</style><body dir=rtl>{p1}{p2}{p3}'); q.evaluate('document.fonts.ready')
    for i,e in enumerate(q.query_selector_all('.x')): e.screenshot(path=f'img/analyzer-{i+1}.png'); print(e.evaluate("e=>e.querySelector('.c').getBoundingClientRect().height"))
