#!/bin/bash
# 15 Dec 2026 (owner: language picker): downloads the translation sources into tools/i18n/.cache (not kept in git).
# Only needed to run tools/i18n/third_party.py again; build.py works from the files already in the repository.
#  - scratch-l10n 4.0.46 (npm): the last release under the BSD 3-Clause licence (5.0.0 and later are AGPL, not used)
#  - CLDR 49 (npm, Unicode licence): language names, right-to-left, how many people speak each language
#  - OOUI, jquery.uls, VisualEditor (GitHub, MIT licence): common words translated on translatewiki.net
set -e
cd "$(dirname "$0")"; mkdir -p .cache; cd .cache
for p in scratch-l10n@4.0.46 cldr-core@49.0.0 cldr-localenames-full@49.0.0 cldr-misc-full@49.0.0; do
  n=${p%@*}; [ -d "$n" ] && continue
  f=$(npm pack "$p" --silent | tail -1); mkdir -p "$n"; tar xzf "$f" -C "$n" --strip-components=1; rm -f "$f"
done
for r in oojs-ui jquery.uls VisualEditor; do
  [ -d "$r" ] && continue
  git clone -q --depth 1 --filter=blob:none --sparse "https://github.com/wikimedia/$r" "$r"; (cd "$r" && git sparse-checkout set i18n)
done
echo "sources ready in $(pwd)"
