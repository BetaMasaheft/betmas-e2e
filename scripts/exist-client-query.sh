#!/usr/bin/env bash
# Run an XQuery via the eXist Java client inside the betmas container.
#
# After BetMas#287, REST ad-hoc submission is disabled
# (web.xml xquery-submission=disabled → HTTP 403 on ?_query=…).
# Stored modules and the in-container client remain the supported paths;
# BetMas bats already use this client shape (test/restore-users-from-volume.bats).
#
# Usage (from betmas-e2e root, CI layout with BetMas/ checkout):
#   ./scripts/exist-client-query.sh '1 + 1'
#
# Local sibling layout:
#   BETMAS_COMPOSE=../BetMas/docker-compose.yml ./scripts/exist-client-query.sh '1 + 1'
#
# Env:
#   BETMAS_COMPOSE           default BetMas/docker-compose.yml
#   BETMAS_COMPOSE_OVERRIDE  default .github/ci/docker-compose.ci-override.yml
#   EXIST_USER / EXIST_PASS  default admin / empty
set -euo pipefail

QUERY="${1:?usage: exist-client-query.sh '<xquery>'}"

BETMAS_COMPOSE="${BETMAS_COMPOSE:-BetMas/docker-compose.yml}"
BETMAS_COMPOSE_OVERRIDE="${BETMAS_COMPOSE_OVERRIDE:-.github/ci/docker-compose.ci-override.yml}"
EXIST_USER="${EXIST_USER:-admin}"
EXIST_PASS="${EXIST_PASS:-}"

compose=(docker compose -f "$BETMAS_COMPOSE" -f "$BETMAS_COMPOSE_OVERRIDE")

out_c="/tmp/exist_client_query_$$"
out_l="$(mktemp)"
cleanup() {
  rm -f "$out_l"
}
trap cleanup EXIT

# Client logs + JVM JAVA_TOOL_OPTIONS chatter are discarded; -O keeps the
# result file clean. Base image has no coreutils, so read it back with
# `compose cp` (progress lines also discarded). Fail closed on either step.
if ! "${compose[@]}" exec -T betmas \
  java org.exist.start.Main client --no-gui -u "$EXIST_USER" -P "$EXIST_PASS" \
  -x "$QUERY" -O "$out_c" >/dev/null 2>&1; then
  echo "exist-client-query: client exec failed" >&2
  exit 1
fi
if ! "${compose[@]}" cp "betmas:$out_c" "$out_l" >/dev/null 2>&1; then
  echo "exist-client-query: compose cp of result failed ($out_c)" >&2
  exit 1
fi
# Empty sequence is a valid result (e.g. string-join of no items) — do not
# treat a zero-byte file as failure.
# Do not add a trailing newline beyond what the client wrote.
cat "$out_l"
