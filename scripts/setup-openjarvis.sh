#!/usr/bin/env bash
# Bootstrap the OpenJarvis submodule.
#
# Prerequisites: Python 3.10+, uv, Rust toolchain, git.
# See https://github.com/open-jarvis/openjarvis for details.

set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root"

if [ ! -f openjarvis/pyproject.toml ]; then
  echo "Initializing openjarvis submodule..."
  git submodule update --init --recursive openjarvis
fi

cd openjarvis

echo "Syncing Python dependencies with uv..."
uv sync

echo "Building Rust extension with maturin..."
uv run maturin develop -m rust/crates/openjarvis-python/Cargo.toml

echo
echo "Done. Try: (cd openjarvis && uv run jarvis --help)"
