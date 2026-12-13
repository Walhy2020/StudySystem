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
    await page.clock.install();
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => { if (response.status() >= 400) errors.push(response.url()); });
    await page.goto(base + "games.html");
    await page.evaluate(() => localStorage.setItem("mario-alphabet-v1", "legacy-save-fixture"));
    await page.bringToFront();
    const tab = page.locator('nav a[href="./letter-cards.html"]');
    if (width === 390) await tab.tap();
    else await tab.press("Enter");
    const content = page.frameLocator("#study-module-frame");
    const pairs = content.locator(".letter-pair");
    const visibleLetters = () => pairs.evaluateAll(nodes => nodes.map(pair => pair.children[0].textContent).join(""));
    const slide = content.locator("#toggleSlide");
    const interval = content.locator("#slideSeconds");
    await pairs.first().waitFor();
    await page.waitForFunction(() => !window.STUDY_FULLSCREEN_SHELL.isNavigating());
    assert.equal(await visibleLetters(), "AB");
    assert.equal(await content.locator("main > *").count(), 2, "only the toolbar and letters");
    assert.equal(await slide.getAttribute("aria-pressed"), "false");
    assert.equal(await interval.inputValue(), "5");
    await page.screenshot({ path: `tmp/letter-cards-${width}.png` });

    const colors = new Set();
    for (const letters of "ABCDEFGHIJKLMNOPQRSTUVWXYZ".match(/../g)) {
      assert.equal(await visibleLetters(), letters);
      const cards = await pairs.evaluateAll(nodes => nodes.map(pair => {
        const glyphs = [...pair.children];
        return {
          text: glyphs.map(node => node.textContent).join(""),
          colors: glyphs.map(node => getComputedStyle(node).color),
          size: parseFloat(getComputedStyle(pair).fontSize),
          fits: glyphs.every(node => {
            const rect = node.getBoundingClientRect();
            return rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight;
          }),
          noScroll: document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight,
        };
      }));
      assert.equal(cards.length, 2);
      for (const [offset, card] of cards.entries()) {
        assert.equal(card.text, letters[offset] + letters[offset].toLowerCase());
        assert.equal(card.colors[0], card.colors[1], letters);
        assert.ok(card.fits && card.noScroll, letters);
        assert.ok(card.size > (width === 390 ? 125 : 250), letters);
        colors.add(card.colors[0]);
      }
      if (letters === "WX") await page.screenshot({ path: `tmp/letter-cards-wide-${width}.png` });
      await page.keyboard.press("ArrowRight");
    }
    assert.equal(colors.size, 26);
    assert.equal(await visibleLetters(), "AB");
    await page.keyboard.press("ArrowLeft");
    assert.equal(await visibleLetters(), "YZ");
    await page.keyboard.press("ArrowRight");
    assert.equal(await visibleLetters(), "AB");

    if (width === 390) await slide.tap();
    else await slide.click();
    assert.equal(await slide.getAttribute("aria-pressed"), "true");
    assert.equal(await slide.textContent(), "停止幻灯片");
    assert.equal(await visibleLetters(), "AB", "keeps the first pair of letters when enabled");
    await page.clock.fastForward(5000);
    assert.equal(await visibleLetters(), "CD", "slide mode advances after five seconds");
    await page.clock.fastForward(5000);
    assert.equal(await visibleLetters(), "EF", "slide mode continues at five-second intervals");
    await interval.fill("8");
    await interval.press("ArrowLeft");
    assert.equal(await visibleLetters(), "EF", "editing the interval does not turn the page");
    await interval.press("Tab");
    await page.clock.fastForward(6000);
    assert.equal(await visibleLetters(), "EF", "changing the interval replaces the old timer");
    await page.clock.fastForward(2000);
    assert.equal(await visibleLetters(), "GH", "slides advance at the new interval");
    await slide.click();
    assert.equal(await slide.getAttribute("aria-pressed"), "false");
    assert.equal(await slide.textContent(), "幻灯片模式");
    await interval.fill("0");
    await interval.press("Tab");
    assert.equal(await interval.inputValue(), "8", "invalid interval restores the previous preference");
    await page.clock.fastForward(8000);
    assert.equal(await visibleLetters(), "GH", "stopping prevents the next automatic turn");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");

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
    assert.equal(await visibleLetters(), "AB", "stick jitter stays in place");
    await gamepad([1, 0, 0, 0]);
    await gamepad([1, 0, 0, 0], [15]);
    assert.equal(await visibleLetters(), "CD", "held stick and matching D-pad turn only once");
    await gamepad(center);
    await gamepad([0, 0, 1, 0]);
    assert.equal(await visibleLetters(), "EF", "right stick also turns");
    await gamepad(center);
    await gamepad(center, [14]);
    assert.equal(await visibleLetters(), "CD", "D-pad left turns");
    await gamepad(center);
    await gamepad(center, [15]);
    assert.equal(await visibleLetters(), "EF", "D-pad right turns");
    await gamepad(center);
    await gamepad(center, [7]);
    await page.waitForFunction(() => window.STUDY_FULLSCREEN_SHELL.isFullscreen());
    await gamepad(center);
    await gamepad(center, [14]);
    assert.equal(await visibleLetters(), "CD", "D-pad works in fullscreen");
    await gamepad(center);
    await gamepad(center, [5]);
    await page.waitForURL(url => url.pathname.endsWith("/index.html"));
    await content.locator('nav a[href="./letter-cards.html"]').waitFor();
    assert.equal(await page.evaluate(() => localStorage.getItem("mario-alphabet-v1")), "legacy-save-fixture");
    assert.equal(await page.evaluate(() => window.STUDY_FULLSCREEN_SHELL.isFullscreen()), true);
    await page.goto(base + "letter-cards.html");
    await page.waitForFunction(() => document.getElementById("slideSeconds")?.value === "8");
    assert.equal(await page.locator("#toggleSlide").getAttribute("aria-pressed"), "false");
    assert.deepEqual(errors, []);
    console.log(`PASS Microsoft Edge ${width}: 26 pairs/colors, compact layout, slide mode, keyboard, virtual controller, fullscreen and return`);
    await context.close();
  }
} finally { await browser.close(); }
