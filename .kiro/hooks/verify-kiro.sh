#!/bin/bash
# FrankenSpec Hook: Verify .kiro and LICENSE exist

set -e

PROJECT_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"

echo "⚡ FrankenSpec Hook: Verifying project structure..."

# Check .kiro directory exists
if [ ! -d "$PROJECT_ROOT/.kiro" ]; then
    echo "❌ ERROR: .kiro directory not found in project root"
    exit 1
fi

# Check LICENSE file exists
if [ ! -f "$PROJECT_ROOT/LICENSE" ]; then
    echo "❌ ERROR: LICENSE file not found in project root"
    exit 1
fi

echo "✅ Verification passed: .kiro directory and LICENSE file exist"
exit 0
