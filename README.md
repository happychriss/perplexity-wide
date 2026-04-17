# Perplexity Wide — Firefox Extension

A minimal Firefox extension that makes [Perplexity.ai](https://www.perplexity.ai) full-width and switches the font to Inter.

## What it does

- Expands the chat content area to fill the full browser width
- Hides the right-side sources panel to reclaim space
- Applies the [Inter](https://fonts.google.com/specimen/Inter) font sitewide for a cleaner reading experience
- Adds a toolbar popup with a toggle to turn wide mode on or off

## Files

| File | What it does |
|------|-------------|
| `manifest.json` | Extension metadata and permission declarations |
| `content.js` | Injected into Perplexity pages; applies or removes the wide-mode layout patch |
| `wide.css` | CSS overrides for width constraints and the Inter font import |
| `popup.html` / `popup.js` | The small toggle UI shown when you click the toolbar icon |
| `icons/` | Extension icons |

## Privacy — kept deliberately simple

**This extension does not read, collect, or transmit any page content, keystrokes, or personal data — ever.**

The code is intentionally as short and straightforward as possible so that anyone can open each file and verify this in under a minute:

- **`content.js`** — reads one boolean from local storage (`wideEnabled`), then sets a `data-` attribute on `document.body` and adjusts a CSS grid column. That is the entire logic. No page text is read, no network requests are made.
- **`wide.css`** — pure CSS width overrides and a Google Fonts `@import` for Inter (the font file itself is fetched by your browser directly from Google Fonts, the same as any website that uses it).
- **`popup.js`** — reads and writes the single `wideEnabled` boolean in local storage, and sends a message to the active Perplexity tab telling it to toggle the layout. Nothing else.

### Declared permissions

| Permission | Why it is needed |
|------------|-----------------|
| `storage` | Save your on/off preference across browser sessions |
| `tabs` | Find open Perplexity tabs so the toggle takes effect immediately without a page reload |
| `*://www.perplexity.ai/*` | Limit the extension to Perplexity pages only |

No `<all_urls>`, no `webRequest`, no remote code execution, no background page.
