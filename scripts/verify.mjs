import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const html = readFileSync('dist/index.html', 'utf8');
const js = readdirSync('dist/static/js')
  .filter((file) => file.endsWith('.js'))
  .map((file) => readFileSync('dist/static/js/' + file, 'utf8'))
  .join('');
assert.match(html, /<title>MorningSide — Four Seasons at Columbia<\/title>/);
assert.equal(html.match(/<title>/g)?.length, 1);
assert.match(html, /<script\b[^>]*\bsrc="\.\/static\/js\/[^"]+\.js"/);
assert.doesNotMatch(html, /<link\b[^>]*stylesheet/i);
assert.doesNotMatch(html, /Campus studio/);
for (const [, url] of html.matchAll(/url\(\s*["']?([^"'\s)]+)/g)) {
  assert.ok(url.startsWith('data:') || url.startsWith('#'), 'External CSS resource: ' + url.slice(0, 40));
}
for (const asset of [
  'fonts/TrajanPro-Regular.otf',
  'fonts/TrajanPro-Bold.otf',
  'textures/inscriptions.png',
  'textures/bench.jpg',
  'models/bench.bin',
  ...[0, 1, 2].map((i) => 'textures/alma-mater/' + i + '.jpg'),
  ...[0, 1, 2, 3].map((i) => 'models/part-' + i + '.bin'),
]) {
  assert.ok(
    (html + js).includes(readFileSync('src/assets/' + asset).toString('base64')),
    'Missing inline asset ' + asset,
  );
}
console.log('Verified HTML, JS bundle, title, fonts, scan and textures.');
