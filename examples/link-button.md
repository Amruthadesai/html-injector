# Example rule: a button that opens a link

Two variants. Copy the HTML into the "HTML to add" box and the CSS into the
"Extra CSS" box in the HTML Injector popup.

Change these two things in the HTML:
  - `href="https://example.com"`  -> where it should go
  - `Open Dashboard`              -> the text on the button


## Variant A - floating button, bottom right of every page

No CSS selector hunting needed. Works on any site.

Popup settings:
  Run on URLs matching : *                      (or https://yoursite.com/*)
  Target element       : body
  Where to put it      : Inside the target, at the end

HTML to add:

    <a class="hi-btn hi-btn--float" href="https://example.com" target="_blank" rel="noopener noreferrer">Open Dashboard</a>

Extra CSS:

    .hi-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 16px;
      border-radius: 999px;
      background: #4f46e5;
      color: #ffffff !important;
      font: 600 14px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      text-decoration: none !important;
      border: 0;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(17, 24, 39, 0.25);
      transition: background .15s ease, transform .15s ease, box-shadow .15s ease;
    }
    .hi-btn:hover {
      background: #4338ca;
      transform: translateY(-1px);
      box-shadow: 0 4px 14px rgba(17, 24, 39, 0.3);
    }
    .hi-btn:active { transform: translateY(0); }
    .hi-btn:focus-visible { outline: 3px solid #a5b4fc; outline-offset: 2px; }

    .hi-btn--float {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 2147483000;
    }

To move it to another corner, swap the `right`/`bottom` lines:
  top left     -> left: 20px;  top: 20px;
  top right    -> right: 20px; top: 20px;
  bottom left  -> left: 20px;  bottom: 20px;


## Variant B - inline button, next to an element on the page

Use this when you want the button to sit beside something specific.

Popup settings:
  Run on URLs matching : https://yoursite.com/*
  Target element       : the selector you copied with right-click -> Inspect
                         -> right-click the highlighted line -> Copy -> Copy selector
  Where to put it      : Just after the target   (or "Inside the target, at the end")

HTML to add:

    <a class="hi-btn" href="https://example.com" target="_blank" rel="noopener noreferrer">Open Dashboard</a>

Extra CSS: the same `.hi-btn` rules as above, without `.hi-btn--float`.
Add `margin-left: 8px;` to `.hi-btn` if it sits too tight against its neighbour.


## Notes

- `target="_blank"` opens the link in a new tab. Delete that attribute to
  navigate in the same tab.
- The button is an `<a>` element, so it is a real link - no JavaScript needed,
  and it works with the inert-HTML rule in content.js.
- If the button is hidden behind something on a particular site, raise
  `z-index`, or check whether that site puts its own header above everything.
