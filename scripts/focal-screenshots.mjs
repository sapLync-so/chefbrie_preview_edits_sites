import { chromium } from "playwright";
import path from "node:path";

const BASE = process.env.BASE_URL ?? "http://127.0.0.1:3456";
const OUT = process.env.OUT_DIR ?? "/opt/cursor/artifacts/focal-verify";

const viewports = [
  { name: "desktop-1440x900", width: 1440, height: 900 },
  { name: "tablet-1024x768", width: 1024, height: 768 },
  { name: "mobile-390x844", width: 390, height: 844 },
];

const browser = await chromium.launch();

for (const vp of viewports) {
  const page = await browser.newPage();
  await page.setViewportSize({ width: vp.width, height: vp.height });

  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(OUT, `home-hero-${vp.name}.png`) });

  await page.goto(`${BASE}/#gallery`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  const mainGalleryImg = page
    .locator("#gallery .relative.aspect-\\[4\\/3\\] img, #gallery .relative.md\\:aspect-\\[16\\/10\\] img")
    .first();
  await mainGalleryImg.screenshot({ path: path.join(OUT, `home-gallery-slide1-${vp.name}.png`) });

  await page.goto(`${BASE}/services/supper-club`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(OUT, `supper-club-hero-${vp.name}.png`) });

  const carousel = page.getByRole("region", { name: "Supper club experience photos" });
  await carousel.hover();
  await carousel
    .getByRole("button", {
      name: "Go to slide 6: Shared table atmosphere at a curated supper club evening",
    })
    .click();
  await page.getByText("06 / 07").waitFor();
  await page.waitForTimeout(1500);
  await carousel.locator(".absolute.inset-0.z-10 img").screenshot({
    path: path.join(OUT, `supper-club-carousel-4453-${vp.name}.png`),
  });

  await page.close();
}

await browser.close();
console.log(`Saved screenshots to ${OUT}`);