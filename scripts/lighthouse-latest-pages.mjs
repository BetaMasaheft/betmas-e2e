#!/usr/bin/env node
// Write overwrite-latest HTML under outDir from .lighthouseci LHR (+ optional
// *.report.html). Scores = per-category medians (same as lighthouse-summary /
// charts). Failing a11y + full HTML come from one representative LHR.
import { readdirSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import {
  loadLhciDir,
  medianCategoryScores,
  pickRepresentative,
  failingA11yAudits,
  slugPath
} from './lighthouse-runs.mjs'

const dir = process.argv[2] ?? '.lighthouseci'
const outDir = process.argv[3]
if (!outDir) {
  console.error('usage: node scripts/lighthouse-latest-pages.mjs <lighthouseci-dir> <out-dir>')
  process.exit(1)
}

const cats = [
  { id: 'performance', short: 'Perf' },
  { id: 'accessibility', short: 'a11y' },
  { id: 'best-practices', short: 'BP' },
  { id: 'seo', short: 'SEO' }
]

const { byUrl, htmlByFetchTime } = loadLhciDir(dir)
mkdirSync(outDir, { recursive: true })

const keep = new Set(['index.html', 'manifest.json'])
const rows = []
const generatedAt = new Date().toISOString()

for (const [path, runs] of Object.entries(byUrl).sort()) {
  const scores = medianCategoryScores(runs)
  const pick = pickRepresentative(runs)
  const lhr = pick.lhr
  const failing = failingA11yAudits(lhr)

  const fileSlug = slugPath(path)
  const summaryHref = `${fileSlug}.html`
  keep.add(summaryHref)

  let reportHref = null
  const htmlSrc = lhr.fetchTime ? htmlByFetchTime.get(lhr.fetchTime) : null
  if (htmlSrc) {
    const destName = `${fileSlug}.report.html`
    copyFileSync(join(dir, htmlSrc), join(outDir, destName))
    reportHref = destName
    keep.add(destName)
  }

  writeFileSync(
    join(outDir, summaryHref),
    summaryHtml({
      path,
      finalUrl: lhr.finalUrl || lhr.requestedUrl || path,
      scores,
      failing,
      reportHref
    }),
    'utf8'
  )

  rows.push({
    path,
    scores,
    detailHref: summaryHref,
    reportHref,
    failing: failing.length
  })
}

writeFileSync(join(outDir, 'index.html'), indexHtml(rows, generatedAt), 'utf8')
writeFileSync(
  join(outDir, 'manifest.json'),
  JSON.stringify({ generatedAt, pages: rows }, null, 2),
  'utf8'
)

for (const f of readdirSync(outDir)) {
  if (keep.has(f)) continue
  rmSync(join(outDir, f), { force: true })
}

console.log(`wrote ${rows.length} page(s) under ${outDir}`)

function esc (s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function scoreLevel (n) {
  if (n >= 90) return 'pass'
  if (n >= 50) return 'average'
  return 'fail'
}

function scoreNum (n) {
  return `<span class="score-num" data-level="${scoreLevel(n)}">${n}</span>`
}

function scoreGaugeSvg (n, label) {
  const level = scoreLevel(n)
  const ring = 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831'
  return `<svg class="score-gauge-svg" data-level="${level}" viewBox="0 0 36 36" role="img" aria-label="${esc(label)} ${n}">
        <path class="track" d="${ring}" />
        <path class="arc" stroke-dasharray="${n}, 100" d="${ring}" />
        <text class="value" x="18" y="18" dominant-baseline="central">${n}</text>
      </svg>`
}

function scoreGauges (scores) {
  return `<div class="score-gauges" role="group" aria-label="Lighthouse category scores">
${cats.map((c) => {
    const n = scores[c.id]
    return `    <div class="score-gauge-wrap">
      ${scoreGaugeSvg(n, c.id)}
      <div class="score-gauge-label">${esc(c.short)}</div>
    </div>`
  }).join('\n')}
  </div>`
}

function shell ({ title, h1, caption, benchNavHtml, mainHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <script>
    ;(function () {
      var t = localStorage.getItem('bench-theme')
      if (t === 'dark' || t === 'light') document.documentElement.setAttribute('data-theme', t)
    })()
  </script>
  <link rel="stylesheet" href="../../../shared/reports.css" />
</head>
<body class="page-latest">
  <header>
    <nav id="site-nav"></nav>
    <h1 id="page-title">${h1}</h1>
    <nav id="bench-nav" aria-label="Lighthouse views">${benchNavHtml}</nav>
    <p class="caption">${caption}</p>
    <div class="header-row">
      <button type="button" class="theme-toggle" id="theme-toggle">Theme: auto</button>
      <span class="spacer"></span>
      <a class="small" href="https://github.com/BetaMasaheft/betmas-e2e">GitHub</a>
    </div>
  </header>
  <main>
${mainHtml}
  </main>
  <script src="../../../shared/site-nav.js"></script>
  <script src="../../../shared/charts.js"></script>
  <script>
    ReportsSiteNav.mount({ root: '../../..', current: 'lighthouse' })
    BenchCharts.mountThemeOnly()
  </script>
</body>
</html>
`
}

function benchNav (current) {
  const items = [
    { href: '../../', label: 'Overview' },
    { href: '../', label: 'Trends' },
    { href: './', label: 'Latest' }
  ]
  return items.map((item) => {
    const cur = item.label === current ? ' aria-current="page"' : ''
    return `<a href="${item.href}"${cur}>${item.label}</a>`
  }).join('')
}

function indexHtml (pageRows, generated) {
  const body = pageRows
    .map((r) => {
      const cells = cats.map((c) => `<td>${scoreNum(r.scores[c.id])}</td>`).join('')
      return `<tr><td><a href="${esc(r.detailHref)}"><code>${esc(r.path)}</code></a></td>${cells}<td>${r.failing}</td></tr>`
    })
    .join('\n')
  return shell({
    title: 'Lighthouse — latest',
    h1: 'Lighthouse — latest',
    caption: 'Per-category medians from the newest audit (overwrite each run). Compare with <a href="../">trends</a>.',
    benchNavHtml: benchNav('Latest'),
    mainHtml: `    <p class="caption">Generated ${esc(generated)}</p>
    <table class="latest-table">
      <thead><tr><th>Page</th><th>Perf</th><th>a11y</th><th>BP</th><th>SEO</th><th>a11y fails</th></tr></thead>
      <tbody>
${body}
      </tbody>
    </table>`
  })
}

function summaryHtml ({ path, finalUrl, scores, failing, reportHref }) {
  const failList = failing.length
    ? `<ul class="latest-fail-list">${failing.map((f) =>
      `<li><code>${esc(f.id)}</code> — ${esc(f.title)}${f.n != null ? ` (${f.n})` : ''}</li>`
    ).join('')}</ul>`
    : '<p class="caption">None</p>'
  const full = reportHref
    ? `<p class="latest-full-report"><a href="${esc(reportHref)}">Open full Lighthouse HTML report</a></p>`
    : ''
  return shell({
    title: `${path} — Lighthouse latest`,
    h1: `<code>${esc(path)}</code>`,
    caption: esc(finalUrl),
    benchNavHtml: benchNav('Latest'),
    mainHtml: `    <p class="caption"><a href="./">← all pages</a> · <a href="../">trends</a></p>
    ${scoreGauges(scores)}
    <h2>Failing accessibility audits</h2>
    ${failList}
    ${full}`
  })
}
