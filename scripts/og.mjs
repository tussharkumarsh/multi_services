// Draws the share pictures (public/og) and app icons from the running site.
// npm run build && npx next start -p 3100, then: node scripts/og.mjs   (needs Playwright; not a dependency)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url)("playwright");
const base = "http://localhost:3100";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
const css = `
  body { width: 1200px; height: 630px; overflow: hidden; }
  .card { position: relative; width: 1200px; height: 630px; padding: 56px 72px; background: linear-gradient(130deg, var(--tint), var(--bg) 75%); }
  .card .brand { font-size: 38px; } .card .brand svg { width: 48px; } .card .brand [lang] { font-size: 32px; }
  .card h1 { font-size: 84px; font-weight: 800; font-stretch: 112%; line-height: 1.05; letter-spacing: -.015em; margin-top: 56px; max-width: 640px; }
  .card .hi { font: 500 52px/1.4 var(--deva); } .card .what { font-size: 34px; line-height: 1.3; max-width: 560px; margin-top: 10px; }
  .card > .art { position: absolute; right: 60px; top: 150px; width: 460px; }
  .card .rail { position: absolute; inset: auto 0 0; height: 96px; margin: 0; fill: var(--art-c); }
  .card.home { background: linear-gradient(#a5dafb, #f0fafe 82%); } .card.home h1 { max-width: none; margin-top: 34px; }
  .card.home .scene { height: 345px; } .card.home .orb, .card.home .halo { translate: 235px 40px; } .card.home .cloud, .card.home .birds { display: none; } .card.home .rail { display: none; } .card.home .what { max-width: 900px; }`;
await page.goto(base);
const slugs = await page.$$eval("#services .tile", (all) => all.map((a) => a.getAttribute("href").slice(1)));
for (const slug of ["home", ...slugs]) {
  await page.goto(slug === "home" ? base : `${base}/${slug}`);
  await page.evaluate(() => document.fonts.ready);
  const what = slug === "home" ? "Train, mausam, mandi bhav, PIN code, EMI, photo aur PDF. Free, bina login." : (await page.locator(".banner p").innerText()).split(/[.:]/)[0];
  await page.evaluate(({ slug, what }) => {
    const pick = (q) => document.querySelector(q)?.cloneNode(true) ?? "";
    const card = document.createElement("div");
    card.className = `card ${slug === "home" ? "home" : [...document.querySelector(".banner").classList].find((c) => c.startsWith("tone-"))}`;
    const make = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text });
    const h1 = document.querySelector(".banner h1");
    if (slug === "home") card.append(pick(".scene"), pick(".brand"), make("h1", "", "Roz ke kaam, ek jagah"), make("p", "what", what));
    else card.append(pick(".brand"), make("h1", "", h1.firstChild.textContent.trim()), make("p", "hi", h1.querySelector("[lang]").textContent), make("p", "what", what), pick(".banner .art"), pick(".rail"));
    [...card.children].forEach((c) => c.matches("a, h1, p") && (c.style.position = "relative"));
    document.documentElement.dataset.sky = "day";
    document.body.replaceChildren(card);
  }, { slug, what });
  await page.addStyleTag({ content: css });
  await page.screenshot({ path: `public/og/${slug}.jpg`, type: "jpeg", quality: 82 });
}
// The home-screen icon gets a square ground, because phones round the corners themselves.
const icon = readFileSync("app/icon.svg", "utf8").replace(' rx="8"', "");
for (const [file, size] of [["app/apple-icon.png", 180], ["public/icon-192.png", 192], ["public/icon-512.png", 512]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0}svg{display:block;width:${size}px}</style>${icon}`);
  await page.screenshot({ path: file });
}
await browser.close();
