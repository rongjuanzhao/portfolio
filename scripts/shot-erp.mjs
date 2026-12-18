import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const OUT = "/tmp/erp-shots";
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });

async function shoot(url, width, height, path) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  // scroll through to trigger lazy images
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(1200);
  await page.screenshot({ path, fullPage: true });
  await page.close();
}

await shoot("http://localhost:5173/work/erp", 1440, 900, `${OUT}/erp-full.png`);
await shoot("http://localhost:5173/work/erp", 390, 844, `${OUT}/erp-mobile.png`);
await browser.close();
console.log("DONE");
