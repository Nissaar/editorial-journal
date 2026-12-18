#!/usr/bin/env bash
# Create the public GitHub repository and publish v1.0.0 with dist/editorial-journal.zip attached.
set -euo pipefail

ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "${ROOT}"

REPO_NAME="${1:-editorial-journal}"
TAG="${2:-v1.0.0}"

./scripts/package.sh

OWNER=$(gh api user --jq .login)
echo "Publishing ${OWNER}/${REPO_NAME} (${TAG})..."

if ! gh repo view "${OWNER}/${REPO_NAME}" >/dev/null 2>&1; then
    gh repo create "${OWNER}/${REPO_NAME}" \
        --public \
        --description "Modern Swiss-editorial Ghost 5 & 6 theme with Black, Emerald & Crimson palette, magazine bento layout, self-hosted fonts, and diagram lightbox" \
        --source "${ROOT}" \
        --remote origin \
        --push
else
    git remote get-url origin >/dev/null 2>&1 || git remote add origin "https://github.com/${OWNER}/${REPO_NAME}.git"
    git push -u origin main
fi

git push origin "${TAG}"

if ! gh release view "${TAG}" -R "${OWNER}/${REPO_NAME}" >/dev/null 2>&1; then
    gh release create "${TAG}" "${ROOT}/dist/editorial-journal.zip" \
        -R "${OWNER}/${REPO_NAME}" \
        --title "Editorial Journal ${TAG} — Open-Source Ghost Theme" \
        --notes "### Editorial Journal ${TAG}

Ready-to-install Ghost 5.x & 6.x theme archive attached below (**\`editorial-journal.zip\`**).

#### Install in Ghost Admin
1. Download **\`editorial-journal.zip\`** from **Assets** below.
2. Open **Ghost Admin → Settings → Design & branding → Change theme → Upload theme**.
3. Upload \`editorial-journal.zip\` and click **Activate**."
fi

echo "Released: https://github.com/${OWNER}/${REPO_NAME}/releases/tag/${TAG}"
