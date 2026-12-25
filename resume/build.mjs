// npm run resume: prints resume.html to the PDF that the site offers.
// Needs Google Chrome. Set CHROME to use another Chromium.
import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const source = new URL('resume.html', import.meta.url)
const target = fileURLToPath(new URL('../src/assets/Bryan Cheng Hengze - Resume.pdf', import.meta.url))
const temporary = mkdtempSync(join(tmpdir(), 'resume-'))
const draft = join(temporary, 'resume.pdf')

try {
  const { error, status, stderr } = spawnSync(chrome, [
    '--headless', '--disable-gpu', '--no-first-run', `--user-data-dir=${join(temporary, 'profile')}`,
    '--no-pdf-header-footer', `--print-to-pdf=${draft}`, source.href,
  ], { encoding: 'utf8', timeout: 60_000 })
  if (error || status !== 0) throw new Error(`Chrome did not print the résumé. ${error?.message ?? stderr}`)

  const pages = readFileSync(draft, 'latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0
  if (pages < 1 || pages > 2) throw new Error(`The résumé has ${pages} pages. It should have one or two.`)
  copyFileSync(draft, target)
  console.log(`Wrote ${target} (${pages} pages)`)
} finally {
  rmSync(temporary, { recursive: true, force: true })
}
