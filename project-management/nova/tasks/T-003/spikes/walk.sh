#!/bin/zsh
# walk.sh : every page × width × text size × mode; prints overflow, past-edge, small targets, differs
P=d1e5f95f-2b11-4ae1-bcf2-e245675d012c
JS='(()=>{const d=document.documentElement;const W=innerWidth;const past=[...document.querySelectorAll("#content *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>W+1}).length;let inner=0;document.querySelectorAll("#content *").forEach(e=>{if(e.scrollWidth>e.clientWidth+1&&/(auto|scroll)/.test(getComputedStyle(e).overflowX))inner++});const small=[...document.querySelectorAll("#content button, #content a")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height<24}).length;return [d.scrollWidth-W,past,inner,small,document.querySelectorAll(".fp-differs").length,"mock="+document.querySelectorAll(".fp-page").length+"@"+W].join(" ")})()'
for pg in ${=PAGES:-spacing radius shadows gradients layout-grids}; do for w in ${=WIDTHS:-1440 1281 1025 721}; do for t in ${=TEXTS:-100 150 200}; do for m in ${=MODES:-light}; do
  orca goto --page $P --url "http://localhost:3400/src/screens/design-preview/T-003/index.html?page=$pg&mode=$m&text=$t&neutral=gray&theme=blue" >/dev/null
  orca viewport --page $P --width $w --height 900 >/dev/null; sleep 0.8
  r=$(orca eval --page $P --expression "$JS" --json | python3 -I -c "import sys,json;print(json.load(sys.stdin)['result']['result'])")
  echo "$pg ${w} ${t}% $m · overflow past inner small differs mock: $r"
done; done; done; done
