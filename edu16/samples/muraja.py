# -*- coding: utf-8 -*-
"""ورقة المراجعة النصفية: python3 muraja.py بيانات.json مجلد   (صفحتان، نفس شكل النموذج المعروض)"""
import json,sys,os; from wz import *
def build(d):
    ach=''.join(f'<div class="row"><i>{AR(i+1)}</i><div><small>{a["element"]}</small><b>{AR(a["text"])}</b><em>الشاهد: {AR(a["proof"])}</em></div></div>' for i,a in enumerate(d['achievements']))
    ids=f'<div class="id"><div><span>{d.get("role","المعلم/ة")}</span><b>{d["teacher"]}</b></div><div><span>المدرسة</span><b>{d["school"]}</b></div><div><span>المادة والصف</span><b>{AR(d["class"])}</b></div><div><span>العام</span><b>{AR(d["year"])}</b></div></div>'
    p1=page('ورقة المراجعة النصفية','الأداء الوظيفي',ids+'<h2><i>١</i>أبرز المنجزات</h2>'+ach,d['teacher'],1,2)
    C={'عنده شاهد':'','يحتاج شاهدًا':'w','لم يبدأ':'n'}
    el=''.join(f'<tr><td>{AR(i+1)}&ensp;{e[0]}</td><td><span class="chip {C[e[1]]}">{e[1]}</span></td></tr>' for i,e in enumerate(d['elements']))
    n=sum(e[1]=='عنده شاهد' for e in d['elements'])
    q=d.get('link'); qb=f'<div class="qb">{qr(q)}<div><h3>{d.get("linkTitle","الشواهد كاملة")}</h3><p>{d.get("linkText","كاميرا الجوال على الباركود تفتح الشواهد.")}</p></div></div>' if q else ''
    p2=page('ورقة المراجعة النصفية','الأداء الوظيفي',f'<h2><i>٢</i>العناصر الأحد عشر<span class="cnt">{AR(n)} من ١١ عندها شاهد</span></h2><table class="el"><tr><th>العنصر</th><th>الحالة</th></tr>{el}</table><div class="two" style="margin-top:14px"><div class="box"><h3>التحديات</h3><ul>'+''.join(f'<li>{AR(x)}</li>' for x in d['challenges'])+'</ul></div><div class="box"><h3>الخطوة القادمة</h3><ul>'+''.join(f'<li>{AR(x)}</li>' for x in d['next'])+f'</ul></div></div>{qb}',d['teacher'],2,2)
    return doc([p1,p2],'.cnt{margin-inline-start:auto;font-size:18px;color:var(--m);font-weight:400}.el td{padding:4px 8px}.el td:last-child{width:190px}.qb{display:flex;gap:22px;align-items:center;border:2px solid var(--p);border-top-width:6px;margin-top:14px;padding:8px 20px}.qb h3{color:var(--p);font-size:24px}.qb p{color:var(--m)}')
DEMO=dict(teacher='اسم المعلم/ة',school='اسم المدرسة',**{'class':'لغتي، الرابع'},year='١٤٤٨ هـ',achievements=[
 dict(element='تحسين نتائج المتعلمين',text='ارتفع متوسط الفهم القرائي من ١٠٫٢٥ إلى ١٥٫٧١ من ٢٠، بعد برنامج «نقرأ لنفهم».',proof='تقرير قياس الأثر'),
 dict(element='تحليل نتائج المتعلمين وتشخيص مستوياتهم',text='تحليل اختبارين، وتحديد ١٦ من ٢٤ يحتاجون دعمًا في الاستنتاج.',proof='ملف تحليل النتائج'),
 dict(element='التفاعل مع أولياء الأمور',text='٢٦ رسالة و١٢ اتصالًا و٩ لقاءات خلال الفصل.',proof='سجل التواصل بدون أسماء'),
 dict(element='التفاعل مع المجتمع المهني',text='درس تطبيقي حضره ٨ من الزملاء والزميلات.',proof='تقرير الدرس التطبيقي'),
 dict(element='توظيف تقنيات ووسائل التعلم المناسبة',text='مسابقة رقمية في ٤ دروس، شارك فيها ٢٢ من ٢٤.',proof='كشف المشاركة')],
 elements=[['أداء الواجبات الوظيفية','عنده شاهد'],['التفاعل مع المجتمع المهني','عنده شاهد'],['التفاعل مع أولياء الأمور','عنده شاهد'],['التنويع في استراتيجيات التدريس','يحتاج شاهدًا'],['تحسين نتائج المتعلمين','عنده شاهد'],['إعداد وتنفيذ خطة التعلم','يحتاج شاهدًا'],['توظيف تقنيات ووسائل التعلم المناسبة','عنده شاهد'],['تهيئة بيئة تعليمية','يحتاج شاهدًا'],['الإدارة الصفية','لم يبدأ'],['تحليل نتائج المتعلمين وتشخيص مستوياتهم','عنده شاهد'],['تنوع أساليب التقويم','لم يبدأ']],
 challenges=['٣ من ٢٤ ما زالوا يحتاجون دعمًا في الفهم القرائي','وقت الحصة لا يكفي القراءة الثنائية'],next=['مجموعة دعم صغيرة، ثم إعادة القياس','توثيق قواعد الصف وأداتين للتقويم'],
 link='https://edu.nivay.store/live.html',linkTitle='الشواهد كاملة',linkText='الباركود في ملفك يفتح شواهدك. وهنا يفتح صفحة نموذج.')
if __name__=='__main__':
    from playwright.sync_api import sync_playwright
    d=json.load(open(sys.argv[1],encoding='utf-8')) if len(sys.argv)>1 else DEMO; o=sys.argv[2] if len(sys.argv)>2 else '.'
    with sync_playwright() as p:
        b_=p.chromium.launch(); g=b_.new_page(viewport=dict(width=794,height=1123)); g.set_content(build(d)); g.evaluate('document.fonts.ready'); g.pdf(path=f'{o}/ورقة-المراجعة-النصفية.pdf',width='794px',height='1123px',print_background=True)
        for i,e in enumerate(g.query_selector_all('.pg')): e.screenshot(path=f'{o}/ص-{i+1}.png')
        b_.close()
