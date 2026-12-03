#!/bin/zsh
# shot390.sh <page> <mode> <out.jpg> [extra query] [hash] [width] : open, size, shoot, check width
P=d1e5f95f-2b11-4ae1-bcf2-e245675d012c
w=${6:-390}
orca goto --page $P --url "http://localhost:3400/src/screens/design-preview/T-003/index.html?page=$1&mode=$2${4:+&$4}&neutral=gray&theme=blue${5:+#$5}" >/dev/null
orca viewport --page $P --width $w --height 844 >/dev/null
sleep 1.5
[ -n "$5" ] && orca eval --page $P --expression "document.getElementById('$5')?.scrollIntoView()" >/dev/null && sleep 1
img=$(orca screenshot --page $P --format jpeg --json | python3 -I -c "import sys,json;print(json.load(sys.stdin)['result']['path'])")
cp "$img" "$3"; sips -g pixelWidth "$3" | tail -1
