#!/usr/bin/env bash
# Back-compat wrapper — prefer pages/publish.sh.
set -euo pipefail
exec "$(cd "$(dirname "$0")/.." && pwd)/publish.sh" "$@"
