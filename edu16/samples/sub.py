import sys,os,glob; os.environ['NV_BLUE']='1'; sys.path.insert(0,'rt'); import hawiya
from playwright.sync_api import sync_playwright
J={'khutta':('rt2',[7,8],'الخطة العلاجية'),'skills':('rt2',[5,4,8,9],'خريطة المهارات')}
with sync_playwright() as p:
    b=p.chromium.launch()
    for k,(r,P,t) in J.items():
        g=b.new_page(viewport=dict(width=794,height=1123),device_scale_factor=1000/794)
        g.goto('file://'+os.path.abspath(glob.glob(f'out/{r}/*.src.html')[0])); g.evaluate("Promise.all([...document.fonts].map(f=>f.load())).then(()=>1)"); g.evaluate('GO()'); g.wait_for_timeout(400); hawiya.paint(g); g.wait_for_timeout(300)
        n=g.evaluate("""([P,t])=>{const S=[...document.querySelectorAll('.page')],A=s=>String(s).replace(/\\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);P.forEach((x,i)=>{const e=S[x-1];e.dataset.k='k'+i;const w=document.createTreeWalker(e,4);let n;while(n=w.nextNode()){if(/^\\s*صفحة [٠-٩]+\\s*$/.test(n.data))n.data='صفحة '+A(i+1)+' من '+A(P.length);if(n.data.includes('بيانات للتجربة'))n.data=n.data.replace('بيانات للتجربة · ','').replace('بيانات للتجربة','')}
          const o=e.querySelector('.otop span');if(o)o.textContent=t;const h=e.querySelector('h1 i');if(h)h.textContent=A(i+1)});return S.length}""",[P,t]); print(k,n)
        for i in range(len(P)): g.query_selector(f'[data-k=k{i}]').screenshot(path=f'img/{k}-{i+1}.png')
