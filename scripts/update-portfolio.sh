#!/usr/bin/env bash
set -euo pipefail

SOURCE="${BASH_SOURCE[0]}"
while [[ -L "$SOURCE" ]]; do
  SOURCE_DIR="$(cd -P "$(dirname "$SOURCE")" && pwd)"
  SOURCE="$(readlink "$SOURCE")"
  [[ "$SOURCE" = /* ]] || SOURCE="$SOURCE_DIR/$SOURCE"
done

REPO_ROOT="$(cd -P "$(dirname "$SOURCE")/.." && pwd)"
cd "$REPO_ROOT"

git pull --ff-only origin main
docker compose pull web
docker compose up -d --force-recreate web
docker compose ps web
