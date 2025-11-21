const TOGGLE_MESSAGE = "AETHERIAL_INK_TOGGLE_WIDGET";

const sendToggleToActiveTab = async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) {
      return;
    }
    await chrome.tabs.sendMessage(tab.id, { type: TOGGLE_MESSAGE });
  } catch {
    // Content script may not be injected on restricted pages; ignore.
  }
};

chrome.commands.onCommand.addListener(async (command) => {
  if (command === "toggle-notes-widget") {
    await sendToggleToActiveTab();
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === TOGGLE_MESSAGE) {
    sendToggleToActiveTab();
    sendResponse({ ok: true });
    return true;
  }
  return undefined;
});

