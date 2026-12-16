import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const html = readFileSync('dist/LowSteps.html', 'utf8');
assert.match(html, /<title>Four Seasons at Columbia<\/title>/);
assert.equal(html.match(/<title>/g)?.length, 1);
assert.doesNotMatch(html, /<script\b[^>]*\bsrc\s*=|<link\b[^>]*stylesheet/i);
assert.doesNotMatch(html, /Campus studio/);
for (const [, url] of html.matchAll(/url\(\s*["']?([^"'\s)]+)/g)) {
  assert.ok(url.startsWith('data:') || url.startsWith('#'), 'External CSS resource: ' + url.slice(0, 40));
}
for (const asset of [
  'fonts/TrajanPro-Regular.otf',
  'fonts/TrajanPro-Bold.otf',
  'textures/inscriptions.png',
  ...[0, 1, 2].map((i) => 'textures/alma-mater/' + i + '.jpg'),
  ...[0, 1, 2, 3].map((i) => 'models/part-' + i + '.bin'),
]) {
  assert.ok(
    html.includes(readFileSync('src/assets/' + asset).toString('base64')),
    'Missing inline asset ' + asset,
  );
}
console.log('Verified offline HTML, title, fonts, scan and textures.');
