(() => {
  const WIDGET_ID = "aetherial-ink-widget";
  const NOTE_KEY = "aetherialInkNote";
  const POSITION_KEY = "aetherialInkWidgetPosition";
  const TOGGLE_MESSAGE = "AETHERIAL_INK_TOGGLE_WIDGET";

  const ensureWidget = () => {
    const existing = document.getElementById(WIDGET_ID);
    if (existing) {
      return existing;
    }

    injectStyles();
    const widget = document.createElement("section");
    widget.id = WIDGET_ID;
    widget.setAttribute("aria-label", "Aetherial Ink quick notes widget");
    widget.dataset.hidden = "false";

    const handle = document.createElement("header");
    handle.className = "widget-handle";
    handle.setAttribute("aria-label", "Drag to move Aetherial Ink widget");
    handle.textContent = "Aetherial Ink";

    const textarea = document.createElement("textarea");
    textarea.placeholder = "Ephemeral note...";
    textarea.setAttribute("aria-label", "Ephemeral notes textarea");
    textarea.spellcheck = false;

    widget.appendChild(handle);
    widget.appendChild(textarea);
    document.body.appendChild(widget);
    return widget;
  };

  const getTextarea = () => {
    const widget = ensureWidget();
    return widget?.querySelector("textarea") || null;
  };

  const injectStyles = () => {
    if (document.getElementById(`${WIDGET_ID}-style`)) {
      return;
    }

    const linkEl = document.createElement("link");
    linkEl.id = `${WIDGET_ID}-style`;
    linkEl.rel = "stylesheet";
    linkEl.href = chrome.runtime.getURL("styles/contentWidget.css");
    document.head.appendChild(linkEl);
  };

  const toggleWidgetVisibility = () => {
    const widget = ensureWidget();
    if (!widget) {
      return;
    }
    const isHidden = widget.dataset.hidden === "true";
    widget.dataset.hidden = (!isHidden).toString();
    widget.style.display = isHidden ? "flex" : "none";
  };

  const saveEphemeralNote = async (value) => {
    try {
      if (!value.trim()) {
        await chrome.storage.sync.remove(NOTE_KEY);
        return;
      }
      await chrome.storage.sync.set({ [NOTE_KEY]: value });
    } catch {
      // Ignore sync errors; widget is still usable.
    }
  };

  const hydrateNote = async () => {
    const textarea = getTextarea();
    if (!textarea) {
      return;
    }
    try {
      const { [NOTE_KEY]: saved } = await chrome.storage.sync.get(NOTE_KEY);
      if (typeof saved === "string") {
        textarea.value = saved;
      }
    } catch {
      // Ignore hydrate errors.
    }
  };

  const bindTextarea = () => {
    const textarea = getTextarea();
    if (!textarea || textarea.dataset.aetherialInkBound === "true") {
      return;
    }
    textarea.dataset.aetherialInkBound = "true";
    textarea.addEventListener("input", () => {
      saveEphemeralNote(textarea.value);
    });
  };

  const clampPosition = (pos, widget) => {
    const padding = 12;
    const maxTop = Math.max(padding, window.innerHeight - widget.offsetHeight - padding);
    const maxLeft = Math.max(padding, window.innerWidth - widget.offsetWidth - padding);
    return {
      top: Math.min(Math.max(padding, pos.top), maxTop),
      left: Math.min(Math.max(padding, pos.left), maxLeft)
    };
  };

  const saveWidgetPosition = async (position) => {
    try {
      await chrome.storage.sync.set({ [POSITION_KEY]: position });
    } catch {
      // Ignore sync errors.
    }
  };

  const hydratePosition = async () => {
    const widget = ensureWidget();
    if (!widget) {
      return;
    }
    try {
      const { [POSITION_KEY]: saved } = await chrome.storage.sync.get(POSITION_KEY);
      if (saved && typeof saved.top === "number" && typeof saved.left === "number") {
        widget.style.top = `${saved.top}px`;
        widget.style.left = `${saved.left}px`;
        widget.style.bottom = "auto";
        widget.style.right = "auto";
      }
    } catch {
      // Ignore hydrate errors.
    }
  };

  const bindDrag = () => {
    const widget = ensureWidget();
    const handle = widget?.querySelector(".widget-handle");
    if (!widget || !handle || handle.dataset.aetherialInkDragBound === "true") {
      return;
    }

    handle.dataset.aetherialInkDragBound = "true";
    let pointerId = null;
    let startPointer = { x: 0, y: 0 };
    let startRect = { top: 0, left: 0 };
    let currentPosition = { top: 0, left: 0 };

    const updatePosition = (clientX, clientY) => {
      const deltaX = clientX - startPointer.x;
      const deltaY = clientY - startPointer.y;
      const next = {
        top: startRect.top + deltaY,
        left: startRect.left + deltaX
      };
      const clamped = clampPosition(next, widget);
      currentPosition = clamped;
      widget.style.top = `${clamped.top}px`;
      widget.style.left = `${clamped.left}px`;
      widget.style.bottom = "auto";
      widget.style.right = "auto";
    };

    const stopDrag = async (event) => {
      if (pointerId === null || event.pointerId !== pointerId) {
        return;
      }
      handle.releasePointerCapture(pointerId);
      pointerId = null;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
      await saveWidgetPosition(currentPosition);
    };

    const onPointerMove = (event) => {
      if (pointerId === null || event.pointerId !== pointerId) {
        return;
      }
      event.preventDefault();
      updatePosition(event.clientX, event.clientY);
    };

    handle.addEventListener("pointerdown", (event) => {
      if (pointerId !== null || event.button !== 0) {
        return;
      }
      pointerId = event.pointerId;
      startPointer = { x: event.clientX, y: event.clientY };
      const rect = widget.getBoundingClientRect();
      startRect = { top: rect.top, left: rect.left };
      currentPosition = { top: rect.top, left: rect.left };
      handle.setPointerCapture(pointerId);
      event.preventDefault();
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", stopDrag);
      window.addEventListener("pointercancel", stopDrag);
    });
  };

  const initialize = () => {
    ensureWidget();
    bindTextarea();
    bindDrag();
    hydrateNote();
    hydratePosition();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }

  chrome.runtime?.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === TOGGLE_MESSAGE) {
      toggleWidgetVisibility();
      sendResponse({ ok: true });
    }
  });
})();

