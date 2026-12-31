// Optional integration test. Requires Playwright, Chrome and no Feedly account.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({channel:"chrome", headless:true});
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 600 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", route => {
      const file = new URL(route.request().url()).pathname.slice(1);
      if (["popup.html","popup.css","popup.js","content.js","content.css","settings.js"].includes(file))
        return route.fulfill({path:file});
      return route.fulfill({contentType:"text/html",body:'<!doctype html><input id="search">'});
    });
    await page.addInitScript(dicts => {
      const locale = location.search.slice(1) || "en";
      const dict = dicts[locale];
      const values = {};
      const listeners = [];
      const storage = {
        async get() { return structuredClone(values); },
        async set(patch) {
          Object.assign(values,structuredClone(patch));
          const changes = Object.fromEntries(Object.keys(patch).map(k=>[k,{newValue:values[k]}]));
          listeners.forEach(fn=>fn(changes,"local"));
        },
        async remove(key) { await storage.set({[key]:undefined}); }
      };
      Object.assign(window.chrome, {
        storage: {local:storage, onChanged:{addListener: fn=>listeners.push(fn)}},
        i18n: {getUILanguage:()=>locale.replace("_","-"),
          getMessage:(k,v)=>dict[k].message.replace("$1",v)}
      });
    }, Object.fromEntries(fs.readdirSync("_locales").map(l=>[l,require("../_locales/"+l+"/messages.json")])));
    page.setDefaultTimeout(3500);
    for (const locale of fs.readdirSync("_locales")) {
      await page.goto("https://local.test/popup.html?"+locale);
      if (process.env.FFN_SCREENSHOTS) {
        await page.waitForSelector(".item");
        await page.locator("body").screenshot({path:"docs/"+locale+".png"});
      }
      await page.click("#add");
      assert.equal(await page.locator(".item").count(),4);
      await page.selectOption("#mode","reading");
      assert.equal(await page.evaluate(async ()=>(await chrome.storage.local.get()).options.keys.join("")),"kmj");
      await page.click('[data-page="style"]');
      await page.selectOption("#direction","row");
      await page.click('[data-page="preferences"]');
      await page.click("#fade");
      await page.click("#resetPosition");
      assert.ok(await page.evaluate(()=>document.body.scrollWidth<=390), locale);
      console.log("Popup OK",locale);
    }
    await page.setViewportSize({width:1000,height:700});
    await page.goto("https://local.test/i/test");
    await page.addStyleTag({path:"content.css"});
    for (const path of ["settings.js","content.js"]) await page.addScriptTag({path});
    await page.evaluate(()=>{
      window.sent=[];
      document.addEventListener("keydown",e=>sent.push(e.code));
    });
    const top = page.locator("#ffn-root button").first();
    await top.click();
    const rect = await top.boundingBox();
    await page.mouse.move(rect.x+20,rect.y+20);
    await page.mouse.down();
    await page.mouse.move(200,200,{steps:6});
    await page.mouse.up();
    assert.ok((await top.boundingBox()).x<220);
    await top.click();
    assert.deepEqual(await page.evaluate(()=>sent),["KeyK","KeyK"]);
    await page.evaluate(()=>chrome.storage.local.set({options:{keys:["2"],locked:true}}));
    await page.locator('[data-key="2"]').click();
    assert.deepEqual(await page.evaluate(()=>sent),["KeyK","KeyK","Digit2"]);
    await page.evaluate(()=>chrome.storage.local.set({options:{enabled:false}}));
    await page.waitForSelector("#ffn-root",{state:"hidden"});
    assert.deepEqual(errors,[]);
    console.log("Toolbar OK");
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
