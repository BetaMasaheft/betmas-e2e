/* eslint-env browser */

/**
 * GitHub Pages charts for github-action-benchmark `data.js` files.
 * Overlay, date axis, sample min–max band, dashed budget, tension 0.
 */
(function (global) {
  const HIDDEN_PREFIX = '_'
  const THEME_KEY = 'bench-theme'
  const THEMES = ['auto', 'dark', 'light']

  function cssVar (name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  }

  function storedTheme () {
    const t = window.localStorage.getItem(THEME_KEY)
    return THEMES.indexOf(t) === -1 ? 'auto' : t
  }

  function seriesColor (source) {
    return cssVar('--series-' + source.key) || source.color
  }

  function chartTheme () {
    return {
      tick: cssVar('--chart-tick'),
      grid: cssVar('--chart-grid'),
      tooltipBg: cssVar('--tooltip-bg'),
      tooltipFg: cssVar('--tooltip-fg')
    }
  }

  function applyChartTheme (chart) {
    const t = chartTheme()
    chart.options.scales.x.ticks.color = t.tick
    chart.options.scales.y.ticks.color = t.tick
    chart.options.scales.x.grid.color = t.grid
    chart.options.scales.y.grid.color = t.grid
    chart.options.plugins.tooltip.backgroundColor = t.tooltipBg
    chart.options.plugins.tooltip.titleColor = t.tooltipFg
    chart.options.plugins.tooltip.bodyColor = t.tooltipFg
    chart.data.datasets.forEach(function (ds) {
      const color = cssVar('--series-' + ds.sourceKey) || ds.borderColor
      if (!color || color === 'transparent') return
      if (ds.label.indexOf(HIDDEN_PREFIX) === 0) {
        ds.backgroundColor = hexAlpha(color, '33')
        if (ds.fill && typeof ds.fill === 'object') ds.fill.above = hexAlpha(color, '33')
        return
      }
      ds.borderColor = color
      if (ds.label.indexOf(' budget') === -1) ds.backgroundColor = color
    })
    chart.update('none')
  }

  function applyDocumentTheme (pref) {
    if (pref === 'auto') document.documentElement.removeAttribute('data-theme')
    else document.documentElement.setAttribute('data-theme', pref)
    const btn = document.getElementById('theme-toggle')
    if (btn) {
      btn.textContent = 'Theme: ' + pref
      btn.setAttribute('aria-label', 'Colour theme ' + pref + '. Click to change')
    }
    document.querySelectorAll('canvas').forEach(function (canvas) {
      const chart = Chart.getChart(canvas)
      if (chart) applyChartTheme(chart)
    })
  }

  function bindThemeToggle () {
    applyDocumentTheme(storedTheme())
    const btn = document.getElementById('theme-toggle')
    if (btn && !btn.dataset.bound) {
      btn.dataset.bound = '1'
      btn.onclick = function () {
        const next = THEMES[(THEMES.indexOf(storedTheme()) + 1) % THEMES.length]
        window.localStorage.setItem(THEME_KEY, next)
        applyDocumentTheme(next)
      }
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    if (mq.addEventListener && !bindThemeToggle.watching) {
      bindThemeToggle.watching = true
      mq.addEventListener('change', function () {
        if (storedTheme() === 'auto') applyDocumentTheme('auto')
      })
    }
  }

  function parseExtra (extra) {
    const out = { target: null, budgetMs: null, samples: [] }
    if (!extra) return out
    const budget = extra.match(/budget=(\d+)ms/)
    if (budget) out.budgetMs = Number(budget[1])
    const samples = extra.match(/samples=\[([^\]]+)\]/)
    if (samples) {
      out.samples = samples[1]
        .split(',')
        .map(function (s) { return Number(s.trim()) })
        .filter(function (n) { return !Number.isNaN(n) })
    }
    const target = extra.match(/target=(\w+)/)
    if (target) out.target = target[1]
    return out
  }

  function stripDataJs (text) {
    return text
      .replace(/^\s*window\.BENCHMARK_DATA\s*=\s*/, '')
      .replace(/;\s*$/, '')
      .trim()
  }

  function loadBenchmarkFile (url) {
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error(url + ' HTTP ' + res.status)
      return res.text()
    }).then(function (text) {
      return JSON.parse(stripDataJs(text))
    })
  }

  function flattenBenches (data) {
    const byName = new Map()
    const entries = data.entries || {}
    Object.keys(entries).forEach(function (setName) {
      entries[setName].forEach(function (entry) {
        (entry.benches || []).forEach(function (bench) {
          const parsed = parseExtra(bench.extra)
          const samples = parsed.samples.length ? parsed.samples : [bench.value]
          const point = {
            x: entry.date,
            y: bench.value,
            min: Math.min.apply(null, samples),
            max: Math.max.apply(null, samples),
            budgetMs: parsed.budgetMs,
            extra: bench.extra,
            unit: bench.unit || 'ms',
            commit: entry.commit
          }
          const arr = byName.get(bench.name)
          if (arr) arr.push(point)
          else byName.set(bench.name, [point])
        })
      })
    })
    return { lastUpdate: data.lastUpdate, byName: byName }
  }

  function hexAlpha (hex, aa) {
    return hex + aa
  }

  function formatDuration (ms) {
    if (ms == null) return ''
    if (ms === 0) return '0'
    if (ms >= 1000 && ms % 1000 === 0) return (ms / 1000) + 's'
    if (ms >= 1000) return (ms / 1000).toFixed(1) + 's'
    return ms + 'ms'
  }

  function isNumericFormat (format) {
    return format === 'number' || format === 'count' || format === 'score'
  }

  function formatValue (v, format) {
    if (!isNumericFormat(format)) return formatDuration(v)
    if (v == null) return ''
    // Scores/counts are whole numbers on the axis; keep data labels compact.
    return String(Math.round(Number(v)))
  }

  function sourceShort (label) {
    if (label === 'Container') return 'C'
    if (label === 'Production') return 'P'
    return label
  }

  function budgetNote (loaded, name) {
    const parts = []
    loaded.forEach(function (l) {
      const pts = l.flat.byName.get(name)
      if (!pts || !pts.length) return
      const ms = pts[pts.length - 1].budgetMs
      if (ms == null) return
      const prefix = loaded.length > 1 ? sourceShort(l.source.label) + ' ' : ''
      parts.push(prefix + formatDuration(ms))
    })
    return parts.length ? 'budget ' + parts.join(' · ') : ''
  }

  function dataMaxY (datasets) {
    let max = 0
    datasets.forEach(function (ds) {
      if (ds.label.indexOf(HIDDEN_PREFIX) === 0) return
      if (/ budget$/.test(ds.label)) return
      ds.data.forEach(function (p) {
        if (typeof p.y === 'number' && p.y > max) max = p.y
      })
    })
    return max
  }

  /** Duration headroom (~12%); may be fractional (ms). */
  function yScaleMaxDuration (observed) {
    return observed > 0 ? observed * 1.12 : 1
  }

  /** Integer ceiling on a 1/2/5×10^n ladder so count axes never show float ticks. */
  function yScaleMaxCount (observed) {
    if (!(observed > 0)) return 1
    const padded = observed * 1.12
    const exp = Math.floor(Math.log10(padded))
    const mag = Math.pow(10, exp)
    const norm = padded / mag
    let nice
    if (norm <= 1) nice = 1
    else if (norm <= 2) nice = 2
    else if (norm <= 5) nice = 5
    else nice = 10
    return nice * mag
  }

  function yScaleMaxFor (observed, valueFormat) {
    if (valueFormat === 'score') return 100
    if (valueFormat === 'count' || valueFormat === 'number') return yScaleMaxCount(observed)
    return yScaleMaxDuration(observed)
  }

  function withFittingBudgets (datasets, maxY) {
    return datasets.filter(function (ds) {
      if (!/ budget$/.test(ds.label)) return true
      return ds.data.every(function (p) { return p.y <= maxY })
    })
  }

  function seriesDatasets (source, points) {
    const color = seriesColor(source)
    const label = source.label
    const maxPts = points.map(function (p) { return { x: p.x, y: p.max } })
    const minPts = points.map(function (p) { return { x: p.x, y: p.min } })
    const medPts = points.map(function (p) { return { x: p.x, y: p.y } })
    const budgetPts = points
      .filter(function (p) { return p.budgetMs != null })
      .map(function (p) { return { x: p.x, y: p.budgetMs } })

    const ds = [
      {
        label: HIDDEN_PREFIX + label + ' range',
        data: maxPts,
        borderWidth: 0,
        pointRadius: 0,
        pointHitRadius: 0,
        tension: 0,
        fill: { target: '+1', above: hexAlpha(color, '33') },
        backgroundColor: hexAlpha(color, '33'),
        order: 3,
        sourceKey: source.key,
        metaPoints: points
      },
      {
        label: HIDDEN_PREFIX + label + ' min',
        data: minPts,
        borderWidth: 0,
        pointRadius: 0,
        pointHitRadius: 0,
        tension: 0,
        fill: false,
        order: 3,
        sourceKey: source.key,
        metaPoints: points
      },
      {
        label: label,
        data: medPts,
        borderColor: color,
        backgroundColor: color,
        borderWidth: 2,
        pointRadius: 3,
        tension: 0,
        fill: false,
        spanGaps: true,
        order: 1,
        sourceKey: source.key,
        metaPoints: points
      }
    ]
    if (budgetPts.length) {
      ds.push({
        label: label + ' budget',
        data: budgetPts,
        borderColor: color,
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderDash: [6, 4],
        pointRadius: 0,
        tension: 0,
        fill: false,
        spanGaps: true,
        order: 0,
        sourceKey: source.key,
        metaPoints: points.filter(function (p) { return p.budgetMs != null })
      })
    }
    return ds
  }

  function renderNav (nav, currentHref) {
    const navEl = document.getElementById('bench-nav')
    if (!navEl || !nav) return
    nav.forEach(function (item) {
      const a = document.createElement('a')
      a.href = item.href
      a.textContent = item.label
      if (item.href === currentHref) a.setAttribute('aria-current', 'page')
      navEl.appendChild(a)
    })
  }

  function tooltipTitle (items) {
    if (!items.length) return ''
    const x = items[0].parsed.x
    return new Date(x).toISOString().replace('T', ' ').replace(/\.\d+Z$/, ' UTC')
  }

  function tooltipLabel (ctx, valueFormat) {
    if (ctx.dataset.label.indexOf(HIDDEN_PREFIX) === 0) return null
    const pts = ctx.dataset.metaPoints
    const pt = pts && pts[ctx.dataIndex]
    const formatted = formatValue(ctx.parsed.y, valueFormat)
    let line = ctx.dataset.label + ': ' + formatted
    if (!isNumericFormat(valueFormat)) {
      const unit = (pt && pt.unit) || ''
      if (unit && formatted.indexOf(unit) === -1) line += ' ' + unit
    }
    if (pt && pt.min !== pt.max) {
      line += ' (samples ' + formatValue(pt.min, valueFormat) + '–' + formatValue(pt.max, valueFormat) + ')'
    }
    return line
  }

  function tooltipAfterBody (items) {
    const item = items.find(function (it) {
      return it.dataset.label.indexOf(HIDDEN_PREFIX) !== 0 &&
        it.dataset.label.indexOf(' budget') === -1
    }) || items[0]
    const pts = item.dataset.metaPoints
    const pt = pts && pts[item.dataIndex]
    if (!pt || !pt.commit) return []
    const msg = (pt.commit.message || '').split('\n')[0]
    const id = (pt.commit.id || '').slice(0, 7)
    return ['', id + '  ' + msg]
  }

  function onChartClick (_evt, elements, chart) {
    if (!elements.length) return
    const el = elements[0]
    const ds = chart.data.datasets[el.datasetIndex]
    if (!ds || ds.label.indexOf(HIDDEN_PREFIX) === 0) return
    const pt = ds.metaPoints && ds.metaPoints[el.index]
    if (pt && pt.commit && pt.commit.url) window.open(pt.commit.url, '_blank')
  }

  function renderGraph (parent, name, datasets, note, valueFormat) {
    const wrap = document.createElement('div')
    wrap.className = 'benchmark-chart-wrap'
    const heading = document.createElement('h2')
    heading.className = 'benchmark-chart-title'
    const title = document.createElement('span')
    title.textContent = name
    heading.appendChild(title)
    if (note) {
      const n = document.createElement('span')
      n.className = 'budget-note'
      n.textContent = note
      heading.appendChild(n)
    }
    const canvas = document.createElement('canvas')
    const box = document.createElement('div')
    box.className = 'benchmark-chart-box'
    box.appendChild(canvas)
    wrap.appendChild(heading)
    wrap.appendChild(box)
    parent.appendChild(wrap)

    const observed = dataMaxY(datasets)
    const maxY = yScaleMaxFor(observed, valueFormat)
    const fitted = withFittingBudgets(datasets, maxY)
    const t = chartTheme()
    fitted.forEach(function (ds) {
      if (ds.label.indexOf(HIDDEN_PREFIX) !== 0) return
      ds.data = ds.data.map(function (p) {
        return { x: p.x, y: Math.min(p.y, maxY) }
      })
    })

    const yTicks = {
      maxTicksLimit: 4,
      font: { size: 10 },
      color: t.tick,
      callback: function (value) { return formatValue(value, valueFormat) }
    }
    if (isNumericFormat(valueFormat)) yTicks.precision = 0

    return new Chart(canvas, {
      type: 'line',
      data: { datasets: fitted },
      options: {
        parsing: false,
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'nearest', intersect: false },
        layout: { padding: { top: 4, right: 6, bottom: 0, left: 0 } },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: t.tooltipBg,
            titleColor: t.tooltipFg,
            bodyColor: t.tooltipFg,
            filter: function (item) {
              return item.dataset.label.indexOf(HIDDEN_PREFIX) !== 0
            },
            callbacks: {
              title: tooltipTitle,
              label: function (ctx) { return tooltipLabel(ctx, valueFormat) },
              afterBody: tooltipAfterBody
            }
          }
        },
        scales: {
          x: {
            type: 'time',
            time: { tooltipFormat: 'yyyy-MM-dd HH:mm' },
            ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 5, font: { size: 10 }, color: t.tick },
            grid: { color: t.grid }
          },
          y: {
            beginAtZero: true,
            max: maxY,
            ticks: yTicks,
            grid: { color: t.grid }
          }
        },
        onClick: onChartClick
      }
    })
  }

  function mount (opts) {
    bindThemeToggle()
    renderNav(opts.nav, opts.currentHref)
    document.getElementById('page-title').textContent = opts.title
    const valueFormat = opts.valueFormat || 'duration'

    return Promise.allSettled(opts.sources.map(function (src) {
      return loadBenchmarkFile(src.url).then(function (data) {
        return { source: src, flat: flattenBenches(data) }
      })
    })).then(function (results) {
      const loaded = []
      const errors = []
      results.forEach(function (r, i) {
        if (r.status === 'fulfilled') loaded.push(r.value)
        else errors.push((opts.sources[i].label || opts.sources[i].url) + ': ' + r.reason)
      })

      const main = document.getElementById('main')
      if (!loaded.length) {
        const p = document.createElement('p')
        p.textContent = 'Failed to load benchmark data' +
          (errors.length ? ': ' + errors.join('; ') : '')
        main.appendChild(p)
        return
      }

      if (errors.length) {
        const note = document.createElement('p')
        note.className = 'caption'
        note.textContent = 'Some series missing — ' + errors.join('; ')
        main.appendChild(note)
      }

      const last = Math.max.apply(null, loaded.map(function (l) {
        return l.flat.lastUpdate || 0
      }))
      const lastEl = document.getElementById('last-update')
      if (lastEl) {
        lastEl.textContent = last ? new Date(last).toString() : 'unknown'
      }

      const names = []
      loaded.forEach(function (l) {
        l.flat.byName.forEach(function (_pts, name) {
          if (names.indexOf(name) === -1) names.push(name)
        })
      })

      names.forEach(function (name) {
        const datasets = []
        loaded.forEach(function (l) {
          const pts = l.flat.byName.get(name)
          if (pts && pts.length) datasets.push.apply(datasets, seriesDatasets(l.source, pts))
        })
        if (datasets.length) {
          renderGraph(main, name, datasets, budgetNote(loaded, name), valueFormat)
        }
      })

      const dl = document.getElementById('dl-button')
      if (dl) {
        dl.onclick = function () {
          const payload = loaded.map(function (l) {
            const series = {}
            l.flat.byName.forEach(function (pts, name) {
              series[name] = pts.map(function (p) {
                return {
                  date: p.x,
                  median: p.y,
                  min: p.min,
                  max: p.max,
                  budgetMs: p.budgetMs,
                  commit: p.commit && p.commit.id
                }
              })
            })
            return { label: l.source.label, lastUpdate: l.flat.lastUpdate, series: series }
          })
          const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
          const a = document.createElement('a')
          a.href = URL.createObjectURL(blob)
          a.download = 'benchmark-series.json'
          a.click()
        }
      }
    })
  }

  function mountThemeOnly () {
    bindThemeToggle()
  }

  global.BenchCharts = { mount: mount, mountThemeOnly: mountThemeOnly, parseExtra: parseExtra }
})(typeof window !== 'undefined' ? window : this)
