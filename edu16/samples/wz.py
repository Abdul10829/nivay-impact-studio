# -*- coding: utf-8 -*-
"""قالب الورقة والملفات القصيرة بهوية رقم ٦ (أزرق إلى أخضر). صفحات HTML ← PDF وصور."""
import base64,io,os
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../rt/f/')
b=lambda n:base64.b64encode(open(F+n,'rb').read()).decode()
import re
AR=lambda s:re.sub(r'(?<=\d)\.(?=\d)','٫',str(s)).translate(str.maketrans('0123456789%','٠١٢٣٤٥٦٧٨٩٪'))
FONT=''.join(f"@font-face{{font-family:P;font-weight:{w};src:url(data:font/woff2;base64,{b(f'ibm-plex-sans-arabic-{s}-{w}-normal.woff2')}) format('woff2');unicode-range:{r}}}" for w in(400,600,700) for s,r in(('arabic','U+0600-06FF,U+200C-200F'),('latin','U+0020-007E,U+00A0-00FF,U+2010-2026')))
CSS=FONT+"""
*{box-sizing:border-box;margin:0;padding:0}:root{--p:#3E6EA5;--k:#358553;--a:#B9DEC6;--z:#EDF4F9;--g:#DDE1E5;--t:#1C2A36;--m:#565F68;--gr:linear-gradient(to left,#4173AC,#358553)}
body{font:400 20px/1.55 P;color:var(--t);direction:rtl;background:#888}
.pg{position:relative;width:794px;height:1123px;background:#fff;overflow:hidden;page-break-after:always;break-after:page}
.top{height:74px;background:var(--gr);border-bottom:5px solid var(--a);color:#fff;display:flex;justify-content:space-between;align-items:center;padding:0 54px;font-weight:600}.top span+span{font-weight:400}
.bd{padding:26px 54px 0}.ft{position:absolute;inset:auto 54px 0;height:62px;border-top:2px solid var(--g);display:flex;justify-content:space-between;align-items:center;color:var(--m);font-size:18px}.ft b{color:var(--p)}
h2{display:flex;align-items:center;gap:14px;color:var(--p);font-size:26px;line-height:1.3;margin-bottom:14px}h2 i{font-style:normal;display:grid;place-items:center;width:46px;height:46px;background:var(--gr);color:#fff;font-size:25px}
h2:not(:first-child){margin-top:24px}
.box{border:1.5px solid var(--g);border-top:5px solid var(--a)}
.id{display:grid;grid-template-columns:repeat(4,1fr);background:var(--z);border:1.5px solid var(--g);margin-bottom:22px}.id div{padding:10px 14px;border-inline-start:1.5px solid var(--g)}.id div:first-child{border:0}.id span{display:block;font-size:18px;color:var(--m);line-height:1.35}.id b{font-size:19px;line-height:1.35;white-space:nowrap}
.row{display:grid;grid-template-columns:56px 1fr;border:1.5px solid var(--g);margin-bottom:12px}.row>i{font-style:normal;background:var(--gr);color:#fff;display:grid;place-items:center;font-size:25px;font-weight:700}.row>div{padding:11px 18px}.row small{font-size:18px;color:var(--p);font-weight:600;display:block;line-height:1.4}.row b{display:block;font-size:20px;line-height:1.5}.row em{font-style:normal;font-size:18px;color:var(--m);line-height:1.4;display:block}
table{width:100%;border-collapse:collapse;font-size:19px}th{background:var(--p);color:#fff;font-weight:600;font-size:18px;padding:9px 8px}td{border:1.5px solid var(--g);padding:8px;text-align:center}td:first-child,th:first-child{text-align:right;padding-inline-start:16px}tr:nth-child(even) td{background:var(--z)}td b{color:var(--p)}
.chip{display:inline-block;min-width:118px;padding:2px 10px;font-weight:600;font-size:18px;color:#1d5a36;background:var(--a)}.chip.w{background:#DCE6F1;color:#2b527f}.chip.n{background:#ECEEF0;color:#4a525a}
.cv .hero{height:446px;background:var(--gr);border-bottom:10px solid var(--a);color:#fff;text-align:center;padding-top:56px}.cv .hero p{font-size:24px;font-weight:600}.cv .hero .k{margin-top:58px}.cv h1{font-size:60px;line-height:1.3;font-weight:700}.cv .hero:after{content:'';display:block;width:120px;height:4px;background:var(--a);margin:18px auto}
.cv .by{position:absolute;inset:auto 96px 92px;border-top:3px solid var(--a);padding-top:18px;display:flex;text-align:center}.cv .by div{flex:1;color:var(--m)}.cv .by b{display:block;font-size:24px;color:var(--p)}
ul{list-style:none}li{position:relative;padding-inline-start:26px;line-height:1.6}li:before{content:'';position:absolute;inset-inline-start:2px;top:13px;width:10px;height:10px;background:var(--p)}
.bar{display:grid;grid-template-columns:120px 1fr 74px;gap:12px;align-items:center;margin-bottom:9px;font-size:19px}.bar u{display:block;height:26px;background:var(--g);text-decoration:none}.bar u s{display:block;height:100%;background:var(--p)}.bar.b4 u s{background:var(--a)}.bar b{color:var(--p);font-size:20px}
.note{border-inline-start:7px solid var(--a);background:#F2F4F6;padding:13px 20px}
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:4px}.kp div{background:#F2F4F6;border-top:5px solid var(--a);text-align:center;padding:12px 8px}.kp b{display:block;font-size:36px;line-height:1.3;color:var(--p)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}.two .box{padding:14px 20px}.two h3{color:var(--p);font-size:20px;margin-bottom:4px}
.sg{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px}.sg div{border:1.5px solid var(--g);padding:10px 18px;height:112px;color:var(--m);font-size:18px}.sg b{display:block;color:var(--p);font-size:20px}
"""
def qr(u):
    import qrcode; q=qrcode.QRCode(border=0,error_correction=1); q.add_data(u); q.make(); m=q.get_matrix(); n=len(m)
    d=''.join(f'M{x} {y}h1v1h-1z' for y,r in enumerate(m) for x,c in enumerate(r) if c)
    return f'<svg viewBox="-2 -2 {n+4} {n+4}" width="150" height="150" shape-rendering="crispEdges"><path d="{d}" fill="#244f7e"/></svg>'
def page(top,side,body,foot,n,of):
    return f'<section class="pg"><div class="top"><span>{top}</span><span>{side}</span></div><div class="bd">{body}</div><div class="ft"><span>{foot}</span><b>صفحة {AR(n)} من {AR(of)}</b></div></section>'
def cover(k,t,s,art,a,b_,school='اسم المدرسة'):
    return f'<section class="pg cv"><div class="hero"><p>{school}</p><p class="k">{k}</p><h1>{t}</h1><p>{s}</p></div>{art}<div class="by"><div>{a[0]}<b>{a[1]}</b></div><div>{b_[0]}<b>{b_[1]}</b></div></div></section>'
def doc(pages,css=''): return f'<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>{CSS}{css}</style><body>{"".join(pages)}</body></html>'
