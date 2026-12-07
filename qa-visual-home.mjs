import { chromium } from 'playwright-core';

const CHROME_PATH = '/home/nextlevelbr/.local/bin/chromium';

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME_PATH });
  const page = await browser.newPage();
  await page.goto('file:///home/nextlevelbr/workspace/default/public/static/home-nextlevel-tech.html');

  // === QA em 360px ===
  await page.setViewportSize({ width: 360, height: 800 });
  await page.waitForTimeout(1000);
  console.log('=== 360px (Celular) ===');
  console.log('Rolagem horizontal:', await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth ? 'PROBLEMA' : 'OK'));

  // Verifica as tags
  const tags360 = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.origin-tag')).map(t => ({ text: t.textContent.trim(), color: window.getComputedStyle(t).color, bgColor: window.getComputedStyle(t).backgroundColor }));
  });
  console.log('Tags em 360px:');
  tags360.forEach(t => console.log(`  "${t.text}" cor=${t.color} bg=${t.bgColor}`));

  // Screenshot 360px
  await page.screenshot({ path: '/tmp/qa-home-360px.png', fullPage: true });

  // === QA em 768px ===
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(1000);
  console.log('\n=== 768px (Tablet) ===');
  console.log('Rolagem horizontal:', await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth ? 'PROBLEMA' : 'OK'));
  console.log('Nav links visíveis:', await page.evaluate(() => Array.from(document.querySelectorAll('header nav a.nav-link')).every(l => l.offsetParent === null) ? 'ocultos (OK)' : 'visíveis (problema)'));
  await page.screenshot({ path: '/tmp/qa-home-768px.png', fullPage: true });

  // === QA em 1440px ===
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(1000);
  console.log('\n=== 1440px (Computador) ===');
  console.log('Rolagem horizontal:', await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth ? 'PROBLEMA' : 'OK'));
  console.log('Nav links visíveis:', await page.evaluate(() => Array.from(document.querySelectorAll('header nav a.nav-link')).every(l => l.offsetParent !== null) ? 'visíveis (OK)' : 'ocultos (problema)'));
  await page.screenshot({ path: '/tmp/qa-home-1440px.png', fullPage: true });

  // === Contraste de texto ===
  console.log('\n=== Contraste de texto ===');
  const contrast = await page.evaluate(() => {
    const body = window.getComputedStyle(document.body);
    const h1 = document.querySelector('.hero h1');
    const h1Style = h1 ? window.getComputedStyle(h1) : null;
    return {
      bodyBg: body.backgroundColor,
      h1Color: h1Style ? h1Style.color : 'n/a',
    };
  });
  console.log('Cor de fundo:', contrast.bodyBg);
  console.log('Cor do título H1:', contrast.h1Color);

  // === Verifica grid de módulos origin em 1440px ===
  const gridCols = await page.evaluate(() => {
    const grid = document.querySelector('.origin-grid');
    if (!grid) return 'não encontrado';
    const style = window.getComputedStyle(grid);
    return style.gridTemplateColumns;
  });
  console.log('\nGrid origin em 1440px:', gridCols);

  // === Verifica módulos em 360px (1 coluna) ===
  await page.setViewportSize({ width: 360, height: 800 });
  await page.waitForTimeout(500);
  const gridCols360 = await page.evaluate(() => {
    const grid = document.querySelector('.origin-grid');
    if (!grid) return 'não encontrado';
    return window.getComputedStyle(grid).gridTemplateColumns;
  });
  console.log('Grid origin em 360px:', gridCols360);

  // === Textos dos módulos ===
  const modules = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.origin-module')).map(m => {
      const h3 = m.querySelector('h3');
      const tag = m.querySelector('.origin-tag');
      const value = m.querySelector('.origin-value');
      return {
        title: h3 ? h3.textContent.trim() : '',
        tag: tag ? tag.textContent.trim() : '',
        value: value ? value.textContent.trim() : ''
      };
    });
  });
  console.log('\nMódulos Origin:');
  modules.forEach(m => console.log(`  ${m.title} → ${m.tag} → ${m.value}`));

  await browser.close();
  console.log('\n=== QA VISUAL CONCLUÍDO ===');
})();