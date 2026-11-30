import test from 'node:test'
import assert from 'node:assert/strict'
import {
  median,
  medianCategoryScores,
  pickRepresentative,
  pathnameOf,
  slugPath
} from './lighthouse-runs.mjs'

function run (perf, a11y, fetchTime = 't') {
  return {
    file: `lhr-${fetchTime}.json`,
    lhr: {
      fetchTime,
      finalUrl: 'http://localhost:8080/about.html',
      categories: {
        performance: { score: perf },
        accessibility: { score: a11y },
        'best-practices': { score: 0.8 },
        seo: { score: 0.9 }
      },
      audits: {}
    }
  }
}

test('median picks middle of odd sorted list', () => {
  assert.equal(median([3, 1, 2]), 2)
  assert.equal(median([10, 20]), 20)
})

test('medianCategoryScores is per-category', () => {
  const runs = [run(0.4, 0.9), run(0.7, 0.5), run(0.6, 0.8)]
  const s = medianCategoryScores(runs)
  assert.equal(s.performance, 60)
  assert.equal(s.accessibility, 80)
})

test('pickRepresentative prefers a11y closest to median a11y', () => {
  const runs = [run(0.4, 0.9, 'a'), run(0.7, 0.5, 'b'), run(0.6, 0.8, 'c')]
  // median a11y = 80 → pick c
  assert.equal(pickRepresentative(runs).lhr.fetchTime, 'c')
})

test('pathnameOf and slugPath', () => {
  assert.equal(pathnameOf('http://x/about.html'), '/about.html')
  assert.equal(pathnameOf('not a url'), '/')
  assert.equal(slugPath('/'), 'root')
  assert.equal(slugPath('/works/LIT/main'), 'works__LIT__main')
})
