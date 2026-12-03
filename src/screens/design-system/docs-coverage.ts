import type { DocsPage } from './docs-pages.ts'

/** A component's docs slug: its file or folder name in kebab case (Button.tsx → button, DatePicker → date-picker). */
export const slugForComponent = (name: string) =>
  name.replace(/\.tsx?$/, '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

/**
 * The components in src/components/ui with no written page in the components group. Each top-level folder, and each
 * top-level .tsx file named with a capital (Button.tsx), is one component; tests, stories, dot files and shared files
 * (index.ts, utils.ts, tokens.css, helpers.tsx) are not.
 */
export function componentsWithoutPage(paths: string[], pages: readonly DocsPage[]) {
  const documented = new Set(pages.filter((p) => p.group === 'components' && p.written).map((p) => p.slug))
  const names = new Set(
    paths
      .map((path) => path.split('/components/ui/')[1]?.split('/'))
      .filter((parts) => parts && (parts.length > 1 ? !parts[0].startsWith('.') : /^[A-Z][^.]*\.tsx$/.test(parts[0])))
      .map((parts) => parts![0]),
  )
  return [...names].filter((name) => !documented.has(slugForComponent(name)))
}
