import { preview } from 'vite';
import { chromium } from 'playwright';

const server = await preview({
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
});

try {
  const url = server.resolvedUrls?.local[0] ?? 'http://127.0.0.1:4173/';
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  await page.goto(url, { waitUntil: 'networkidle' });

  const ariaTree = await page.locator('body').ariaSnapshot();
  const buttons = await page.locator('button').all();
  const unlabeledButtons = [];
  for (const btn of buttons) {
    const label = (await btn.getAttribute('aria-label')) || (await btn.innerText()).trim();
    if (!label) unlabeledButtons.push(await btn.evaluate((el) => el.outerHTML));
  }

  const likeBtn = page.getByRole('button', { name: /like evidence post by himass/i });
  const before = await likeBtn.getAttribute('aria-pressed');
  await likeBtn.click();
  const after = await likeBtn.getAttribute('aria-pressed');

  await browser.close();

  console.log('=== PLAYWRIGHT REAL CHROME ARIA SNAPSHOT ===');
  console.log(ariaTree);
  console.log(`Console errors: ${consoleErrors.length}`);
  console.log(`Buttons checked: ${buttons.length}, Unlabeled: ${unlabeledButtons.length}`);
  console.log(`Like aria-pressed transition: ${before} -> ${after}`);

  if (consoleErrors.length > 0 || unlabeledButtons.length > 0 || before !== 'false' || after !== 'true') {
    console.error('Console errors:', consoleErrors);
    process.exitCode = 1;
  }
} finally {
  server.httpServer.closeAllConnections?.();
  server.httpServer.close();
}
