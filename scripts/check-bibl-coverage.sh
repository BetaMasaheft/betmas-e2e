#!/usr/bin/env bash
set -euo pipefail
# Usage (CI / local compose stack with betmas up):
#   ./scripts/check-bibl-coverage.sh
#   BETMAS_COMPOSE=../BetMas/docker-compose.yml ./scripts/check-bibl-coverage.sh
#
# Queries eXist for distinct expanded bm: ptrs, EthioStudies @tag values, and
# exception @bm; fails if any ptr is in neither set.
# Fail closed: any client/query failure exits non-zero.
#
# After BetMas#287, REST ?_query=… is 403 — queries go through
# scripts/exist-client-query.sh (in-container Java client).
#
# CI entrypoint: .github/workflows/bibl-coverage.yml (not Test against Container).
# Offline twin: expanded/scripts/ci/check-bibl-ptrs.sh — keep allowlist semantics aligned.

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
QUERY_SH="$ROOT/scripts/exist-client-query.sh"

query() {
  local label="$1" xq="$2" out
  if ! out="$("$QUERY_SH" "$xq")"; then
    printf 'bibl coverage: %s client query failed\n' "$label" >&2
    exit 1
  fi
  printf '%s' "$out"
}

ptrs_raw=$(query ptrs 'string-join(distinct-values(collection("/db/apps/expanded")//@target[starts-with(., "bm:")]), "&#10;")')
tags_raw=$(query tags 'string-join(distinct-values(doc("/db/apps/EthioStudies/citations.xml")//@tag), "&#10;")')
excs_raw=$(query exceptions 'string-join(doc("/db/apps/catalogs/bibl-exceptions.xml")//*:entry/@bm, "&#10;")')

mapfile -t ptrs < <(printf '%s\n' "$ptrs_raw")
mapfile -t tags < <(printf '%s\n' "$tags_raw")
mapfile -t excs < <(printf '%s\n' "$excs_raw")

declare -A ok=()
for t in "${tags[@]}"; do [[ -n "$t" ]] && ok["$t"]=1; done
for e in "${excs[@]}"; do [[ -n "$e" ]] && ok["$e"]=1; done

miss=0
for p in "${ptrs[@]}"; do
  [[ -z "$p" ]] && continue
  if [[ -z "${ok[$p]+x}" ]]; then
    printf 'uncovered bm: pointer: %s\n' "$p" >&2
    miss=1
  fi
done
exit "$miss"
