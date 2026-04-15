#!/usr/bin/env bash
# deploy.sh — Starts the full ConfigCart stack
# Usage: ./scripts/deploy.sh [--build] [--seed]
#   --build   rebuild images before starting
#   --seed    run seed script after stack is healthy
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRA_DIR="$(dirname "$SCRIPT_DIR")"
BUILD=false
SEED=false

for arg in "$@"; do
  case $arg in
    --build) BUILD=true ;;
    --seed)  SEED=true  ;;
  esac
done

cd "$INFRA_DIR"

# Copy .env if not present
if [ ! -f .env ]; then
  echo "⚠  No .env found — copying from .env.example"
  cp .env.example .env
  echo "⚠  Please review .env and re-run."
fi

echo "╔══════════════════════════════════════════╗"
echo "║       ConfigCart — Deploy                ║"
echo "╚══════════════════════════════════════════╝"

if [ "$BUILD" = true ]; then
  echo "▶ Building images..."
  "$SCRIPT_DIR/build.sh"
fi

echo "▶ Starting containers..."
docker compose up -d --remove-orphans

echo ""
echo "▶ Waiting for API to be healthy..."
RETRY=0
MAX_RETRIES=30
until curl -sf http://localhost:8080/actuator/health > /dev/null 2>&1; do
  RETRY=$((RETRY + 1))
  if [ $RETRY -ge $MAX_RETRIES ]; then
    echo "✗ API did not become healthy in time. Check: docker compose logs api"
    exit 1
  fi
  printf "."
  sleep 3
done
echo ""
echo "✓ API is healthy!"

if [ "$SEED" = true ]; then
  echo ""
  echo "▶ Running seed script..."
  node "$SCRIPT_DIR/seed.js"
fi

echo ""
echo "══════════════════════════════════════════"
echo "  ConfigCart is running!"
echo ""
echo "  🌐 App:       http://localhost:${HTTP_PORT:-80}"
echo "  📖 Swagger:   http://localhost:${HTTP_PORT:-80}/swagger-ui.html"
echo "  🔑 Admin:     admin@configcart.com / Admin@1234"
echo ""
echo "  To stop:      ./scripts/teardown.sh"
echo "  To seed data: node ./scripts/seed.js"
echo "══════════════════════════════════════════"
