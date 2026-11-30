#!/usr/bin/env node
// Summarise .lighthouseci/lhr-*.json (per-category median per URL) into:
//  - a markdown table on stdout (append to $GITHUB_STEP_SUMMARY)
//  - lighthouse-results.json for github-action-benchmark (customBiggerIsBetter)
//  - failing accessibility audits from the representative LHR (see lighthouse-runs.mjs)
import { writeFileSync } from 'node:fs'
import {
  CATEGORIES,
  loadLhciDir,
  medianCategoryScores,
  pickRepresentative,
  failingA11yAudits
} from './lighthouse-runs.mjs'

const dir = process.argv[2] ?? '.lighthouseci'
const label = process.argv[3] ?? 'container'
const { byUrl } = loadLhciDir(dir)

const rows = []
const bench = []
const a11y = []
for (const [path, runs] of Object.entries(byUrl).sort()) {
  const scores = medianCategoryScores(runs)
  const s = CATEGORIES.map((c) => scores[c])
  rows.push(`| \`${path}\` | ${s.join(' | ')} |`)
  CATEGORIES.forEach((c, i) => bench.push({ name: `${path} ${c}`, unit: 'score', value: s[i] }))

  const pick = pickRepresentative(runs)
  const failing = failingA11yAudits(pick.lhr)
    .map((a) => `${a.id} (${a.n ?? '?'})`)
  if (failing.length) a11y.push(`- \`${path}\`: ${failing.join(', ')}`)
}

writeFileSync('lighthouse-results.json', JSON.stringify(bench, null, 2))
console.log(`## Lighthouse (${label}, median of runs)\n`)
console.log(`| Page | ${CATEGORIES.join(' | ')} |\n|---|${CATEGORIES.map(() => '---:').join('|')}|`)
console.log(rows.join('\n'))
console.log('\n### Failing accessibility audits (audit id, affected elements)\n')
console.log(a11y.join('\n') || 'none')
