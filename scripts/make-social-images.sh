#!/usr/bin/env bash
# Regenerates the two images that are rendered from source files:
#   public/og.png                 from scripts/og-card.html  (link preview)
#   public/apple-touch-icon.png   from public/favicon.svg    (home-screen icon)
#
# Needs macOS, Google Chrome and a network connection (the card loads web
# fonts).
# Set CHROME to the browser binary if it is not in the default macOS location.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
profile="$(mktemp -d)"
trap 'rm -rf "$profile"' EXIT

shot() {
  # shot <width,height> <output> <source>
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
    --no-default-browser-check --user-data-dir="$profile" \
    --window-size="$1" --virtual-time-budget=5000 \
    --screenshot="$2" "file://$3" >/dev/null 2>&1
}

shot 1200,630 "$root/public/og.png" "$root/scripts/og-card.html"

# Chrome will not open a window as small as 180px, so render the icon large
# and scale it down (sips ships with macOS).
shot 720,720 "$profile/icon.png" "$root/public/favicon.svg"
sips -z 180 180 "$profile/icon.png" --out "$root/public/apple-touch-icon.png" >/dev/null

echo "Wrote public/og.png and public/apple-touch-icon.png"
