// Show a single note. Keep it on screen even at narrow widths and high zoom.
(() => {
  let current, timer, pinned;
  function close() {
    clearTimeout(timer);
    if (!current) return;
    current.button.setAttribute("aria-expanded", "false");
    current.note.hidden = true;
    current = pinned = null;
  }

  function position() {
    if (!current) return;
    const {button, note} = current;
    const rect = button.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) return close();
    const x = rect.left + rect.width / 2 - note.offsetWidth / 2;
    const y = rect.bottom + note.offsetHeight + 8 > innerHeight
      ? rect.top - note.offsetHeight - 6 : rect.bottom + 6;
    note.style.left = Math.max(12, Math.min(x, document.documentElement.clientWidth - note.offsetWidth - 12)) + "px";
    note.style.top = Math.max(8, y) + "px";
  }

  document.querySelectorAll(".detail").forEach(root => {
    const button = root.querySelector("button");
    const note = root.querySelector(".note");
    function show() {
      clearTimeout(timer);
      if (current?.button === button) return;
      close();
      current = {button, note};
      note.hidden = false;
      button.setAttribute("aria-expanded", "true");
      position();
    }
    root.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") show();
    });
    root.addEventListener("pointerleave", () => {
      if (!pinned && current?.button === button && document.activeElement !== button)
        timer = setTimeout(close, 200);
    });
    button.addEventListener("focus", show);
    button.addEventListener("blur", () => { if (current?.button === button) close(); });
    button.addEventListener("click", () => {
      if (pinned === button) return close();
      show();
      pinned = button;
    });
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  document.addEventListener("pointerdown", e => { if (!e.target.closest(".detail")) close(); });
  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, {passive: true});
})();
