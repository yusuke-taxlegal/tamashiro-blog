// 使い方: node shot.cjs <名前（.html抜き）> [出力先]
// Chromium で3倍の解像度で撮る（.stage の大きさに合わせる）。図は幅360pxの縦長で作る（スマホで読めるように）
const { chromium } = require('playwright');
const path = require('node:path');
(async () => {
  const name = process.argv[2];
  const out = process.argv[3] || `/private/tmp/claude-501/s/239451695890/scratchpad/case3/fig/${name}.png`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 3, viewport: { width: 1010, height: 800 } });
  await page.goto('file://' + path.resolve(`${name}.html`));
  await page.locator('.stage').screenshot({ path: out });
  await browser.close();
  console.log(out);
})();
