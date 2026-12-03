#!/bin/zsh
# shot.sh <out.jpg> : screenshot my Orca tab into the file
P=d1e5f95f-2b11-4ae1-bcf2-e245675d012c
src=$(orca screenshot --page $P --format jpeg --json | python3 -I -c "import sys,json;print(json.load(sys.stdin)['result']['path'])")
cp "$src" "$1" && sips -g pixelWidth -g pixelHeight "$1" | tail -2 | tr '\n' ' '; echo
