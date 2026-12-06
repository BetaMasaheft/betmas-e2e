#!/usr/bin/env bash
# Create the Cypress @auth accounts inside the running betmas container.
#
# Replaces the pre-#287 REST ?_query=… curl (now 403). Same accounts / groups
# as .github/workflows/test-container.yml historically created.
#
# Requires:
#   CYPRESS_PASSWORD_CATALOGUER
#   CYPRESS_PASSWORD_LEXICOGRAPHER
# Optional: BETMAS_COMPOSE / BETMAS_COMPOSE_OVERRIDE (see exist-client-query.sh)
#
# A single quote in a password would break the XQuery string literal — same
# constraint as the old curl path.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
QUERY_SH="$ROOT/scripts/exist-client-query.sh"

: "${CYPRESS_PASSWORD_CATALOGUER:?CYPRESS_PASSWORD_CATALOGUER is required}"
: "${CYPRESS_PASSWORD_LEXICOGRAPHER:?CYPRESS_PASSWORD_LEXICOGRAPHER is required}"

if [[ "$CYPRESS_PASSWORD_CATALOGUER" == *"'"* || "$CYPRESS_PASSWORD_LEXICOGRAPHER" == *"'"* ]]; then
  echo "provision-test-users: passwords must not contain a single quote" >&2
  exit 1
fi

run_q() {
  local out
  out="$("$QUERY_SH" "$1")"
  printf '%s\n' "$out"
}

# create-account also creates a personal group named like the user. If a prior
# run removed the account but left the group, recreate would throw — drop an
# orphan personal group first. Cataloguer also needs Editors (nav.xqm).
cat_out="$(run_q "if (sm:user-exists('JinntecCatalogue')) then 'user exists' else (if (sm:group-exists('JinntecCatalogue')) then sm:remove-group('JinntecCatalogue') else (), sm:create-account('JinntecCatalogue', '${CYPRESS_PASSWORD_CATALOGUER}', 'Cataloguers'), sm:add-group-member('Editors', 'JinntecCatalogue'), 'user created')")"
lex_out="$(run_q "if (sm:user-exists('JinntecLexicon')) then 'user exists' else (if (sm:group-exists('JinntecLexicon')) then sm:remove-group('JinntecLexicon') else (), sm:create-account('JinntecLexicon', '${CYPRESS_PASSWORD_LEXICOGRAPHER}', 'Cataloguers'), 'user created')")"

printf 'JinntecCatalogue: %s\n' "$cat_out"
printf 'JinntecLexicon: %s\n' "$lex_out"

case "$cat_out" in
  'user exists' | 'user created') ;;
  *)
    echo "provision-test-users: unexpected JinntecCatalogue result: $cat_out" >&2
    exit 1
    ;;
esac
case "$lex_out" in
  'user exists' | 'user created') ;;
  *)
    echo "provision-test-users: unexpected JinntecLexicon result: $lex_out" >&2
    exit 1
    ;;
esac
