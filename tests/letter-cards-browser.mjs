import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { loadChromium } from "./playwright-runtime.mjs";

const base = process.env.HANZI_BASE_URL || "http://127.0.0.1:5177/";
const browser = await (await loadChromium()).launch({ headless: true,
  executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
mkdirSync("tmp", { recursive: true });

try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 844 }, hasTouch: width === 390 });
    await context.route("**/api/controller-mouse", route => route.fulfill({ json: { supported: false, mode: "web" } }));
    await context.addInitScript(() => {
      window.__pad = { index: 0, id: "Letter cards controller fixture", connected: true, mapping: "standard",
        axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ pressed: false, value: 0 })) };
      Object.defineProperty(navigator, "getGamepads", { value: () => [window.__pad] });
    });
    const page = await context.newPage(), errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => { if (response.status() >= 400) errors.push(response.url()); });
    await page.goto(base + "games.html");
    await page.evaluate(() => localStorage.setItem("mario-alphabet-v1", "legacy-save-fixture"));
    await page.bringToFront();
    const tab = page.locator('nav a[href="./letter-cards.html"]');
    if (width === 390) await tab.tap();
    else await tab.press("Enter");
    const content = page.frameLocator("#study-module-frame");
    const upper = content.locator("#upperLetter");
    const lower = content.locator("#lowerLetter");
    const previous = content.locator("#previousLetter"), next = content.locator("#nextLetter");
    await upper.waitFor();
    await page.waitForFunction(() => !window.STUDY_FULLSCREEN_SHELL.isNavigating());
    assert.equal(await upper.textContent(), "A");
    await page.screenshot({ path: `tmp/letter-cards-${width}.png` });

    const colors = new Set();
    for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
      assert.equal(await upper.textContent(), letter);
      assert.equal(await lower.textContent(), letter.toLowerCase());
      const colorsAndGeometry = await content.locator("#letterPair").evaluate(pair => {
        const colors = [...pair.children].map(node => getComputedStyle(node).color);
        const bounds = [...pair.children].map(node => node.getBoundingClientRect());
        return {
          colors, size: parseFloat(getComputedStyle(pair).fontSize),
          fits: bounds.every(rect => rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight),
          noScroll: document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight,
        };
      });
      assert.equal(colorsAndGeometry.colors[0], colorsAndGeometry.colors[1], letter);
      assert.ok(colorsAndGeometry.fits && colorsAndGeometry.noScroll, letter);
      assert.ok(colorsAndGeometry.size > (width === 390 ? 125 : 350), letter);
      colors.add(colorsAndGeometry.colors[0]);
      if (letter === "W") await page.screenshot({ path: `tmp/letter-cards-wide-${width}.png` });
      if (width === 390) await next.tap();
      else await next.click();
    }
    assert.equal(colors.size, 26);
    assert.equal(await upper.textContent(), "A");
    await previous.press("ArrowLeft");
    assert.equal(await upper.textContent(), "Z");
    await previous.press("ArrowRight");
    assert.equal(await upper.textContent(), "A");

    const gamepad = (axes, pressed = []) => page.evaluate(async ({ axes, pressed }) => {
      window.__pad.axes = axes;
      window.__pad.buttons = window.__pad.buttons.map((_, index) => ({
        pressed: pressed.includes(index), value: Number(pressed.includes(index)),
      }));
      // Drive the normal shared polling loop for several consecutive frames.
      for (let frames = 0; frames < 5; frames++) await new Promise(requestAnimationFrame);
    }, { axes, pressed });
    const center = [0, 0, 0, 0];
    await gamepad(center);
    await gamepad([.32, 0, 0, 0]);
    assert.equal(await upper.textContent(), "A", "stick jitter stays in place");
    await gamepad([1, 0, 0, 0]);
    await gamepad([1, 0, 0, 0], [15]);
    assert.equal(await upper.textContent(), "B", "held stick and matching D-pad turn only once");
    await gamepad(center);
    await gamepad([0, 0, 1, 0]);
    assert.equal(await upper.textContent(), "C", "right stick also turns");
    await gamepad(center);
    await gamepad(center, [14]);
    assert.equal(await upper.textContent(), "B", "D-pad left turns");
    await gamepad(center);
    await gamepad(center, [15]);
    assert.equal(await upper.textContent(), "C", "D-pad right turns");
    await gamepad(center);
    await gamepad(center, [7]);
    await page.waitForFunction(() => window.STUDY_FULLSCREEN_SHELL.isFullscreen());
    await gamepad(center);
    await gamepad(center, [14]);
    assert.equal(await upper.textContent(), "B", "D-pad works in fullscreen");
    await gamepad(center);
    await gamepad(center, [5]);
    await page.waitForURL(url => url.pathname.endsWith("/index.html"));
    await content.locator('nav a[href="./letter-cards.html"]').waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem("mario-alphabet-v1")), "legacy-save-fixture");
    assert.equal(await page.evaluate(() => window.STUDY_FULLSCREEN_SHELL.isFullscreen()), true);
    assert.deepEqual(errors, []);
    console.log(`PASS Microsoft Edge ${width}: 26 pairs/colors, layout, tap/click, keyboard, virtual controller, fullscreen and return`);
    await context.close();
  }
} finally { await browser.close(); }
