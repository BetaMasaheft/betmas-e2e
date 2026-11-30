/* eslint-env browser */
;(function (global) {
  function mount (opts) {
    const el = document.getElementById('site-nav')
    if (!el) return
    const current = opts && opts.current
    const items = [
      { href: opts.root + '/', id: 'hub', label: 'Hub' },
      { href: opts.root + '/bench/', id: 'bench', label: 'Bench' },
      { href: opts.root + '/lighthouse/', id: 'lighthouse', label: 'Lighthouse' },
      { href: opts.root + '/a11y/', id: 'a11y', label: 'a11y' }
    ]
    el.setAttribute('aria-label', 'Report families')
    el.innerHTML = items
      .map(function (item) {
        const cur = item.id === current ? ' aria-current="page"' : ''
        return '<a href="' + item.href + '"' + cur + '>' + item.label + '</a>'
      })
      .join('')
  }
  global.ReportsSiteNav = { mount: mount }
})(typeof window !== 'undefined' ? window : globalThis)
