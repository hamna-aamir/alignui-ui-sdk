# Self-hosted web fonts without layout shift or a hidden failure
Stack: Vite 8.4, React 19, @fontsource-variable/inter@5.3.0, @fontsource/dm-mono@5.3.0   First seen: T-002, 2026-12-03 (proven by file inspection and a build spike, not yet in a browser)
Symptom: need Inter with optical sizes plus a fallback that doesn't reflow on swap.
Cause: `wght.css` of fontsource has no opsz axis; its CSS names the family 'Inter Variable' (clashes with a locally installed InterVariable); a plain system fallback is 7 to 8% narrower than Inter text.
Fix: install both packages, declare own faces in the app CSS (use the packages' unicode-range lines):
```css
@font-face { font-family: 'Inter'; font-weight: 100 900; font-display: swap;
  src: url('@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2') format('woff2'); }
/* + latin-ext, and DM Mono 500 from @fontsource/dm-mono/files/ */
@font-face { font-family: 'Inter Fallback'; font-weight: 100 449; src: local('Arial'), local('ArialMT');
  size-adjust: 107.3%; ascent-override: 90.3%; descent-override: 22.5%; line-gap-override: 0%; }
@font-face { font-family: 'Inter Fallback'; font-weight: 450 900; src: local('Arial'), local('ArialMT');
  size-adjust: 108.3%; ascent-override: 89.4%; descent-override: 22.3%; line-gap-override: 0%; }
@font-face { font-family: 'Inter Display Fallback'; src: local('Arial'), local('ArialMT');
  size-adjust: 101.5%; ascent-override: 95.5%; descent-override: 23.8%; line-gap-override: 0%; }
```
Preload the latin opsz file from index.html (`as=font crossorigin`, /node_modules/... href); Vite hashes it to the same URL as the CSS. (Spiked with a local file; the package paths in url() and href are not yet built: check dist.)
Doesn't work: one size-adjust for all optical sizes (opsz 32 runs 8% wide); Google/fontsource files for ss/cv features (stripped; use inter-ui).
Sources: https://vite.dev/guide/assets · https://fontsource.org/docs/getting-started/preload · https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/size-adjust · fontTools metrics of the files against macOS Arial
