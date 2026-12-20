#!/bin/sh
set -eu

version="v${npm_package_version}"
arch=$(uname -m)
site_zip="dist/MorningSide-$version-site.zip"
mac_zip="dist/MorningSide-$version-macOS-$arch.zip"

pnpm build
# The web build preserves MorningSide.app. Stage only public site files for both destinations.
mkdir -p dist/site
cp -R dist/index.html dist/static dist/og.jpeg dist/site/
ditto -c -k --norsrc dist/site "$site_zip"

pnpm mac
codesign --verify --strict dist/MorningSide.app
ditto -c -k --norsrc --keepParent dist/MorningSide.app "$mac_zip"
unzip -tq "$site_zip"
unzip -tq "$mac_zip"
printf 'Packaged %s and %s\n' "$site_zip" "$mac_zip"
if [ "${1:-}" = "--package-only" ]; then exit 0; fi

commit=$(git rev-parse HEAD)
tag="$version-$(git rev-parse --short=12 "$commit")"
# gh can leave a draft if an upload fails. Finish it before syncing the site.
if draft=$(gh release view "$tag" --json isDraft --jq .isDraft 2>/dev/null); then
  if [ "$draft" = true ]; then
    gh release upload "$tag" "$site_zip" "$mac_zip" --clobber
    gh release edit "$tag" --draft=false
  else
    printf 'Reusing published release %s\n' "$tag"
  fi
else
  gh release create "$tag" "$site_zip" "$mac_zip" \
    --target "$commit" --title "MorningSide $tag" \
    --notes "Static website and macOS app ($arch, ad hoc signed, not notarized)."
fi
aws s3 sync dist/site/ s3://demo.nikhil.io/morningside/ --delete --profile nikhil.io
