#!/bin/zsh
# go.sh <page> [query] [hash] [width] [height] : open the mock page at a size
P=d1e5f95f-2b11-4ae1-bcf2-e245675d012c
orca goto --page $P --url "http://localhost:3400/src/screens/design-preview/T-003/index.html?page=$1${2:+&$2}&mode=light&neutral=gray&theme=blue${3:+#$3}" >/dev/null
orca viewport --page $P --width ${4:-1440} --height ${5:-900} >/dev/null
sleep 1.2
