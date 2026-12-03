#!/bin/zsh
# narrow-shot.sh <name> <width> <height> <query> <text%> [<element id to bring under the bars> | top]
# Sizes the tab, sets text size, scrolls, waits, shoots, saves JPG into handoff/.
P=${PAGE:?set PAGE}
name=$1 w=$2 h=$3 q=$4 t=$5 target=${6:-top}
base="http://localhost:3400/src/screens/design-preview/T-002/index.html?$q"
orca goto --page $P --url "$base" >/dev/null; sleep 2
orca viewport --page $P --width $w --height $h >/dev/null
orca eval --page $P --expression "window.__docsTextSize($t)" >/dev/null; sleep 0.5
if [[ $target == top ]]; then orca eval --page $P --expression "scrollTo(0,0)" >/dev/null
else orca eval --page $P --expression "document.getElementById('$target').scrollIntoView()" >/dev/null; fi
sleep 1.2
ok=$(orca eval --page $P --expression "innerWidth+':'+!!document.querySelector('.tp-page')" --json | python3 -c 'import json,sys; print(json.load(sys.stdin)["result"]["result"])')
[[ $ok == "${w}:true" ]] || { echo "SKIP $name: tab is $ok"; exit 1; }
for try in 1 2 3; do
img=$(orca screenshot --page $P --format jpeg --json | python3 -c 'import json,sys; d=json.load(sys.stdin)["result"]; print(d.get("path") or d.get("filePath") or d)')
[[ $(sips -g pixelWidth "$img" | awk '/pixelWidth/{print $2}') == $w ]] && break
echo "retry $try: shot not ${w} wide"; orca viewport --page $P --width $w --height $h >/dev/null; sleep 1.5
done
cp "$img" "project-management/nova/tasks/T-002/handoff/$name.jpg" && sips -g pixelWidth -g pixelHeight "project-management/nova/tasks/T-002/handoff/$name.jpg" | tail -2 | tr '\n' ' '; echo " $name"
