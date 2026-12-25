import re,glob,hashlib,sys
exp={}
for l in open('expected.txt'):
    if l.strip():
        h,p=l.split(None,1); exp[p.strip()]=h
sha=lambda p:hashlib.sha256(open(p,'rb').read()).hexdigest()
files=[f for f in glob.glob('src/**/*',recursive=True)+glob.glob('public/**/*.html',recursive=True) if re.search(r'\.(tsx?|html)$',f) and '_old' not in f]
S=[('تسليم {item.delivery} من اكتمال بياناتك.','{item.delivery}.'),
('التسليم: {item.delivery}','{item.delivery}'),
('التسليم ١–٢ يوم عمل من اكتمال بياناتك.','نبدأ فور الدفع.'),
('تسليم ١–٢ يوم عمل من اكتمال بياناتك','نبدأ فور الدفع'),
('تتحول لتقرير أثر وخطة علاجية خلال ١–٢ يوم عمل','تتحول لتقرير أثر وخطة علاجية لفصلك'),
('من نتائج طلابك خلال ١–٢ يوم عمل، للمعلم','من نتائج طلابك ونبدأ فور الدفع، للمعلم'),
('نجهّزه عنك خلال ١–٢ يوم عمل، للمعلم','نجهّزه عنك ونبدأ فور الدفع، للمعلم'),
('متى أستلم؟ وأقدر أعدّل؟','متى تبدؤون؟ وأقدر أعدّل؟'),
('تقرير الأثر وباقة نهاية الفصل ١–٢ يوم عمل، وملف الإنجاز ٣–٥، والمبادرة ٥–٧، والباقة الكاملة ٧–١٠ أيام عمل، من اكتمال بياناتك. وملفات','نبدأ على ملفك فور الدفع، ونتابع معك على الواتساب إلين تستلمه. وملفات'),
('"١–٢ يوم عمل"','"نبدأ فور الدفع"'),('"٥–٧ أيام عمل"','"نبدأ فور الدفع"'),('"٣–٥ أيام عمل"','"نبدأ فور الدفع"'),('"٧–١٠ أيام عمل"','"نبدأ فور الدفع"')]
lines=open('expected.txt').read()
for f in files:
    t=o=open(f).read()
    for a,b in S:t=t.replace(a,b)
    if t!=o:
        if f in exp and sha(f)!=exp[f]: sys.exit('fingerprint mismatch before edit: '+f)
        open(f,'w').write(t); print('nodays edited',f)
        if f in exp: lines=lines.replace(exp[f],sha(f))
open('expected.txt','w').write(lines)
bad=0
for f in files:
    t=open(f).read()
    for m in re.finditer(r'يوم عمل|أيام عمل|خلال (?:يوم|[٠-٩0-9]+|ساع|دقائق)|اكتمال بياناتك|delivery|التسليم|studio\.nivay',t):
        s=t[max(0,m.start()-50):m.end()+50].replace('\n',' '); print('CHK',f,'|',s)
        if re.search('يوم عمل|أيام عمل|اكتمال بياناتك',m.group()): bad=1
if bad: sys.exit('durations left')
