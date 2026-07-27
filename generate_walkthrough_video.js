const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

(async () => {
  const frameDir = path.join(__dirname, 'frames');
  if (fs.existsSync(frameDir)) fs.rmSync(frameDir, { recursive: true, force: true });
  fs.mkdirSync(frameDir, { recursive: true });

  console.log('🚀 Launching Puppeteer browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 2 });

  console.log('🌐 Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  console.log('📸 Capturing Hero section frames...');
  let frameIndex = 0;

  async function captureFrame(count = 1, delay = 50) {
    for (let i = 0; i < count; i++) {
      const filename = path.join(frameDir, `frame_${String(frameIndex).padStart(4, '0')}.png`);
      await page.screenshot({ path: filename, fullPage: false });
      frameIndex++;
      if (delay > 0) await page.evaluate((ms) => new Promise(r => setTimeout(r, ms)), delay);
    }
  }

  // Hold at Hero for 2 seconds (50 frames at 40ms)
  await captureFrame(50, 40);

  // Smooth scroll parameters
  const totalHeight = await page.evaluate(() => document.body.scrollHeight - window.innerHeight);
  const scrollSteps = 100;
  const stepSize = totalHeight / scrollSteps;

  console.log(`📜 Scrolling smoothly through page (${totalHeight}px total)...`);
  for (let i = 1; i <= scrollSteps; i++) {
    const currentY = stepSize * i;
    await page.evaluate((y) => window.scrollTo(0, y), currentY);
    await captureFrame(1, 30);

    if (i === Math.floor(scrollSteps * 0.25) || 
        i === Math.floor(scrollSteps * 0.50) || 
        i === Math.floor(scrollSteps * 0.75) || 
        i === scrollSteps) {
      await captureFrame(20, 40);
    }
  }

  console.log(`✅ Total frames captured: ${frameIndex}`);
  await browser.close();

  // Convert frame sequence to MP4 using ffmpeg
  const mp4Output = path.join(__dirname, 'public', 'walkthrough.mp4');
  const webpOutput = path.join(__dirname, 'public', 'walkthrough.webp');

  console.log('🎬 Encoding frames to MP4 with ffmpeg...');
  const ffmpegCmd = `ffmpeg -y -r 25 -i "${path.join(frameDir, 'frame_%04d.png')}" -c:v libx264 -pix_fmt yuv420p -preset medium -crf 20 "${mp4Output}"`;
  execSync(ffmpegCmd, { stdio: 'inherit' });

  console.log('🖼️ Encoding frames to WebP with ffmpeg...');
  try {
    const webpCmd = `ffmpeg -y -r 15 -i "${path.join(frameDir, 'frame_%04d.png')}" -c:v libwebp -vf "scale=800:-1" -loop 0 "${webpOutput}"`;
    execSync(webpCmd, { stdio: 'inherit' });
  } catch (e) {
    console.log('⚠️ WebP encoding skipped or fallback used.');
  }

  // Clean up frames folder
  if (fs.existsSync(frameDir)) fs.rmSync(frameDir, { recursive: true, force: true });

  console.log('🎉 Walkthrough video generation complete!');
  console.log(`   MP4: ${mp4Output}`);
})();
