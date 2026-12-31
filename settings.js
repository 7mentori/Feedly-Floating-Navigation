const FFN = (() => {
  const actions = {
    k: "▲", j: "▼", p: "△", n: "▽", m: "M", s: "☆", v: "↗",
    x: "×", r: "↻", t: "T", o: "O"
  };
  const defaults = {
    keys: ["k", "m", "n"], enabled: true, locked: false, fade: false,
    snap: false, shadow: true, readerOnly: false, theme: "auto",
    direction: "column", shape: "circle", size: 44, gap: 10, opacity: 65, hover: 95
  };
  const limits = { size: [32, 72], gap: [0, 24], opacity: [10, 100], hover: [30, 100] };
  const choices = { theme: ["auto", "light", "dark"], direction: ["column", "row"],
    shape: ["circle", "square"] };

  function normalize(input) {
    const result = { ...defaults };
    for (const [field, fallback] of Object.entries(defaults)) {
      const value = input?.[field];
      if (typeof fallback === "boolean" && typeof value === "boolean") result[field] = value;
      if (choices[field]?.includes(value)) result[field] = value;
      if (limits[field] && Number.isInteger(value)) {
        const [min, max] = limits[field];
        result[field] = Math.max(min, Math.min(max, value));
      }
    }
    const keys = Array.isArray(input?.keys) ? input.keys.map(k => String(k).toLowerCase()) : [];
    if (keys.length && keys.length <= 9 && keys.every(k => /^[a-z0-9]$/.test(k))
        && new Set(keys).size === keys.length) result.keys = keys;
    return result;
  }

  function valid(input) {
    const cleaned = normalize(input);
    return Object.keys(defaults).every(k => JSON.stringify(cleaned[k]) === JSON.stringify(input?.[k]));
  }

  async function load() {
    const local = await chrome.storage.local.get([
      "options", "position", "syncEnabled", "previousKey", "readKey", "nextKey"
    ]);
    const legacy = { keys: [local.previousKey || "k", local.readKey || "m", local.nextKey || "n"] };
    const sync = local.syncEnabled === true;
    const remote = sync ? (await chrome.storage.sync.get("options")).options : null;
    return { options: normalize(remote ?? local.options ?? legacy), sync, position: local.position };
  }

  function keyCode(key) {
    return /^[0-9]$/.test(key) ? "Digit" + key : "Key" + key.toUpperCase();
  }

  function coords(pos, width, height, w, h) {
    const clamp = (n, max) => Math.min(Math.max(4, max), Math.max(4, n));
    const right = width - w;
    const bottom = height - h;
    const x = Number.isFinite(pos?.offset)
      ? (pos.side === "right" ? right - pos.offset : pos.offset)
      : Number.isFinite(pos?.left) ? pos.left : right - 22;
    const y = Number.isFinite(pos?.ratio) ? bottom * pos.ratio
      : Number.isFinite(pos?.top) ? pos.top : bottom / 2;
    return { left: clamp(x, right - 4), top: clamp(y, bottom - 4) };
  }

  function anchor(left, top, width, height, w, h, snap) {
    const right = width - w - left;
    const distance = Math.min(left, right);
    return { side: left <= right ? "left" : "right",
      offset: snap && distance < 48 ? 12 : distance, ratio: top / Math.max(1, height - h) };
  }

  const msg = (name, value) => chrome.i18n.getMessage(name, value) || name;
  function label(key) {
    return msg(actions[key] ? "action_" + key : "customKey", key.toUpperCase());
  }

  function render(root, options) {
    const o = options;
    root.dataset.theme = o.theme;
    root.dataset.locked = o.locked;
    root.style.flexDirection = o.direction;
    root.style.gap = o.gap + "px";
    root.style.setProperty("--size", o.size + "px");
    root.style.setProperty("--radius", o.shape === "circle" ? "50%" : "25%");
    root.style.setProperty("--opacity", o.opacity / 100);
    root.style.setProperty("--hover", o.hover / 100);
    root.style.setProperty("--shadow", o.shadow ? "0 2px 7px #0003" : "none");
    root.replaceChildren(...o.keys.map(key => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.key = key;
      button.textContent = actions[key] || key.toUpperCase();
      button.title = label(key);
      button.setAttribute("aria-label", button.title);
      return button;
    }));
  }
  return { actions, defaults, limits, choices, normalize, valid, load, keyCode, coords, anchor, msg, label, render };
})();
if (typeof module !== "undefined") module.exports = FFN;
