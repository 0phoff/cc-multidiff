import type { RepoInfo } from '../types'

// Opens the app's Changes tab for one repo. The tab lists the repos of the session's folders, so grant the repo's
// folder to the session first (no model call, no tokens), then open the tab on the repo's first changed file.
// shortcut: the app has no call to select a repo, so the tab may open on another repo; upgrade if it gains one.
export async function showChanges($: any, repo: RepoInfo) {
  const first = repo.changes[0]
  if (!first) return $.ui.toast(`Multidiff: no changes in ${repo.name}`)
  try {
    await $.mcp.call('ccd_directory', 'request_directory', { path: repo.dir })
    await $.mcp.call('ccd_view', 'show_pane', { pane: 'diff', path: `${repo.dir}/${first.path}`, diff_scope: 'uncommitted' })
  } catch (err) {
    $.ui.toast(`Multidiff: could not open the Changes tab: ${String(err).slice(0, 120)}`)
  }
}
