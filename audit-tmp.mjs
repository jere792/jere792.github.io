import { chromium } from 'playwright-core';

const BASE = 'http://localhost:4350';
const routes = ['/', '/about/', '/contact/', '/projects/', '/now/', '/projects/mkapu/', '/projects/solvegrades/', '/projects/guardaya/'];
const widths = [390, 768, 1024, 1440];

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });

for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  for (const lang of ['es', 'en']) {
    await context.addInitScript((l) => {
      try { localStorage.setItem('sg-lang', l); } catch {}
    }, lang);
    const page = await context.newPage();
    for (const route of routes) {
      await page.goto(BASE + route, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      const res = await page.evaluate(() => {
        const docW = document.documentElement.clientWidth;
        const scrollW = document.documentElement.scrollWidth;
        const offenders = [];
        document.querySelectorAll('*').forEach((el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          if (s.position === 'fixed') return;
          if (r.width > docW + 2 || r.right > docW + 2) {
            offenders.push(`${el.tagName.toLowerCase()}.${(el.className || '').toString().split(' ')[0]} w=${Math.round(r.width)} right=${Math.round(r.right)}`);
          }
        });
        return { docW, scrollW, offenders: offenders.slice(0, 6) };
      });
      if (res.scrollW > res.docW + 1) {
        console.log(`OVERFLOW [${width}px][${lang}] ${route} scroll=${res.scrollW} doc=${res.docW}`);
        res.offenders.forEach((o) => console.log('   ', o));
      }
    }
    await page.close();
  }
  await context.close();
}
await browser.close();
console.log('audit done');
