#!/usr/bin/env bash
# build.sh — Builds Docker images for api and web
# Usage: ./scripts/build.sh [version-tag]
set -euo pipefail

VERSION="${1:-latest}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRA_DIR="$(dirname "$SCRIPT_DIR")"
ROOT_DIR="$(dirname "$INFRA_DIR")"

echo "╔══════════════════════════════════════════╗"
echo "║       ConfigCart — Image Builder         ║"
echo "╚══════════════════════════════════════════╝"
echo "Version: $VERSION"
echo ""

# ── Build API ─────────────────────────────────────────────────────────────────
echo "▶ Building Spring Boot API image..."
docker build \
  --file "$ROOT_DIR/configcart-api/Dockerfile" \
  --tag "configcart/api:$VERSION" \
  --tag "configcart/api:latest" \
  "$ROOT_DIR/configcart-api"
echo "✓ configcart/api:$VERSION built"
echo ""

# ── Build Web ─────────────────────────────────────────────────────────────────
echo "▶ Building Angular Web image..."
docker build \
  --file "$ROOT_DIR/configcart-web/Dockerfile" \
  --tag "configcart/web:$VERSION" \
  --tag "configcart/web:latest" \
  "$ROOT_DIR/configcart-web"
echo "✓ configcart/web:$VERSION built"
echo ""

echo "══════════════════════════════════════════"
echo "  Both images built successfully."
echo "  Run ./scripts/deploy.sh to start the stack."
echo "══════════════════════════════════════════"
