const $ = id => document.getElementById(id);
const { msg, actions, defaults, choices, limits } = FFN;
const modes = { original: "kmn", reading: "kmj", selection: "pmn" };
let options, sync;
let pending = Promise.resolve();

function statusText(name, error = false) {
  $("status").classList.toggle("error", error);
  $("status").textContent = msg(name);
}

function save() {
  const snapshot = structuredClone(options);
  const useSync = sync;
  statusText("saving");
  pending = pending.then(async () => {
    if (useSync) await chrome.storage.sync.set({ options: snapshot });
    await chrome.storage.local.set({ options: snapshot, syncEnabled: useSync });
    statusText("saved");
    return true;
  }).catch(() => {
    statusText("storageError", true);
    return false;
  });
  return pending;
}

function makeButton(text, title, run, disabled = false) {
  const b = document.createElement("button");
  b.textContent = text;
  b.title = msg(title);
  b.setAttribute("aria-label", b.title);
  b.disabled = disabled;
  b.onclick = run;
  return b;
}

function preview() {
  FFN.render($("ffn-root"), options);
}

function updateKeys(keys) {
  if (new Set(keys).size !== keys.length) {
    drawKeys();
    statusText("duplicate", true);
    return;
  }
  options.keys = keys;
  drawKeys();
  preview();
  save();
}

function moveKey(from, to) {
  const keys = [...options.keys];
  keys.splice(to, 0, ...keys.splice(from, 1));
  updateKeys(keys);
}

function drawKeys() {
  const keys = options.keys;
  $("mode").value = Object.keys(modes).find(mode => modes[mode] === keys.join("")) || "custom";
  $("list").replaceChildren();
  keys.forEach((key, index) => {
    const item = document.createElement("div");
    item.className = "item";
    const grip = document.createElement("span");
    grip.textContent = "⠿";
    grip.className = "grip";
    grip.draggable = true;
    grip.ondragstart = e => e.dataTransfer.setData("application/x-ffn", String(index));
    item.ondragover = e => e.preventDefault();
    item.ondrop = e => {
      e.preventDefault();
      const from = e.dataTransfer.getData("application/x-ffn");
      if (/^[0-8]$/.test(from) && Number(from) < keys.length) moveKey(Number(from), index);
    };
    const select = document.createElement("select");
    select.setAttribute("aria-label", msg("buttons") + " " + (index + 1));
    for (const k of Object.keys(actions)) select.add(new Option(FFN.label(k), k));
    select.add(new Option(msg("custom"), "custom"));
    const field = document.createElement("input");
    field.type = "text";
    field.maxLength = 1;
    field.value = key;
    field.setAttribute("aria-label", msg("customKey", key.toUpperCase()));
    field.onfocus = () => field.select();
    const replace = value => updateKeys(keys.map((k, i) => i === index ? value : k));
    select.value = actions[key] ? key : "custom";
    select.onchange = () => {
      if (select.value === "custom") field.focus();
      else replace(select.value);
    };
    field.oninput = () => {
      if (!field.value) return;
      if (/^[a-z0-9]$/i.test(field.value)) replace(field.value.toLowerCase());
      else { field.value = key; statusText("invalid", true); }
    };
    field.onblur = () => {
      field.value = key;
      select.value = actions[key] ? key : "custom";
    };
    item.append(grip, select, field,
      makeButton("↑", "up", () => moveKey(index, index - 1), index === 0),
      makeButton("↓", "down", () => moveKey(index, index + 1), index === keys.length - 1),
      makeButton("×", "remove", () => updateKeys(keys.filter(k => k !== key)), keys.length === 1));
    $("list").append(item);
  });
  $("add").disabled = keys.length >= 9;
}

function draw() {
  for (const [key, value] of Object.entries(options)) {
    if (key === "keys") continue;
    if (typeof value === "boolean") $(key).checked = value;
    else $(key).value = value;
    if (limits[key]) $(key + "Value").value = value + (["size", "gap"].includes(key) ? "px" : "%");
  }
  $("sync").checked = sync;
  drawKeys();
  preview();
}

function control(key, group, type) {
  const label = document.createElement("label");
  const title = document.createElement("span");
  title.textContent = msg(key);
  const input = document.createElement(type === "select" ? "select" : "input");
  input.id = key;
  if (type === "select") {
    for (const choice of choices[key]) input.add(new Option(msg(choice), choice));
  } else input.type = type;
  label.append(title, input);
  if (type === "range") {
    [input.min, input.max] = limits[key];
    const out = document.createElement("output");
    out.id = key + "Value";
    label.append(out);
    input.oninput = () => {
      options[key] = input.valueAsNumber;
      out.value = input.value + (["size", "gap"].includes(key) ? "px" : "%");
      preview();
    };
  }
  input.onchange = () => {
    options[key] = type === "checkbox" ? input.checked : type === "range" ? input.valueAsNumber : input.value;
    preview();
    save();
  };
  $(group).append(label);
}

async function init() {
  document.documentElement.lang = chrome.i18n.getUILanguage();
  document.title = msg("extensionName");
  for (const el of document.querySelectorAll("[data-msg]")) el.textContent = msg(el.dataset.msg);
  $("enabled").setAttribute("aria-label", msg("enabled"));
  for (const tab of document.querySelectorAll("nav button")) {
    tab.onclick = () => {
      for (const el of document.querySelectorAll("nav button")) el.setAttribute("aria-pressed", el === tab);
      for (const el of document.querySelectorAll("section")) el.hidden = el.id !== tab.dataset.page;
      document.querySelector("main").scrollTop = 0;
    };
  }
  for (const name of [...Object.keys(modes), "custom"]) $("mode").add(new Option(msg(name), name));
  $("mode").lastElementChild.disabled = true;
  for (const key of Object.keys(limits)) control(key, "ranges", "range");
  for (const key of Object.keys(choices)) control(key, "choices", "select");
  control("shadow", "appearanceFlags", "checkbox");
  for (const key of ["locked", "snap", "fade", "readerOnly"]) control(key, "flags", "checkbox");
  ({ options, sync } = await FFN.load());
  draw();
  $("enabled").onchange = () => { options.enabled = $("enabled").checked; save(); };
  $("mode").onchange = () => updateKeys([...modes[$("mode").value]]);
  $("resetKeys").onclick = () => updateKeys([...defaults.keys]);
  $("add").onclick = () => updateKeys([...options.keys,
    ["s", "v", "x", "r", "t", "o", "j", "p", "k", "m", "n"].find(k => !options.keys.includes(k))]);
  $("resetPosition").onclick = async () => {
    try { await chrome.storage.local.remove("position"); statusText("saved"); }
    catch { statusText("storageError", true); }
  };
  $("sync").onchange = async () => {
    const enable = $("sync").checked;
    $("sync").disabled = true;
    try {
      await pending;
      if (enable) {
        const remote = (await chrome.storage.sync.get("options")).options;
        if (remote) {
          if (!confirm(msg("useCloud"))) return;
          options = FFN.normalize(remote);
        }
      }
      sync = enable;
      if (!await save()) sync = !enable;
    } catch { statusText("storageError", true); }
    finally { draw(); $("sync").disabled = false; }
  };
  $("backup").onclick = () => {
    const link = document.createElement("a");
    link.href = "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(options, null, 2));
    link.download = "feedly-navigation.json";
    link.click();
  };
  $("restore").onclick = () => $("file").click();
  $("file").onchange = async () => {
    const file = $("file").files[0];
    if (!file) return;
    $("file").value = "";
    try {
      if (file.size > 16384) throw Error();
      const data = JSON.parse(await file.text());
      if (!FFN.valid(data)) throw Error();
      options = FFN.normalize(data);
      draw();
      save();
    } catch { statusText("invalid", true); }
  };
  $("reset").onclick = async () => {
    if (!confirm(msg("reset") + "?")) return;
    options = structuredClone(defaults);
    sync = false;
    draw();
    if (await save()) $("resetPosition").click();
  };
  document.body.inert = false;
}

document.body.inert = true;
init().catch(() => statusText("storageError", true));
