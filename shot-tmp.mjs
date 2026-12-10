import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4350';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1800);
await page.locator('[data-lang-btn="en"]').click();
await page.waitForTimeout(500);

await page.goto(`${BASE}/projects/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1600);
console.log('projects title:', await page.locator('.page-title').innerText());
console.log('filter all:', await page.locator('.filter-btn').first().innerText());
console.log('first desc:', (await page.locator('.tile-desc').first().innerText()).slice(0, 40));
console.log('first type:', await page.locator('.tile-type').first().innerText());
await page.screenshot({ path: `${process.env.TEMP}/shots/lang-projects-en.png` });

await page.goto(`${BASE}/projects/mkapu/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1600);
console.log('detail desc EN:', (await page.locator('.pd-desc').innerText()).slice(0, 50));
console.log('gallery label:', await page.locator('.pd-section-title').innerText());
console.log('date:', await page.locator('.pd-meta-item').last().innerText());
await page.screenshot({ path: `${process.env.TEMP}/shots/lang-detail-en.png` });

await page.goto(`${BASE}/now/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1600);
console.log('now subtitle:', await page.locator('.page-subtitle').innerText());
console.log('focus label:', (await page.locator('.label-comment').allInnerTexts()).join(' | '));
await page.screenshot({ path: `${process.env.TEMP}/shots/lang-now-en.png` });

await page.locator('[data-lang-btn="es"]').click();
await page.waitForTimeout(500);
console.log('now ES:', await page.locator('.page-subtitle').innerText());

await browser.close();
