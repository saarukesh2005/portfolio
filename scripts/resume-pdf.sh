#!/bin/bash
# Rebuilds public/Saarukesh_K_Resume.pdf from the /resume page.
# Needs the site running (npm run dev) and a headless Chrome. Uses the
# newest chrome-headless-shell in ~/.cache, or Google Chrome; to install one:
#   npx @puppeteer/browsers install chrome-headless-shell --path ~/.cache/puppeteer
set -euo pipefail
cd "$(dirname "$0")/.."
URL="${1:-http://localhost:3000/resume}"
OUT="${2:-$PWD/public/Saarukesh_K_Resume.pdf}"
BIN="$(find "$HOME/.cache" -maxdepth 7 -type f -name chrome-headless-shell 2>/dev/null | sort | tail -1)"
[ -n "$BIN" ] || BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$BIN" ] || { echo "No headless Chrome found. See the top of this script." >&2; exit 1; }
curl -fsS -o /dev/null "$URL" || { echo "The site is not running at $URL" >&2; exit 1; }
"$BIN" --headless --no-pdf-header-footer --timeout=8000 --print-to-pdf="$OUT" "$URL" 2>/dev/null
[ -s "$OUT" ] || { echo "The PDF was not created." >&2; exit 1; }
echo "Wrote $OUT"
