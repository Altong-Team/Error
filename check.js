// 실행: node check.js
const assert = require('node:assert');
const fs = require('node:fs');
const handler = require('./api/index.js');

const get = (url) => {
  const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(b) { this.body = b; } };
  handler({ url }, res);
  return res;
};

const home = get('/');
assert.strictEqual(home.statusCode, 503);
assert.ok(home.body.includes('<title>알통 :: 지식공유 플랫폼</title>'));
assert.ok(home.body.includes('rel="canonical" href="https://www.altong.com/ko"'));
assert.ok(get('/en/main').body.includes('<title>Altong :: Knowledge Sharing Platform</title>'));
assert.ok(!get('/ko/alsong/123').body.includes('rel="canonical"'));
assert.ok(get('/constructor').body.includes('lang="ko"'));
assert.ok(!home.body.includes('undefined'));
for (const f of ['logo.svg', 'favicon.ico', 'favicon-96x96.png', 'favicon-192x192.png', 'robots.txt', 'sitemap.xml',
  'manifest.webmanifest', 'image/V2/Notice/og-image.png', 'image/V2/Notice/og-image-vi.png', '.well-known/assetlinks.json']) {
  assert.ok(fs.statSync(`./public/${f}`).size > 0, f);
}
assert.ok(!fs.existsSync('./public/index.html'), 'public/index.html 이 있으면 / 가 200 으로 나간다');
console.log('ok');
