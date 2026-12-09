// 使い方: node shot-v.cjs <名前（.html抜き）> [出力先]
// スマホで読める縦長の図（台紙の幅360px）を、Chromium で3倍の解像度で撮る（.stage の大きさに合わせる。幅1080px）
const { chromium } = require('playwright');
const path = require('node:path');
(async () => {
  const name = process.argv[2];
  const out = process.argv[3] || `/tmp/blog-fig/${name}.png`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 3, viewport: { width: 400, height: 800 } });
  await page.goto('file://' + path.resolve(`${name}.html`));
  const box = await page.locator('.stage').boundingBox();
  await page.locator('.stage').screenshot({ path: out });
  await browser.close();
  console.log(out, Math.round(box.width * 3) + 'x' + Math.round(box.height * 3));
})();
