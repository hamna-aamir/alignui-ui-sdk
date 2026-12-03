(() => {
  const vw = document.documentElement.clientWidth
  const over = []
  for (const el of document.querySelectorAll('#content *, .ds-header *, .ds-toc-bar *')) {
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0) continue
    if (el.closest('.ds-visually-hidden, [hidden], .ds-menu')) continue
    if (r.right > vw + 0.5 || r.left < -0.5) over.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')}:${Math.round(r.left)}-${Math.round(r.right)}`)
  }
  const small = [...document.querySelectorAll('#content button, #content a, .ds-header button, .ds-header a, [class*=toc] button')]
    .filter((b) => b.offsetParent && !b.closest('.ds-visually-hidden'))
    .map((b) => [b, b.getBoundingClientRect()])
    .filter(([, r]) => r.width > 0 && (r.height < 23.5 || r.width < 23.5))
    .map(([b, r]) => `${b.className || b.tagName}:${Math.round(r.width)}x${Math.round(r.height)}`)
  const scrollers = [...document.querySelectorAll('#content *')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible').map((e) => e.className)
  return JSON.stringify({ vw, root: getComputedStyle(document.documentElement).fontSize, docScroll: document.documentElement.scrollWidth - vw, over: over.slice(0, 8), overN: over.length, small: small.slice(0, 8), smallN: small.length, scrollers: scrollers.slice(0, 5) })
})()
