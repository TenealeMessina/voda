#!/usr/bin/env bash
set -euo pipefail

repo_root=$(git rev-parse --show-toplevel 2>/dev/null || true)
if [[ -z "$repo_root" ]]; then
  echo "Error: this script must be run inside a git repository."
  exit 1
fi
cd "$repo_root"

if ! git diff --quiet --ignore-submodules -- || ! git diff --cached --quiet --ignore-submodules --; then
  echo "Uncommitted changes detected."
else
  echo "No changes staged or unstaged. Nothing to commit."
  exit 0
fi

read -rp "Commit message: " commit_message
while [[ -z "${commit_message// /}" ]]; do
  echo "Commit message cannot be empty."
  read -rp "Commit message: " commit_message
done

read -rp "Stage all modified and deleted files before commit? [Y/n] " stage_all
stage_all=${stage_all:-Y}
if [[ "$stage_all" =~ ^[Yy]$ ]]; then
  git add -A
fi

git commit -m "$commit_message"
current_branch=$(git rev-parse --abbrev-ref HEAD)

echo "Pushing branch '$current_branch'..."
git push origin "$current_branch"

echo "Push complete."