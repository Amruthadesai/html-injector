# Ready-made elements

> **These are now built into the extension.** The popup has a
> **Start from a ready-made element** dropdown at the top that fills the form
> in for you, and saves the shared style rule automatically. This file is
> kept as readable reference - you do not need to paste anything from it.

## What the extension does for you automatically

Save one rule that carries the styling for all of them:

| Field | Value |
| --- | --- |
| Rule name | `Injector styles` |
| Run on URLs matching | `*` |
| Target element | leave empty |
| Where to put it | (ignored) |
| HTML to add | leave empty |
| Extra CSS | the whole of `style-kit.css` |

Press **Save rule**. A rule with CSS and no HTML is allowed - it adds nothing
visible, it just makes the `hi-` classes available on every page.

After that, each element below needs **HTML only**. Leave the Extra CSS box
empty for these.

"Target element" is a CSS selector. To get one: right-click the thing on the
page -> **Inspect** -> right-click the highlighted line of HTML -> **Copy**
-> **Copy selector**.

---

## 1. Floating link button

Bottom-right of the page, always visible. No selector needed.

- Target element: `body`
- Where: Inside the target, at the end

```html
<a class="hi-btn hi-btn--float" href="https://example.com" target="_blank" rel="noopener noreferrer">Open Dashboard</a>
```

## 2. Inline link button

Sits next to something on the page.

- Target element: your copied selector (e.g. `h1`)
- Where: Just after the target

```html
<a class="hi-btn hi-btn--sm" href="https://example.com" target="_blank" rel="noopener noreferrer">Open ticket</a>
```

## 3. Two buttons side by side

- Target element: `body`
- Where: Inside the target, at the end

```html
<div class="hi-row hi-row--float">
  <a class="hi-btn hi-btn--ghost" href="https://example.com/docs" target="_blank" rel="noopener noreferrer">Docs</a>
  <a class="hi-btn" href="https://example.com/new" target="_blank" rel="noopener noreferrer">New request</a>
</div>
```

## 4. Top banner

A dark strip pushed in above the page content.

- Target element: `body`
- Where: Inside the target, at the start

```html
<div class="hi-banner">
  <strong>Staging environment</strong>
  <span>Changes here are not live.</span>
  <a href="https://example.com" target="_blank" rel="noopener noreferrer">Go to production</a>
</div>
```

Swap the class for `hi-banner hi-banner--fixed` if you want it pinned over the
page instead of pushing it down.

## 5. Note / callout box

- Target element: your copied selector
- Where: Just before the target

```html
<div class="hi-note">
  <strong>Reminder</strong>
  Check the registration number against the job card before approving.
</div>
```

Variants: `hi-note hi-note--warn` (orange), `hi-note--ok` (green),
`hi-note--stop` (red).

## 6. Badge next to a heading

- Target element: the heading, e.g. `h1`
- Where: Inside the target, at the end

```html
<span class="hi-badge">Draft</span>
```

Variants: `hi-badge hi-badge--warn`, `hi-badge--ok`, `hi-badge--grey`.

## 7. Floating link panel - your own mini launcher

- Target element: `body`
- Where: Inside the target, at the end

```html
<div class="hi-card hi-card--float">
  <p class="hi-card__title">Quick links</p>
  <ul class="hi-card__links">
    <li><a href="https://mail.google.com" target="_blank" rel="noopener noreferrer">Inbox</a></li>
    <li><a href="https://calendar.google.com" target="_blank" rel="noopener noreferrer">Calendar</a></li>
    <li><a href="https://drive.google.com" target="_blank" rel="noopener noreferrer">Drive</a></li>
  </ul>
</div>
```

## 8. Labelled divider

- Target element: your copied selector
- Where: Just before the target

```html
<div class="hi-divider">Internal notes</div>
```

## 9. Key / value table

- Target element: your copied selector
- Where: Just after the target

```html
<table class="hi-table">
  <tr><th>Owner</th><td>Workshop desk 2</td></tr>
  <tr><th>SLA</th><td>48 hours</td></tr>
  <tr><th>Escalate to</th><td>service.lead@example.com</td></tr>
</table>
```

## 10. Collapsible section - opens and closes with no JavaScript

`<details>` is a native HTML element, so this works despite the
no-script rule.

- Target element: your copied selector
- Where: Just after the target

```html
<details class="hi-accordion">
  <summary>Checklist before you submit</summary>
  <div>
    Confirm the odometer reading, attach the estimate PDF, and tick the
    customer-approved box. Anything missing bounces back to you.
  </div>
</details>
```

## 11. Checklist

- Target element: your copied selector
- Where: Just after the target

```html
<ul class="hi-list">
  <li>Photos uploaded</li>
  <li>Estimate approved</li>
  <li class="hi-todo">Invoice raised</li>
  <li class="hi-todo">Vehicle handed over</li>
</ul>
```

Items with `class="hi-todo"` show a hollow circle instead of a tick.

## 12. Static progress bar

Set the percentage in the inline `width`.

- Target element: your copied selector
- Where: Just after the target

```html
<span class="hi-bar"><span class="hi-bar__fill" style="width: 65%"></span></span>
```

## 13. Edge tab

A vertical tab stuck to the right edge of the window.

- Target element: `body`
- Where: Inside the target, at the end

```html
<a class="hi-sidetab" href="https://example.com/feedback" target="_blank" rel="noopener noreferrer">Report a problem</a>
```

## 14. Back to top

- Target element: `body`
- Where: Inside the target, at the end

```html
<a class="hi-top" href="#top" title="Back to top">&#8593;</a>
```

---

## Also available

**An image or logo**

```html
<img class="hi-logo hi-logo--float" src="https://example.com/logo.png" alt="Logo">
```

**An embedded page** (many sites refuse to be framed - if it comes up blank,
that site is blocking it, not the extension)

```html
<iframe class="hi-embed" src="https://example.com/dashboard" title="Dashboard" loading="lazy"></iframe>
```

---

## Reminders

- One element per rule keeps things easy to switch off later. The saved-rules
  list at the bottom of the popup has a checkbox per rule.
- Each rule lands on the **first** matching element only, unless you tick
  "Apply to every matching element". Never tick it for the floating ones
  (`--float`, `hi-sidetab`, `hi-top`) - the copies would stack on top of
  each other at the same fixed position.
- `<script>` tags will not run, and `onclick="..."` attributes are ignored.
  Everything above works without them.
- Press **Try it now** before saving - it applies the rule to the page in
  front of you, and a reload undoes it.
