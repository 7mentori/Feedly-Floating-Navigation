const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const f = require("../settings.js");
const manifest = require("../manifest.json");

test("legacy keys, local position and optional sync", async () => {
  const position = {left: 21, top: 55};
  const local = {previousKey: "A", readKey: "9", nextKey: "b", position};
  global.chrome = { storage: {
    local: {get: async () => local},
    sync: {get: async () => ({options: {keys: ["s"]}})}
  }};
  assert.deepEqual((await f.load()).options.keys, ["a","9","b"]);
  local.syncEnabled = true;
  const state = await f.load();
  assert.deepEqual(state.options.keys, ["s"]);
  assert.deepEqual(state.position, position);
});

test("validate backups, bound appearance and reject duplicate keys", () => {
  assert.ok(f.valid(f.defaults));
  for (const keys of [[], ["x","x"], ["?"], [..."1234567890"]]) {
    assert.ok(!f.valid({...f.defaults,keys}));
  }
  assert.equal(f.normalize({size:300}).size, 72);
  assert.equal(f.normalize({theme:"invalid"}).theme, "auto");
  assert.equal(f.keyCode("k"), "KeyK");
  assert.equal(f.keyCode("2"), "Digit2");
});

test("retain edge distance and vertical ratio across resize", () => {
  const pos = f.anchor(923, 200, 1000, 500, 50, 100, false);
  assert.deepEqual(f.coords(pos, 1500, 700, 50, 100), {left:1423,top:300});
  assert.equal(f.anchor(9,20,800,600,50,100,true).offset,12);
  assert.deepEqual(f.coords({left:900,top:-4}, 400,300,50,100), {left:346,top:4});
});

test("all locale strings, placeholders and extension assets", () => {
  const base = require("../_locales/en/messages.json");
  const keys = Object.keys(base).sort();
  const locales = fs.readdirSync("_locales");
  assert.equal(locales.length, 7);
  const html = fs.readFileSync("popup.html","utf8");
  const js = fs.readFileSync("popup.js","utf8");
  const required = [
    ...Array.from(html.matchAll(/data-(?:msg|label)="(\w+)"/g), m=>m[1]),
    ...Array.from(js.matchAll(/(?:msg|statusText)\("(\w+)"/g), m=>m[1]),
    ...Object.keys(f.actions).map(k=>"action_"+k),
    ...Object.keys(f.defaults).filter(k=>k!=="keys"), ...Object.values(f.choices).flat(),
    ...Array.from(JSON.stringify(manifest).matchAll(/__MSG_(\w+?)__/g), m=>m[1])
  ];
  for (const k of required) assert.ok(base[k], k);
  for (const locale of locales) {
    const path = require("node:path");
    const doc = locale === "en" ? "README.md" : "docs/README."+locale+".md";
    const links = [...fs.readFileSync(doc, "utf8").matchAll(/\]\((?!https:)([^)]+)\)/g)];
    assert.equal(links.length,7);
    for (const [,target] of links) assert.ok(fs.existsSync(path.resolve(path.dirname(doc),target)),target);
    const dict = require("../_locales/"+locale+"/messages.json");
    assert.deepEqual(Object.keys(dict).sort(),keys);
    for (const k of keys) {
      const {message} = dict[k];
      assert.ok(message.trim() && !message.includes("{0}"));
      assert.equal(message.includes("$1"), k.startsWith("action_") || k==="customKey");
    }
  }
  const scripts = manifest.content_scripts[0];
  for (const path of [...scripts.js,...scripts.css,manifest.action.default_popup,
    ...Object.values(manifest.icons || {})]) assert.ok(fs.existsSync(path),path);
});
