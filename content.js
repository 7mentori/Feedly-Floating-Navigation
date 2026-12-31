(() => {
  if (window.__feedlyFloatingNavigationLoaded) return;
  window.__feedlyFloatingNavigationLoaded = true;
  const root = document.createElement("div");
  root.id = "ffn-root";
  root.hidden = true;
  document.documentElement.append(root);
  let options = FFN.defaults;
  let position, drag, frame, idleTimer, revision = 0;
  let suppressedPointer = null;

  function fireShortcut(key) {
    const focused = document.activeElement;
    if (focused?.matches("input, textarea, select, [role=textbox]") || focused?.isContentEditable) return;
    const target = focused || document.body;
    for (const type of ["keydown", "keyup"]) {
      target.dispatchEvent(new KeyboardEvent(type, {
        key, code: FFN.keyCode(key), bubbles: true, cancelable: true, composed: true
      }));
    }
  }

  function wake() {
    clearTimeout(idleTimer);
    root.classList.remove("idle");
    if (options.fade) idleTimer = setTimeout(() => root.classList.add("idle"), 3000);
  }

  function move(pos, rect = root.getBoundingClientRect()) {
    const { left, top } = FFN.coords(pos, innerWidth, innerHeight, rect.width, rect.height);
    root.style.left = left + "px";
    root.style.top = top + "px";
  }

  function layout() {
    cancelAnimationFrame(frame);
    drag = null;
    root.classList.remove("moving");
    root.hidden = !options.enabled || (options.readerOnly && !/^\/i(?:\/|$)/.test(location.pathname));
    if (!root.hidden) move(position);
  }

  async function reload() {
    const id = ++revision;
    try {
      const state = await FFN.load();
      if (revision !== id) return;
      options = state.options;
      position = state.position;
      FFN.render(root, options);
      layout();
      wake();
    } catch (error) {
      console.warn("Feedly Floating Navigation", error);
    }
  }

  root.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    suppressedPointer = null;
    wake();
    if (options.locked) return;
    const target = e.target.closest("button") || root;
    target.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, rect: root.getBoundingClientRect() };
  });

  root.addEventListener("pointermove", e => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.next && Math.hypot(dx, dy) < 5) return;
    root.classList.add("moving");
    drag.next = { left: drag.rect.left + dx, top: drag.rect.top + dy };
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => move(drag.next, drag.rect));
  });

  root.addEventListener("pointerup", e => {
    if (!drag || drag.id !== e.pointerId) return;
    if (drag.next) {
      suppressedPointer = e.pointerId;
      const { width, height } = drag.rect;
      const { left, top } = FFN.coords(drag.next, innerWidth, innerHeight, width, height);
      position = FFN.anchor(left, top, innerWidth, innerHeight, width, height, options.snap);
      chrome.storage.local.set({ position }).catch(console.warn);
    }
    layout();
    wake();
  });

  for (const type of ["pointercancel", "lostpointercapture"]) {
    root.addEventListener(type, e => { if (drag?.id === e.pointerId) layout(); });
  }
  window.addEventListener("blur", () => { if (drag) layout(); });
  root.addEventListener("click", event => {
    event.stopPropagation();
    const button = event.target.closest("button");
    if (!button || (event.detail && suppressedPointer === event.pointerId)) return;
    wake();
    fireShortcut(button.dataset.key);
  });
  root.addEventListener("pointerenter", wake);
  root.addEventListener("pointerleave", wake);
  root.addEventListener("focusout", wake);
  window.addEventListener("resize", layout);
  window.addEventListener("popstate", layout);
  window.navigation?.addEventListener("currententrychange", layout);
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && Object.keys(changes).length === 1 && changes.position) {
      position = changes.position.newValue;
      if (!drag) move(position);
    } else if (area === "local" || area === "sync") reload();
  });
  reload();
})();
