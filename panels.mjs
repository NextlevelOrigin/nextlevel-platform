import { chromium } from 'playwright';
const exe = '/home/nextlevelbr/.local/bin/chromium';
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });

async function snap(label) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  // preenche email e senha do lojista demo
  await page.fill('input[name="email"]', 'demo-starter@demonstracao.nextlevel.invalid');
  await page.fill('input[name="password"]', 'demo1234');
  await page.click('button:has-text("Entrar")');
  await page.waitForTimeout(1500);
  // vai ao painel solicitado
  await page.goto(`http://localhost:3000/${label}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `/tmp/kilo/panel-${label}.png`, fullPage: false });
  console.log(`${label}: ${page.url()} -> salvo panel-${label}.png`);
  await page.close();
}

await snap('merchant');
await snap('agencia');
await snap('cliente');
await browser.close();