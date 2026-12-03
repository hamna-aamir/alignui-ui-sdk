#!/bin/zsh
# shot.sh <out.jpg> : screenshot my Orca tab into the file
P=5de8f0d0-d692-45ff-a301-f4498d714f4f
src=$(orca screenshot --page $P --format jpeg --json | python3 -I -c "import sys,json;print(json.load(sys.stdin)['result']['path'])")
cp "$src" "$1" && sips -g pixelWidth -g pixelHeight "$1" | tail -2 | tr '\n' ' '; echo
