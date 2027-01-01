set -e
python3 - <<'P'
import pathlib
for f in ['src/components/home/Muraja.tsx','src/components/home/site.tsx','src/routes/tools.tsx','src/lib/season.ts','src/lib/nivay.ts','src/components/home/Footer.tsx','src/components/home/Evidence.tsx','src/styles.css']:
    p=pathlib.Path(f)
    if not p.exists(): print('MISSING',f); continue
    L=p.read_text('utf-8').split('\n'); print('FILE',f,len(L))
    for i in range(0,len(L),20): print('L%d\u23ce'%(i+1)+'\u23ce'.join(L[i:i+20]))
for l in open('expected.txt'): print('EXP',l.strip())
P
exit 1
