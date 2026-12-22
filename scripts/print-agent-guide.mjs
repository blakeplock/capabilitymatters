/** Print the built agent guide with canonical links so the same two pages work off site. */
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ executablePath: process.env.CHROME_BINARY || undefined });
try {
  const page = await browser.newPage({ javaScriptEnabled: false });
  const origin = 'https://capabilitymatters.org';
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const file = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
    await route.fulfill({ path: resolve('dist', '.' + file) });
  });
  await page.goto(origin + '/agents/');
  await page.emulateMedia({ media: 'print' });
  const sheets = page.locator('.agent-guide .sheet');
  assert.equal(await sheets.count(), 2);
  for (const sheet of await sheets.all()) {
    const bounds = await sheet.boundingBox();
    const footer = await sheet.locator('.foot').boundingBox();
    assert.ok(footer.y + footer.height <= bounds.y + bounds.height - 24, 'Guide overflow');
  }
  const bytes = await page.pdf({ path: 'dist/agents/agent-guide.pdf', preferCSSPageSize: true, printBackground: true, tagged: true });
  assert.equal(bytes.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length, 2, 'Expected a two-page PDF');
} finally {
  await browser.close();
}
