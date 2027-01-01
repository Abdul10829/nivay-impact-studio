import sys; sys.path.insert(0,'gen')
import samples,muraja
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport=dict(width=794,height=1123),device_scale_factor=1000/794)
    for k,h in dict(muraja=muraja.build(muraja.DEMO),multi=samples.multi(),initiative=samples.initiative()).items():
        g.set_content(h); g.evaluate('document.fonts.ready'); open(f'gen/{k}.html','w').write(h)
        for i,e in enumerate(g.query_selector_all('.pg')):
            e.screenshot(path=f'img/{k}-{i+1}.png')
            o=e.evaluate("e=>{const b=e.querySelector('.bd'),f=e.querySelector('.ft');return b&&f?[b.getBoundingClientRect().bottom,f.getBoundingClientRect().top]:0}"); print(k,i+1,o)
