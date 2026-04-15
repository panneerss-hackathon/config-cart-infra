#!/usr/bin/env bash
# teardown.sh — Stops all ConfigCart containers
# Usage: ./scripts/teardown.sh [--volumes]
#   --volumes   also delete postgres/redis data volumes (full wipe)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRA_DIR="$(dirname "$SCRIPT_DIR")"
WIPE_VOLUMES=false

for arg in "$@"; do
  case $arg in
    --volumes|-v) WIPE_VOLUMES=true ;;
  esac
done

cd "$INFRA_DIR"

echo "╔══════════════════════════════════════════╗"
echo "║       ConfigCart — Teardown              ║"
echo "╚══════════════════════════════════════════╝"

if [ "$WIPE_VOLUMES" = true ]; then
  echo "⚠  Removing containers AND data volumes..."
  docker compose down --volumes --remove-orphans
  echo "✓ Containers and volumes removed."
else
  echo "▶ Stopping containers (data preserved)..."
  docker compose down --remove-orphans
  echo "✓ Containers stopped. Data volumes kept."
  echo "  To also wipe data: ./scripts/teardown.sh --volumes"
fi
