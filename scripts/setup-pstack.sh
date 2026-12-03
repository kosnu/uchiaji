#!/bin/sh
set -eu

root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd -P)
source_url=https://github.com/backnotprop/pstack.git
revision=0bd986baf1396abce4fdfbf9b9fad072c9ef1c5c
target=$root/.agents/skills/pstack

if [ -e "$target" ] || [ -L "$target" ]; then
  if [ ! -L "$target" ] && [ -d "$target/.git" ] &&
    [ "$(git -C "$target" rev-parse HEAD)" = "$revision" ] &&
    [ -z "$(git -C "$target" status --porcelain --untracked-files=all)" ]; then
    printf '%s\n' "pstack is already installed at $revision."
    exit 0
  fi
  printf '%s\n' 'pstack already exists and differs from the configured snapshot. Nothing was overwritten.' >&2
  exit 1
fi

for directory in "$root/.agents" "$root/.agents/skills"; do
  if [ -L "$directory" ]; then
    printf '%s\n' 'Expected project-local skills directories, not a symbolic link.' >&2
    exit 1
  fi
done

mkdir -p "$root/.agents/skills"
scratch=$(mktemp -d "$root/.agents/.pstack-setup.XXXXXX")
trap 'rm -rf "$scratch"' EXIT
git -c core.hooksPath=/dev/null -C "$scratch" init -q --object-format=sha1
git -c core.hooksPath=/dev/null -C "$scratch" fetch --quiet --no-tags --depth=1 "$source_url" "$revision"
test "$(git -C "$scratch" rev-parse FETCH_HEAD)" = "$revision"
git -c core.hooksPath=/dev/null -C "$scratch" checkout --quiet --detach FETCH_HEAD
test -f "$scratch/skills/poteto-mode/SKILL.md"
test ! -e "$target" && test ! -L "$target"
mv "$scratch" "$target"
printf '%s\n' "Installed pstack $revision in this repository."
