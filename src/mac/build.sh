#!/bin/sh
set -eu
contents=dist/MorningSide.app/Contents
MORNINGSIDE_MAC=1 rsbuild build --distPath "$contents/Resources"
mkdir -p "$contents/MacOS"
cp src/mac/menu.js "$contents/Resources/menu.js"
cp src/mac/MorningSide.icns "$contents/Resources/MorningSide.icns"
swiftc -module-cache-path node_modules/.cache/swift src/mac/main.swift -o "$contents/MacOS/MorningSide"
cat > "$contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>MorningSide</string>
  <key>CFBundleExecutable</key><string>MorningSide</string>
  <key>CFBundleIconFile</key><string>MorningSide.icns</string>
  <key>CFBundleIdentifier</key><string>io.nikhil.MorningSide</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleVersion</key><string>$npm_package_version</string>
  <key>LSUIElement</key><true/>
</dict>
</plist>
PLIST
codesign --force --sign - dist/MorningSide.app
# In-place resource updates leave the bundle timestamp unchanged. Notify Finder.
touch dist/MorningSide.app
