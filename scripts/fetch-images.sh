#!/usr/bin/env bash
# Downloads the demo photography from the Unsplash CDN, crops it to the
# aspect ratio each slot needs and writes optimised WebP files in two widths
# (800 and 1600 px) to public/images. Requires curl, python3 and ImageMagick.
#
#   bash scripts/fetch-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/images
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

python3 -c '
import json
for name, (pid, ratio, crop) in json.load(open("scripts/image-sources.json"))["images"].items():
    w, h = map(int, ratio.split(":"))
    print(name, pid, round(1600 * h / w), crop)
' | while read -r name id height crop; do
  url="https://images.unsplash.com/photo-${id}?w=1600&h=${height}&fit=crop&crop=${crop}&q=88&fm=jpg"
  code=$(curl -sS -L -o "$TMP/$name.jpg" -w '%{http_code}' "$url")
  if [ "$code" != "200" ]; then
    echo "✗ $name ($id) failed with HTTP $code" >&2
    exit 1
  fi
  convert "$TMP/$name.jpg" -strip -quality 74 -define webp:method=6 "$OUT/$name-1600.webp"
  convert "$TMP/$name.jpg" -strip -resize 800x -quality 72 -define webp:method=6 "$OUT/$name-800.webp"
  echo "✓ $name  $(identify -format '%wx%h' "$OUT/$name-1600.webp")"
done
