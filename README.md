# Aetherial Ink

A minimalist Chrome extension that brings ephemeral note-taking to any webpage. Capture fleeting thoughts with a beautiful, floating notes widget that blends seamlessly into your browsing experience.

## Overview

Aetherial Ink provides a clean, unobtrusive way to jot down quick notes while browsing. The extension features a frosted glass-style floating widget that can be positioned anywhere on the page, with your notes automatically synced across all your Chrome tabs and windows.

## Features

- **Floating Notes Widget**: A semi-transparent, draggable textarea that appears on any webpage
- **Frosted Glass Aesthetic**: Modern CSS with `backdrop-filter: blur(10px)` for a unique, ethereal appearance
- **Keyboard Shortcut**: Toggle widget visibility instantly with `Ctrl+Shift+I` (Windows/Linux) or `Command+Shift+I` (Mac)
- **Persistent Storage**: Notes are automatically saved to `chrome.storage.sync` and persist across sessions
- **Position Memory**: Widget position is remembered and restored when you return to a page
- **Minimalist Popup**: Clean extension popup interface for quick access and widget control
- **Drag-to-Move**: Smooth, modern drag behavior to position the widget exactly where you want it

## Installation

### Step 1: Download or Clone the Extension

If you have the extension files, ensure they're in a folder on your computer. The extension directory should contain:
- `manifest.json`
- `background.js`
- `popup/` folder (with `popup.html`, `popup.css`, `popup.js`)
- `scripts/` folder (with `contentScript.js`)
- `styles/` folder (with `contentWidget.css`)

### Step 2: Open Chrome Extensions Page

1. Open Google Chrome
2. Navigate to `chrome://extensions/` in the address bar
3. Alternatively, go to **Menu** (three dots) → **Extensions** → **Manage extensions**

### Step 3: Enable Developer Mode

1. In the top-right corner of the Extensions page, toggle **Developer mode** to ON
2. You'll see additional buttons appear: "Load unpacked", "Pack extension", and "Update"

### Step 4: Load the Extension

1. Click the **Load unpacked** button
2. In the file picker dialog, navigate to and select the folder containing the Aetherial Ink extension files
3. Click **Select Folder** (or **Open** on some systems)
4. The extension should now appear in your extensions list with the name "Aetherial Ink"

### Step 5: Verify Installation

1. Look for the Aetherial Ink icon in your Chrome toolbar (extensions menu)
2. Visit any webpage
3. You should see the floating notes widget appear in the bottom-right corner
4. Press `Ctrl+Shift+I` (or `Command+Shift+I` on Mac) to toggle the widget visibility

## Usage

### Opening the Widget

- **Keyboard Shortcut**: Press `Ctrl+Shift+I` (Windows/Linux) or `Command+Shift+I` (Mac) on any webpage
- **Extension Popup**: Click the Aetherial Ink icon in your toolbar, then click the "Toggle widget" button

### Moving the Widget

- Click and drag the widget handle (the top bar of the widget) to reposition it anywhere on the page
- The widget's position is automatically saved and will be restored when you return to the page

### Taking Notes

- Simply type in the widget's textarea
- Your notes are automatically saved as you type
- Notes persist across browser sessions and sync across all Chrome tabs and windows

### Clearing Notes

- Use the "Clear" button in the extension popup to clear the popup note field
- The widget textarea can be cleared manually by selecting all text and deleting

## Troubleshooting

### Widget Not Appearing

1. **Check Extension Status**:
   - Go to `chrome://extensions/`
   - Ensure "Aetherial Ink" is enabled (toggle should be ON)
   - Verify the extension is not showing any errors

2. **Reload the Extension**:
   - In `chrome://extensions/`, find Aetherial Ink
   - Click the refresh/reload icon (circular arrow) next to the extension

3. **Check Page Compatibility**:
   - Some pages (like `chrome://` pages, Chrome Web Store, etc.) may block content scripts
   - Try visiting a regular website (e.g., `https://example.com`) to test

4. **Inspect Service Worker**:
   - In `chrome://extensions/`, find Aetherial Ink
   - Click **"service worker"** link (or "Inspect views: service worker")
   - Check the console for any error messages
   - Common issues: missing permissions, storage errors, or script loading failures

### Keyboard Shortcut Not Working

1. **Check Shortcut Conflicts**:
   - Go to `chrome://extensions/shortcuts`
   - Verify that `Ctrl+Shift+I` (or `Command+Shift+I`) is assigned to "Toggle the Aetherial Ink notes widget"
   - If it's unassigned or conflicts with another extension, reassign it

2. **Page Focus**:
   - Ensure the webpage has focus (click on the page) before using the shortcut
   - Some pages may intercept keyboard shortcuts

### Notes Not Persisting

1. **Check Storage Permissions**:
   - In `chrome://extensions/`, verify Aetherial Ink has the "storage" permission
   - If missing, you may need to reinstall the extension

2. **Inspect Storage**:
   - Open Chrome DevTools (F12) on any webpage
   - Go to **Application** tab → **Storage** → **Chrome Sync Storage**
   - Look for keys like `aetherialInkNote` and `aetherialInkWidgetPosition`

3. **Service Worker Console**:
   - Check the service worker console (see "Inspect Service Worker" above)
   - Look for storage-related errors

### Widget Position Not Saving

1. **Complete the Drag**:
   - Ensure you release the mouse/pointer after dragging (drag must complete)
   - Position is saved on drag end, not during dragging

2. **Check Storage**:
   - Verify storage permissions and inspect storage as described above

### Extension Popup Not Opening

1. **Check Extension Icon**:
   - Ensure the Aetherial Ink icon is visible in your toolbar
   - If hidden, click the puzzle piece icon (Extensions menu) and pin Aetherial Ink

2. **Reload Extension**:
   - Reload the extension from `chrome://extensions/`

### General Debugging Tips

- **View Console Logs**: Open DevTools (F12) on any webpage and check the Console tab for errors
- **Service Worker Logs**: Always check the service worker console for background script errors
- **Content Script Issues**: Use DevTools Console on the webpage to see content script errors
- **Storage Inspection**: Use Chrome DevTools Application tab to inspect `chrome.storage.sync` values
- **Reinstall if Needed**: If issues persist, remove the extension and reload it from scratch

## Technical Details

- **Manifest Version**: 3
- **Storage**: Uses `chrome.storage.sync` for cross-device synchronization
- **Content Scripts**: Injected into all webpages (`<all_urls>`)
- **Permissions**: `storage`, `tabs`
- **Browser Compatibility**: Chrome 88+ (Manifest V3 support required)

## License

This project is provided as-is for personal and educational use.

---

**Version**: 1.0.0

