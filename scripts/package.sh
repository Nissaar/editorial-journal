#!/usr/bin/env bash
# Package editorial-journal into a clean Ghost-uploadable zip archive (dist/editorial-journal.zip).
set -euo pipefail

ROOT=$(cd "$(dirname "$0")/.." && pwd)
mkdir -p "${ROOT}/dist"

python3 - "${ROOT}" <<'PY'
import os
import sys
import zipfile

root = sys.argv[1]
out = os.path.join(root, "dist", "editorial-journal.zip")
exclude_dirs = {".git", ".github", "dist", "node_modules", "scripts", "__pycache__"}
exclude_files = {".gitignore", ".DS_Store", "editorial-journal.zip"}

with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:
    for dp, dirs, files in os.walk(root):
        dirs[:] = sorted(d for d in dirs if d not in exclude_dirs)
        for fn in sorted(files):
            if fn in exclude_files or fn.endswith(".zip") or fn.endswith(".tar.gz"):
                continue
            full = os.path.join(dp, fn)
            rel = os.path.relpath(full, root)
            zf.write(full, rel)

print(f"Packaged {out} ({os.path.getsize(out):,} bytes)")
PY
