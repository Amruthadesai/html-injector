# HTML Injector

A Chrome extension that adds your own HTML elements (and CSS) to any URL.

## Install it (one time)

1. Open Chrome.
2. In the address bar type `chrome://extensions` and press Return.
3. Top right of that page: turn **Developer mode** on.
4. Top left: click **Load unpacked**.
5. In the file picker, go to `Desktop` -> `html-injector`, select the **folder**
   (do not open it), and click **Select**.
6. The extension appears in the list. Click the puzzle-piece icon in Chrome's
   toolbar, find "HTML Injector", and click the pin so its icon stays visible.

After editing any file in this folder, go back to `chrome://extensions` and
click the circular reload arrow on the HTML Injector card.

## Use it

Open any page and click the HTML Injector icon.

### The quick way: ready-made elements

The top of the popup has **Start from a ready-made element** - 16 of them,
grouped into buttons and links, banners and notes, panels and content, and
media. Pick one and the form below fills itself in: name, target element,
position and HTML.

The first time you use one, a rule called **Injector styles** is saved for you
automatically. It holds the shared CSS for all 16 elements and adds nothing
visible by itself - leave it switched on and you never have to paste CSS.

So the whole flow is: pick an element -> change the link and the label ->
**Try it now** -> **Save rule**.

### The manual way: build your own

Fill in the form yourself:

- **Rule name** - anything, just for your own reference.
- **Run on URLs matching** - `*` is a wildcard.
  - `https://example.com/*` - every page on that site
  - `*://*.github.com/*` - github, any subdomain, http or https
  - `*` - every page you visit
- **Target element** - a CSS selector for the element you attach to
  (`body`, `#main`, `.article-header`, `nav ul`). Empty means `body`.
- **Where to put it** - inside at the end / inside at the start / before /
  after / replace the target.
- **HTML to add** - the markup, e.g. `<div class="my-note">Hello</div>`.
- **Extra CSS** - optional styles, e.g. `.my-note { padding: 8px; background: gold; }`.

**Try it now** applies it to the page in front of you without saving (a reload
undoes it). **Save rule** stores it, and from then on it is applied
automatically every time you open a matching page.

Saved rules are listed at the bottom of the popup, where you can switch each
one off, edit it, or delete it.

## How to find the right CSS selector

On the page, right-click the element you care about -> **Inspect**. In the
panel that opens, right-click the highlighted line of HTML ->
**Copy** -> **Copy selector**. Paste that into the "Target element" box.

## Good to know

- `<script>` tags inside your HTML will **not** run. The HTML is parsed
  inertly, which is deliberate - it keeps a stored rule from turning into
  arbitrary code running on every page. Use the Extra CSS box for styling.
  (If you ever do need scripted behaviour, that is a change to `content.js`.)
- Chrome's own pages (`chrome://...`), the Chrome Web Store, and other
  extensions' pages cannot be modified. No extension can touch them.
- Rules survive Chrome restarts; they are kept in the extension's local
  storage, on this computer only.
- Injected elements carry a `data-html-injector` attribute, so you can always
  tell yours apart from the page's own markup.
- The extension keeps watching the page, so rules re-apply on sites that
  rebuild their DOM as you navigate (Gmail, GitHub, YouTube and the like).

## Files

| File | What it does |
| --- | --- |
| `manifest.json` | Extension definition, permissions, entry points |
| `content.js` | Runs on every page; applies and maintains your rules |
| `popup.html` | The panel that opens from the toolbar icon |
| `popup.js` | Form handling, storage, preview, rule list |
| `library.js` | The 16 ready-made elements and their shared CSS |
| `icons/` | Toolbar icons (16/32/48/128 px) |
| `examples/` | The same elements written out as reference, if you prefer reading them |


