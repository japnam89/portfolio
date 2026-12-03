#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"

git pull --ff-only origin main
docker compose pull web
docker compose up -d --force-recreate web
docker compose ps web
