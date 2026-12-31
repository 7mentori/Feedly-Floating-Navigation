// Optional integration test. Requires Playwright, Chrome and no Feedly account.
const { chromium } = require("playwright");
const fs = require("node:fs");
const assert = require("node:assert/strict");

const hints = {
  en: "Drag any button to move the toolbar.",
  zh_TW: "拖曳任一按鈕，即可移動整組工具列。",
  zh_CN: "拖动任一按钮即可移动整个工具栏。",
  ja: "どのボタンをドラッグしてもツールバー全体が移動します。",
  ko: "아무 버튼이나 끌어 도구 모음 전체를 이동하세요.",
  fr: "Faites glisser un bouton pour déplacer la barre.",
  es: "Arrastra cualquier botón para mover la barra.",
};

async function captureToolbar(page, locale) {
  await page.setViewportSize({width:760,height:310});
  await page.goto("https://local.test/i/demo?"+locale);
  await page.setContent(`<!doctype html><style>
    body { box-sizing:border-box; min-height:100vh; margin:0; padding:22px 34px; color:#153931; font:16px system-ui;
      background:linear-gradient(112deg,#f1faf6,#bcdfd0); }
    header { display:flex; align-items:center; gap:12px; height:30px; font-weight:700; font-size:21px; }
    small { font-size:12px; color:#106547; letter-spacing:2px; }
    main { margin-top:22px; width:620px; }
    article { height:54px; display:flex; align-items:center; gap:16px; font-weight:600; }
    article + article { box-shadow:inset 0 1px #18634826; }
    article::after { content:""; height:1px; flex:1; border-top:1px dashed #568f7a; }
    kbd { padding:5px 10px; border-radius:7px; background:#086847; color:white; font:bold 16px monospace; }
    footer { margin-top:17px; color:#365f54; }
  </style><header><small>DEMO</small><span></span></header><main></main><footer></footer>`);
  await page.addStyleTag({path:"content.css"});
  for (const path of ["settings.js","content.js"]) await page.addScriptTag({path});
  await page.waitForSelector("#ffn-root button");
  await page.evaluate(hint => {
    document.querySelector("header span").textContent = chrome.i18n.getMessage("extensionName");
    document.querySelector("footer").textContent = hint;
    for (const button of document.querySelectorAll("#ffn-root button")) {
      const row = document.createElement("article");
      const key = document.createElement("kbd");
      key.textContent = button.dataset.key.toUpperCase();
      row.append(key,button.title.replace(/\s*[(（][A-Z][)）]$/, ""));
      document.querySelector("main").append(row);
    }
  }, hints[locale]);
  await page.screenshot({path:"docs/toolbar-"+locale+".png"});
}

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
      if (process.env.FFN_SCREENSHOTS || process.env.FFN_TOOLBAR) {
        await captureToolbar(page,locale);
        await page.setViewportSize({width:390,height:600});
      }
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
