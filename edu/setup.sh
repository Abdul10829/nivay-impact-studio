set -e
git clone -q https://github.com/Abdul10829/nivay-impact-studio /tmp/base
git -C /tmp/base checkout -q 15d5f53
rm -rf /tmp/base/.git /tmp/base/.lovable /tmp/base/_old /tmp/base/src/lib/lovable-error-reporting.ts /tmp/base/src/components/home/{Hero,LiveHero,Samples}.tsx
cp -rn /tmp/base/. .
curl -sf -o public/samples/school-programs-2-800.webp https://nivay-samples-site.vercel.app/img/school-programs-2-800.webp
python3 edits.py
python3 edits2.py
python3 edits4.py
bun remove @lovable.dev/vite-tanstack-config >/dev/null
bun install --frozen-lockfile
mv src/components/home/Reel.tsx /tmp/Reel.tsx
mv src/components/home/Below.tsx /tmp/Below.tsx
bunx prettier --write src/lib src/components/home src/routes vite.config.ts >/dev/null
python3 edits5.py
mv /tmp/Reel.tsx /tmp/Below.tsx src/components/home/
bunx prettier --write src/lib src/components/home src/routes >/dev/null
python3 edits6.py
bunx prettier --write src/lib src/components/home src/routes >/dev/null
sed -i '/<a href="https:\/\/nivay.one"/,/<\/a>/d' src/components/home/Footer.tsx
if grep -rq 'nivay\.one' src; then echo 'link still there'; exit 1; fi
sed -i '/config\/offers.ts/d;/home\/Below.tsx/d;/routes\/index.tsx/d' expected.txt
python3 edits7.py
bunx prettier --write src/lib src/components/home src/routes >/dev/null
