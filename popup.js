const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

function updateStatus(enabled) {
  status.textContent = enabled ? "Wide mode ON" : "Wide mode OFF";
}

// Load current setting
browser.storage.local.get({ wideEnabled: true }).then(({ wideEnabled }) => {
  toggle.checked = wideEnabled;
  updateStatus(wideEnabled);
});

toggle.addEventListener("change", async () => {
  const enabled = toggle.checked;
  await browser.storage.local.set({ wideEnabled: enabled });
  updateStatus(enabled);

  // Send message to active Perplexity tab
  const tabs = await browser.tabs.query({ url: "*://www.perplexity.ai/*" });
  for (const tab of tabs) {
    browser.tabs.sendMessage(tab.id, { type: "SET_WIDE", enabled }).catch(() => {});
  }
});
