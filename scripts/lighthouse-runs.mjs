// Shared Lighthouse run helpers for summary + latest Pages publishers.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo']

export function pathnameOf (url) {
  try {
    return new URL(url).pathname || '/'
  } catch {
    return '/'
  }
}

export function median (xs) {
  if (!xs.length) return 0
  const sorted = [...xs].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}

/** Integer 0–100 category scores: per-category median across runs (matches charts). */
export function medianCategoryScores (runs) {
  const out = {}
  for (const c of CATEGORIES) {
    out[c] = Math.round(median(runs.map((r) => r.lhr.categories[c].score * 100)))
  }
  return out
}

/**
 * One representative LHR for failing-a11y lists and full HTML pairing.
 * Prefer the run whose accessibility score equals the per-category median a11y;
 * else closest a11y; ties broken by performance closeness to median perf.
 */
export function pickRepresentative (runs) {
  if (!runs.length) return null
  const scores = medianCategoryScores(runs)
  const targetA11y = scores.accessibility
  const targetPerf = scores.performance
  const ranked = [...runs].sort((a, b) => {
    const aa = Math.round(a.lhr.categories.accessibility.score * 100)
    const ba = Math.round(b.lhr.categories.accessibility.score * 100)
    const da = Math.abs(aa - targetA11y)
    const db = Math.abs(ba - targetA11y)
    if (da !== db) return da - db
    const ap = Math.round(a.lhr.categories.performance.score * 100)
    const bp = Math.round(b.lhr.categories.performance.score * 100)
    return Math.abs(ap - targetPerf) - Math.abs(bp - targetPerf)
  })
  return ranked[0]
}

export function failingA11yAudits (lhr) {
  return (lhr.categories.accessibility.auditRefs || [])
    .map((a) => lhr.audits[a.id])
    .filter((a) => a && a.score === 0)
    .map((a) => ({
      id: a.id,
      title: a.title,
      n: a.details?.items?.length ?? null
    }))
}

/**
 * Load LHRs and optional HTML reports from an LHCI output dir.
 * @returns {{ byUrl: Record<string, Array<{lhr,file}>>, htmlByFetchTime: Map<string,string> }}
 */
export function loadLhciDir (dir) {
  const byUrl = {}
  const htmlByFetchTime = new Map()

  for (const f of readdirSync(dir)) {
    if (/^lhr-.*\.json$/.test(f)) {
      const lhr = JSON.parse(readFileSync(join(dir, f), 'utf8'))
      const path = pathnameOf(lhr.finalUrl || lhr.requestedUrl)
      ;(byUrl[path] ??= []).push({ lhr, file: f })
      continue
    }
    if (!/\.report\.html$/.test(f)) continue
    const text = readFileSync(join(dir, f), 'utf8')
    const fetchM = text.match(/"fetchTime"\s*:\s*"((?:\\.|[^"\\])*)"/)
    if (!fetchM) continue
    try {
      const fetchTime = JSON.parse(`"${fetchM[1]}"`)
      htmlByFetchTime.set(fetchTime, f)
    } catch {
      /* skip */
    }
  }

  return { byUrl, htmlByFetchTime }
}

export function slugPath (path) {
  const s = path === '/'
    ? 'root'
    : path.replace(/^\/+|\/+$/g, '').replace(/\//g, '__').replace(/\.html$/i, '')
  return s.replace(/[^a-zA-Z0-9._-]+/g, '_') || 'root'
}
