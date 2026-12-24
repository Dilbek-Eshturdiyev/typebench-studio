import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';

const url = 'https://typebench-studio.netlify.app/';
const dir = 'docs/screenshots';
const views = [
  ['home', null],
  ['practice', '.nav-btn[data-view="practice"]'],
  ['leaderboard', '.nav-btn[data-view="leaderboard"]'],
  ['missions', '.nav-btn[data-view="missions"]'],
  ['fingers', '.nav-btn[data-view="fingers"]'],
  ['pricing', '.nav-btn[data-view="pricing"]'],
  ['settings', '.nav-btn[data-view="settings"]'],
  ['profile', '#sidebarUser']
];

await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
await page.waitForTimeout(4000);

for (const [name, selector] of views) {
  if (selector) {
    await page.click(selector);
    await page.waitForTimeout(900);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  const png = await page.screenshot();
  const out = `${dir}/${name}.webp`;
  await sharp(png).resize({ width: 900 }).webp({ quality: 72, effort: 6 }).toFile(out);
  const stat = await fs.stat(out);
  console.log(name, Math.round(stat.size / 1024) + ' KB');
}

await browser.close();
