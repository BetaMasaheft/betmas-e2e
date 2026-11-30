#!/usr/bin/env bash
# Copy custom report pages onto a gh-pages checkout. Data files (data.js) and
# lighthouse/*/latest/ stay untouched unless a separate step writes them —
# github-action-benchmark owns data.js.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
dest="${1:?path to gh-pages worktree}"

mkdir -p \
  "$dest/shared" \
  "$dest/bench/container" "$dest/bench/production" "$dest/bench/staging" \
  "$dest/lighthouse/container" "$dest/lighthouse/production" \
  "$dest/a11y/container"

cp "$root/pages/index.html" "$dest/index.html"
cp "$root/pages/shared/reports.css" "$dest/shared/reports.css"
cp "$root/pages/shared/charts.js" "$dest/shared/charts.js"
cp "$root/pages/shared/site-nav.js" "$dest/shared/site-nav.js"

cp "$root/pages/bench/index.html" "$dest/bench/index.html"
cp "$root/pages/bench/container/index.html" "$dest/bench/container/index.html"
cp "$root/pages/bench/production/index.html" "$dest/bench/production/index.html"
cp "$root/pages/bench/staging/index.html" "$dest/bench/staging/index.html"
# Back-compat for any old bookmarks that still load /bench/charts.js
cp "$root/pages/shared/charts.js" "$dest/bench/charts.js"
cp "$root/pages/shared/reports.css" "$dest/bench/bench.css"

cp "$root/pages/lighthouse/index.html" "$dest/lighthouse/index.html"
cp "$root/pages/lighthouse/container/index.html" "$dest/lighthouse/container/index.html"
cp "$root/pages/lighthouse/production/index.html" "$dest/lighthouse/production/index.html"

cp "$root/pages/a11y/index.html" "$dest/a11y/index.html"
cp "$root/pages/a11y/container/index.html" "$dest/a11y/container/index.html"
