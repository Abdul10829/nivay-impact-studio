set -e
D=/tmp/e16/edu16
cp $D/Wall.tsx src/components/home/Wall.tsx
python3 $D/edits16.py
mkdir -p public/wall && cp $D/wall/*.webp public/wall/
if [ -n "$E16_DATE" ]; then sed -i "s|PREVIEW_DATE: string . null = null|PREVIEW_DATE: string \| null = \"$E16_DATE\"|" src/config/offers.ts; grep -n "PREVIEW_DATE: string" src/config/offers.ts; fi
