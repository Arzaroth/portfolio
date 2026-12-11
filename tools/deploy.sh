#!/usr/bin/env bash
# Deploy the site to arzaroth.com.
#
# The site is an assets-only Cloudflare Worker (wrangler.jsonc). Shared downloads are
# not part of it: they live on files.arzaroth.com, and a redirect rule in the
# arzaroth.com zone sends /files/ there.
set -euo pipefail
cd "$(dirname "$0")/.."

URL=${PORTFOLIO_URL:-https://arzaroth.com}

npm run build
[ -f dist/index.html ] || { echo "No dist/index.html after the build." >&2; exit 1; }

echo "== dist/ -> Cloudflare"
npx wrangler deploy

echo "== live check"
code=$(curl -sS -o /dev/null -w '%{http_code}' "$URL/")
echo "   $URL/ HTTP $code"
[ "$code" = 200 ] || exit 1
