// 使い方: NODE_PATH=<playwright のある node_modules> node shot.cjs <名前（.html抜き）> [出力先]
// Chromium で3倍の解像度で撮る（.stage の大きさに合わせる）。図解は幅360pxの縦長で作る（スマホで読めるように）
const { chromium } = require('playwright');
const path = require('node:path');
(async () => {
  const name = process.argv[2];
  const out = process.argv[3] || `/tmp/blog-fig/${name}.png`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 3, viewport: { width: 420, height: 900 } });
  await page.goto('file://' + path.resolve(__dirname, `${name}.html`));
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.stage').screenshot({ path: out });
  await browser.close();
  console.log(out);
})();
