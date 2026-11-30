#!/usr/bin/env bash
# Copy report shells onto a gh-pages checkout and push with rebase retry.
# Usage:
#   scripts/publish-gh-pages.sh [--dir DIR] [--latest LHCI_DIR ENV] [--message MSG]
# DIR defaults to ./gh-pages (must already exist as checkout or worktree).
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
dir="$root/gh-pages"
latest_lhci=""
latest_env=""
message='chore(pages): refresh reports hub UI'

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dir)
      dir="$2"
      shift 2
      ;;
    --latest)
      latest_lhci="$2"
      latest_env="$3"
      shift 3
      ;;
    --message)
      message="$2"
      shift 2
      ;;
    *)
      echo "unknown arg: $1" >&2
      exit 2
      ;;
  esac
done

if [[ ! -d "$dir/.git" && ! -f "$dir/.git" ]]; then
  echo "gh-pages dir missing or not a git checkout: $dir" >&2
  exit 1
fi

bash "$root/pages/publish.sh" "$dir"

if [[ -n "$latest_lhci" ]]; then
  if [[ -z "$latest_env" ]]; then
    echo "--latest needs LHCI_DIR and ENV (container|production)" >&2
    exit 2
  fi
  if ! compgen -G "$latest_lhci/lhr-*.json" > /dev/null; then
    echo "no lhr-*.json under $latest_lhci; skipping latest HTML" >&2
  else
    node "$root/scripts/lighthouse-latest-pages.mjs" \
      "$latest_lhci" "$dir/lighthouse/$latest_env/latest"
  fi
fi

cd "$dir"
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add index.html shared bench lighthouse a11y
if git diff --staged --quiet; then
  echo 'no pages changes'
  exit 0
fi
git commit -m "$message"

# Concurrent benchmark / lighthouse / a11y pushes collide; rebase-retry.
for attempt in 1 2 3; do
  if git push origin HEAD:gh-pages; then
    exit 0
  fi
  echo "push failed (attempt $attempt); rebase and retry" >&2
  git pull --rebase origin gh-pages
done
echo 'push failed after retries' >&2
exit 1
