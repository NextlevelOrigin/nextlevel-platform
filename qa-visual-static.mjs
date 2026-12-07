import { chromium } from 'playwright-core';

const CHROME_PATH = '/home/nextlevelbr/.local/bin/chromium';

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME_PATH });
  const page = await browser.newPage();
  await page.goto('file:///home/nextlevelbr/workspace/default/static/home-nextlevel-tech.html');

  const sizes = [
    { name: '360px-mobile', width: 360, height: 800 },
    { name: '768px-tablet', width: 768, height: 1024 },
    { name: '1440px-desktop', width: 1440, height: 900 },
  ];

  for (const s of sizes) {
    await page.setViewportSize({ width: s.width, height: s.height });
    await page.waitForTimeout(1000);
    const filename = `qa-visual-static-${s.name}.png`;
    await page.screenshot({ path: '/tmp/' + filename, fullPage: true });
    console.log('Salvo: /tmp/' + filename + ' (' + s.width + 'x' + s.height + ')');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth ? 'SIM' : 'não');
    console.log('  Rolagem horizontal em ' + s.name + ': ' + overflow);
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(1000);
  const positions = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.origin-module')).map(m => {
      const r = m.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width) };
    });
  });
  console.log('Posições dos módulos em 1440px:');
  positions.forEach(p => console.log('  x=' + p.x + ' y=' + p.y + ' w=' + p.w));

  const tags = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.origin-tag')).map(t => t.textContent.trim());
  });
  console.log('Tags: ' + tags.join(', '));

  await browser.close();
})();
