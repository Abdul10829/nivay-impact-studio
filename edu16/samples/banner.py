import sys,base64; sys.path.insert(0,'gen')
from wz import FONT
from PIL import Image
from playwright.sync_api import sync_playwright
import io
def u(f):
    b=io.BytesIO(); Image.open(f).convert('RGB').save(b,'PNG'); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
A,I,K=u('wall/analyzer-1.webp'),u('wall/impact-2.webp'),u('wall/khutta-1.webp')
def html(W,H,m):
    t=f'<div class=t><b class=p>باقة نهاية الفصل بـ٥٩ ريال بدل ٨٧</b><h1>{"نتائج فصلك تتحول لتقرير أثر<br>وخطة علاجية لفصلك" if m else "نتائج فصلك تتحول<br>لتقرير أثر وخطة علاجية"}</h1><p>ادفع ونبدأ على ملفك فورًا، بدون أسماء طلاب</p><span class=c>اطلبها الحين</span></div>'
    im=('<img style="width:780px;left:60px;top:590px" src="%s"><img style="width:400px;left:26px;top:880px" src="%s"><img style="width:400px;right:26px;top:880px" src="%s">' if m else '<img style="width:760px;left:150px;top:60px" src="%s"><img style="width:390px;left:60px;top:250px" src="%s"><img style="width:390px;left:610px;top:250px" src="%s">')%(A,K,I)
    T='top:48px;right:48px;left:40px' if m else 'top:84px;right:100px;width:780px'
    return f'''<style>{FONT}*{{box-sizing:border-box;margin:0}}body{{width:{W}px;height:{H}px;overflow:hidden;position:relative;direction:rtl;font-family:P;color:#fff;background:linear-gradient(to left,#36669F,#2C7347)}}
.t{{position:absolute;{T}}}.p{{display:inline-block;background:#fff;color:#1F4A80;border-radius:14px;padding:10px 26px;font-size:{36 if m else 34}px;font-weight:700}}h1{{font-size:{60 if m else 70}px;line-height:1.35;font-weight:700;margin-top:22px}}p{{font-size:{36 if m else 34}px;margin-top:14px}}.c{{display:inline-block;background:#fff;color:#1B5E38;font-weight:700;font-size:{42 if m else 40}px;border-radius:18px;padding:16px 56px;margin-top:24px}}
img{{position:absolute;border-radius:6px;box-shadow:0 16px 44px #0b243a80}}.f{{position:absolute;bottom:0;left:0;right:0;background:#153A5B;text-align:center;font-size:{28 if m else 24}px;padding:8px}}</style>{im}{t}<div class=f>نموذج ببيانات تجريبية</div>'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,W,H,m in(('wz-hero-d',1920,720,0),('wz-hero-m',900,1360,1)):
        g=b.new_page(viewport=dict(width=W,height=H)); g.set_content(html(W,H,m)); g.evaluate('document.fonts.ready'); g.wait_for_timeout(500); g.screenshot(path=f'ban/{n}.png'); Image.open(f'ban/{n}.png').convert('RGB').save(f'ban/{n}.webp',quality=86,method=6)
