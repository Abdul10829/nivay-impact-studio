import glob,os,sys,subprocess; sys.path.insert(0,'gen')
from PIL import Image
from wz import FONT
from playwright.sync_api import sync_playwright
def pdf(k): 
    L=glob.glob(f'out/{k}/*.pdf'); L.sort(key=os.path.getmtime); return L[-1]
def pages(k,P,name):
    for i,n in enumerate(P):
        o=f'img/{name}-{i+1}'; subprocess.run(['pdftoppm','-f',str(n),'-l',str(n),'-singlefile','-png','-scale-to-x','1000','-scale-to-y','-1',pdf(k),o],check=True)
M={'impact':('rt1',[1,2,4,5,8]),'barcode':('bc',[8,1,2,4,9]),'merge':('rt4',[1,2,5,7]),'admin':('rt16',[1,2,3,4,5]),'lesson':('ff2',[1,2,3,4]),'certs':('ff4',[2,1,6]),'spec':('ff9',[1,2]),'portfolio':('ff10',[1,2,3,4,9,11,14]),'program_a':('rt3',[1]),'program_b':('rt9',[1,2,4])}
for n,(k,P) in M.items(): pages(k,P,n)
os.replace('img/program_a-1.png','img/program-1.png')
for i in(1,2,3): os.replace(f'img/program_b-{i}.png',f'img/program-{i+1}.png')
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport=dict(width=1000,height=1415))
    g.set_content(f'<style>{FONT}body{{margin:0;background:transparent}}div{{position:absolute;left:0;width:1000px;text-align:center;font:700 62px P;color:#1C2A36;transform:rotate(-28deg)}}</style><div style="top:420px">نموذج توضيحي</div><div style="top:940px">نموذج توضيحي</div>'); g.evaluate('document.fonts.ready'); g.screenshot(path='gen/wm.png',omit_background=True)
    g.set_content(f'<style>{FONT}body{{margin:0;background:transparent}}div{{position:absolute;left:0;top:300px;width:1000px;text-align:center;font:700 62px P;color:#1C2A36;transform:rotate(-20deg)}}</style><div>نموذج توضيحي</div>'); g.evaluate('document.fonts.ready'); g.screenshot(path='gen/wl.png',omit_background=True,clip=dict(x=0,y=0,width=1000,height=650))
    # غلاف الباقة
    import base64; u=lambda f:'data:image/png;base64,'+base64.b64encode(open(f,'rb').read()).decode()
    g.set_viewport_size(dict(width=1200,height=672)); g.set_content(f'<style>body{{margin:0;width:1200px;height:672px;background:linear-gradient(to left,#4173AC,#358553);position:relative;overflow:hidden}}img{{position:absolute;box-shadow:0 14px 40px #0b243a66}}</style><img src="{u("img/analyzer-1.png")}" style="width:760px;left:220px;top:36px"><img src="{u("img/khutta-1.png")}" style="width:330px;left:60px;top:186px"><img src="{u("img/impact-1.png")}" style="width:330px;right:60px;top:186px">'); g.wait_for_timeout(400); g.screenshot(path='img/season-1.png')
    b.close()
import shutil
shutil.copy('img/analyzer-1.png','img/season-2.png'); shutil.copy('img/impact-2.png','img/season-3.png'); shutil.copy('img/khutta-1.png','img/season-4.png')
os.makedirs('wall',exist_ok=True); T=0
for f in sorted(glob.glob('img/[a-z]*-[0-9].png')):
    m=Image.open(f).convert('RGBA'); n=os.path.basename(f)[:-4]
    if n!='season-1':
        m=m.resize((1000,round(m.height*1000/m.width)),Image.LANCZOS) if m.width!=1000 else m
        w=Image.open('gen/wm.png' if m.height>1000 else 'gen/wl.png').convert('RGBA').crop((0,0,1000,m.height)); a=w.getchannel('A').point(lambda v:int(v*.075)); w.putalpha(a); m.alpha_composite(w)
    o=f'wall/{n}.webp'; m.convert('RGB').save(o,quality=82,method=6); s=os.path.getsize(o); T+=s; print(n,m.size,s//1024,end=' | ')
print('\nالمجموع',T//1024)
