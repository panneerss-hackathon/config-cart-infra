#!/usr/bin/env bash
# reset.sh — Full wipe + rebuild + deploy + seed (clean slate)
# Usage: ./scripts/reset.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "╔══════════════════════════════════════════╗"
echo "║       ConfigCart — Full Reset            ║"
echo "╚══════════════════════════════════════════╝"
echo "This will DELETE all data and rebuild from scratch."
read -p "Are you sure? [y/N] " confirm
[[ "$confirm" =~ ^[Yy]$ ]] || { echo "Aborted."; exit 0; }

echo ""
echo "Step 1/4 — Teardown (with volumes)..."
"$SCRIPT_DIR/teardown.sh" --volumes

echo ""
echo "Step 2/4 — Build images..."
"$SCRIPT_DIR/build.sh"

echo ""
echo "Step 3/4 — Deploy stack..."
"$SCRIPT_DIR/deploy.sh"

echo ""
echo "Step 4/4 — Seed real data..."
node "$SCRIPT_DIR/seed.js"

echo ""
echo "✓ ConfigCart reset complete with fresh seed data!"
