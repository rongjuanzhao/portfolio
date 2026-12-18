import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = "/tmp/about-shots";
mkdirSync(OUT, { recursive: true });

const targets = [
  { name: "orig", url: "https://karolina.kita.company/about" },
  { name: "local", url: "http://localhost:5173/about" },
];

const browser = await chromium.launch({ channel: "chrome" });
for (const t of targets) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    try {
      localStorage.setItem("kb-theme", "light");
    } catch {}
  });
  await page.goto(t.url, { waitUntil: "networkidle", timeout: 45000 });
  // 关掉原站 cookie 弹窗
  try {
    await page.getByRole("button", { name: /no, thanks/i }).click({ timeout: 3000 });
  } catch {}
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${t.name}.png`, fullPage: true });
  const metrics = await page.evaluate(() => {
    const pick = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top + window.scrollY), h: Math.round(r.height) };
    };
    const cardInfo = (sel) =>
      [...document.querySelectorAll(sel)].map((li) => {
        const r = li.getBoundingClientRect();
        return Math.round(r.height);
      });
    return {
      pageH: document.documentElement.scrollHeight,
      h1: pick("h1"),
      h1Font: getComputedStyle(document.querySelector("h1")).fontSize,
      philosophy: pick("#philosophy"),
      philList: pick("#philosophy ul"),
      philCards: cardInfo("#philosophy ul > li"),
      career: pick("#career"),
      careerCards: cardInfo("#career ol article"),
      faq: pick("#faq"),
      portrait: pick('img[alt="Karolina Kita"]'),
      htmlClass: document.documentElement.className,
    };
  });
  console.log(t.name, JSON.stringify(metrics));
  await page.close();
}
await browser.close();
console.log("DONE");
