// Load the packaged extension in a fresh Chromium profile with a local Feedly fixture.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
(async () => {
  const dir = path.resolve(process.argv[2] || ".");
  const ctx = await chromium.launchPersistentContext("", {
    channel: "chromium", headless: true,
    args: ["--disable-gpu", "--disable-extensions-except="+dir, "--load-extension="+dir]
  });
  try {
    const page = await ctx.newPage();
    page.setDefaultTimeout(60000);
    await page.goto("chrome://extensions/");
    const id = await page.locator("extensions-item").first().getAttribute("id");
    console.log("Loaded extension", id);
    const ui = await ctx.newPage();
    await ui.goto("chrome-extension://"+id+"/popup.html");
    ui.setDefaultTimeout(60000);
    ui.on("pageerror", err => console.error(err.message));
    await ui.waitForSelector(".item");
    console.log("Popup loaded");
    await page.route("**/*", route => route.fulfill({contentType:"text/html",
      body:'<!doctype html><body><h1>Fixture</h1><script>window.keys=[];document.addEventListener("keydown",e=>keys.push(e.code))</script></body>'}));
    await page.goto("https://feedly.com/i/test");
    const buttons = page.locator("#ffn-root button");
    await buttons.first().waitFor();
    console.log("Content script loaded");
    assert.equal(await buttons.count(),3);
    const title = await buttons.first().getAttribute("title");
    assert.ok(title.includes("K") && !title.includes("$1"), title);
    await ui.selectOption("#mode","reading");
    await page.locator('[data-key="j"]').evaluate(button => button.click());
    assert.deepEqual(await page.evaluate(()=>keys), ["KeyJ"]);
    await ui.evaluate(() => {
      document.querySelector('[data-page="preferences"]').click();
      document.getElementById("sync").click();
    });
    console.log("Testing Chrome sync storage");
    await ui.waitForFunction(async () => (await chrome.storage.local.get("syncEnabled")).syncEnabled);
    assert.deepEqual(await ui.evaluate(async () => (await chrome.storage.sync.get("options")).options.keys), ["k","m","j"]);
    await ui.evaluate(() => document.getElementById("sync").click());
    await ui.waitForFunction(async () => !(await chrome.storage.local.get("syncEnabled")).syncEnabled);
    await ui.evaluate(() => document.getElementById("readerOnly").click());
    await ui.waitForFunction(async () => (await chrome.storage.local.get("options")).options.readerOnly);
    await page.evaluate(()=>history.pushState({}, "", "/about"));
    await buttons.first().waitFor({state:"hidden"});
    console.log("MV3 load, localized label, live settings, storage and route filter OK", title);
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  } finally { await ctx.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
