set -e
D=/tmp/e16/edu16
cp $D/Wall.tsx src/components/home/Wall.tsx
python3 $D/edits16.py
mkdir -p public/wall && cp $D/wall/*.webp public/wall/
# للمعاينة فقط: تاريخ تجربة من date.txt. النشر الإنتاجي يتجاهله.
if [ "$VERCEL_ENV" != "production" ] && [ -s $D/date.txt ]; then DT=$(cat $D/date.txt); sed -i "s|^export const PREVIEW_DATE.*|export const PREVIEW_DATE: string \| null = \"$DT\";|" src/config/offers.ts; grep -n "^export const PREVIEW_DATE" src/config/offers.ts; fi
# بصمة ملف الأنماط بعد إضافة إبراز النموذج
H=$(sha256sum src/styles.css | cut -d' ' -f1); sed -i "s|^[0-9a-f]*  src/styles.css|$H  src/styles.css|" expected.txt
