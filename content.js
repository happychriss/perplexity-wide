"use strict";

function applyWideMode(enabled) {
  document.body.setAttribute("data-perplexity-wide", enabled ? "true" : "false");
  if (enabled) patchLayout();
}

// CSS can't walk the DOM to find a grid parent, so collapse it imperatively.
// Runs on every mutation because Perplexity rebuilds the DOM on SPA navigation.
function patchLayout() {
  document.querySelectorAll('[class*="threadContentWidth"]').forEach(el => {
    const parent = el.parentElement;
    if (!parent) return;
    const style = window.getComputedStyle(parent);
    if (style.display === "grid" && style.gridTemplateColumns.split(" ").length > 1) {
      parent.style.setProperty("grid-template-columns", "1fr", "important");
      Array.from(parent.children).forEach((child, i) => {
        if (i > 0) child.style.setProperty("display", "none", "important");
      });
    }
  });
}

const observer = new MutationObserver(() => {
  if (document.body.getAttribute("data-perplexity-wide") === "true") patchLayout();
});

browser.storage.local.get({ wideEnabled: true }).then(({ wideEnabled }) => {
  applyWideMode(wideEnabled);
  observer.observe(document.body, { childList: true, subtree: true });
});

browser.runtime.onMessage.addListener((msg) => {
  if (msg.type !== "SET_WIDE") return;
  applyWideMode(msg.enabled);
  if (!msg.enabled) {
    document.querySelectorAll('[class*="threadContentWidth"]').forEach(el => {
      const parent = el.parentElement;
      if (!parent) return;
      parent.style.removeProperty("grid-template-columns");
      Array.from(parent.children).forEach(child => child.style.removeProperty("display"));
    });
  }
});
