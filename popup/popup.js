const textarea = document.getElementById("popup-note");
const clearBtn = document.getElementById("clear-note");
const toggleBtn = document.getElementById("toggle-widget");

const storageKey = "aetherialInkPopupNote";
const toggleMessageType = "AETHERIAL_INK_TOGGLE_WIDGET";

const restoreNote = async () => {
  try {
    const { [storageKey]: saved } = await chrome.storage.session.get(storageKey);
    if (saved) {
      textarea.value = saved;
    }
  } catch {
    // Session storage might not be available in older Chromium; ignore silently.
  }
};

const persistNote = async () => {
  try {
    if (!textarea.value.trim()) {
      await chrome.storage.session.remove(storageKey);
      return;
    }
    await chrome.storage.session.set({ [storageKey]: textarea.value });
  } catch {
    // Ignore persistence failures; notes remain ephemeral.
  }
};

textarea?.addEventListener("input", () => {
  persistNote();
});

clearBtn?.addEventListener("click", async () => {
  textarea.value = "";
  await persistNote();
});

const relayToggle = async () => {
  try {
    await chrome.runtime.sendMessage({ type: toggleMessageType });
  } catch {
    // Ignore errors; toggle is best-effort.
  }
};

toggleBtn?.addEventListener("click", () => {
  relayToggle();
});

restoreNote();

