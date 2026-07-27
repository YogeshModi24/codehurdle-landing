const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const videoDir = path.join(__dirname, 'videos');
  if (!fs.existsSync(videoDir)) fs.mkdirSync(videoDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: videoDir, size: { width: 1280, height: 800 } }
  });

  const page = await context.newPage();
  console.log("Navigating to http://localhost:3000...");
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  console.log("Scrolling through landing page...");
  const maxScroll = await page.evaluate(() => document.body.scrollHeight - window.innerHeight);
  
  for (let y = 0; y <= maxScroll; y += 60) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(50);
  }

  await page.waitForTimeout(2000);

  await context.close();
  await browser.close();

  const files = fs.readdirSync(videoDir);
  const webmFile = files.find(f => f.endsWith('.webm'));
  if (webmFile) {
    console.log('SUCCESS_RECORDING:', path.join(videoDir, webmFile));
  }
})();
