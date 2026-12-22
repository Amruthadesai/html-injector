/* HTML Injector - built-in element library.
   Generated from examples/style-kit.css and examples/elements.md.
   HI_STYLE_KIT is saved automatically as the shared "Injector styles" rule
   the first time you insert a ready-made element. */

const HI_KIT_VERSION = 1;

const HI_STYLE_KIT = "/* ===========================================================\n   HTML Injector - style kit\n   Paste this whole file into the \"Extra CSS\" box of ONE rule:\n       Rule name            : Injector styles\n       Run on URLs matching : *\n       Target element       : (leave empty)\n       HTML to add          : (leave empty)\n       Extra CSS            : this file\n   Save it. Every element snippet in elements.md then needs\n   HTML only - the styling comes from here.\n   =========================================================== */\n\n:root {\n  --hi-font: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n  --hi-accent: #4f46e5;\n  --hi-accent-dark: #4338ca;\n  --hi-ink: #1f2330;\n  --hi-muted: #5b6472;\n  --hi-line: #dfe3ea;\n  --hi-surface: #ffffff;\n}\n\n[data-html-injector] { box-sizing: border-box; font-family: var(--hi-font); }\n[data-html-injector] *, [data-html-injector] *::before, [data-html-injector] *::after { box-sizing: border-box; }\n\n/* ---------- buttons ---------- */\n\n.hi-btn {\n  display: inline-flex; align-items: center; justify-content: center; gap: 6px;\n  padding: 10px 16px; border: 0; border-radius: 999px;\n  background: var(--hi-accent); color: #fff !important;\n  font: 600 14px/1 var(--hi-font); text-decoration: none !important;\n  cursor: pointer; white-space: nowrap;\n  box-shadow: 0 2px 8px rgba(17, 24, 39, .25);\n  transition: background .15s ease, transform .15s ease, box-shadow .15s ease;\n}\n.hi-btn:hover { background: var(--hi-accent-dark); transform: translateY(-1px); box-shadow: 0 4px 14px rgba(17, 24, 39, .3); }\n.hi-btn:active { transform: translateY(0); }\n.hi-btn:focus-visible { outline: 3px solid #a5b4fc; outline-offset: 2px; }\n\n.hi-btn--ghost {\n  background: var(--hi-surface); color: var(--hi-accent) !important;\n  border: 1.5px solid var(--hi-accent); box-shadow: none;\n}\n.hi-btn--ghost:hover { background: #eef2ff; }\n\n.hi-btn--sm { padding: 6px 12px; font-size: 12px; }\n\n.hi-btn--float { position: fixed; right: 20px; bottom: 20px; z-index: 2147483000; }\n\n.hi-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 12px 0; }\n.hi-row.hi-row--float { position: fixed; right: 20px; bottom: 20px; z-index: 2147483000; margin: 0; }\n\n/* ---------- top banner ---------- */\n\n.hi-banner {\n  display: flex; align-items: center; gap: 12px; flex-wrap: wrap;\n  padding: 10px 16px; background: #111827; color: #f3f4f6;\n  font: 500 13px/1.4 var(--hi-font); position: relative; z-index: 2147482000;\n}\n.hi-banner a { color: #a5b4fc !important; text-decoration: underline; }\n.hi-banner strong { color: #fff; }\n.hi-banner--fixed { position: fixed; top: 0; left: 0; right: 0; }\n\n/* ---------- note / callout ---------- */\n\n.hi-note {\n  display: block; margin: 14px 0; padding: 12px 14px;\n  border-left: 4px solid var(--hi-accent); border-radius: 8px;\n  background: #eef2ff; color: var(--hi-ink);\n  font: 400 13px/1.55 var(--hi-font);\n}\n.hi-note strong { display: block; margin-bottom: 3px; font-size: 13px; }\n.hi-note--warn { background: #fff7ed; border-left-color: #ea580c; }\n.hi-note--ok   { background: #ecfdf5; border-left-color: #059669; }\n.hi-note--stop { background: #fef2f2; border-left-color: #dc2626; }\n\n/* ---------- badge ---------- */\n\n.hi-badge {\n  display: inline-block; padding: 2px 9px; border-radius: 999px;\n  background: var(--hi-accent); color: #fff !important;\n  font: 700 11px/1.7 var(--hi-font); text-transform: uppercase; letter-spacing: .04em;\n  vertical-align: middle; text-decoration: none !important;\n}\n.hi-badge--warn { background: #ea580c; }\n.hi-badge--ok   { background: #059669; }\n.hi-badge--grey { background: #6b7280; }\n\n/* ---------- card / link panel ---------- */\n\n.hi-card {\n  display: block; padding: 14px; border: 1px solid var(--hi-line); border-radius: 12px;\n  background: var(--hi-surface); color: var(--hi-ink);\n  font: 400 13px/1.5 var(--hi-font); box-shadow: 0 4px 16px rgba(17, 24, 39, .08);\n  max-width: 320px;\n}\n.hi-card__title { margin: 0 0 8px; font: 600 14px/1.3 var(--hi-font); color: var(--hi-ink); }\n.hi-card__links { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; list-style: none; }\n.hi-card__links a { color: var(--hi-accent) !important; text-decoration: none !important; font-weight: 500; }\n.hi-card__links a:hover { text-decoration: underline !important; }\n.hi-card--float { position: fixed; right: 20px; bottom: 20px; z-index: 2147483000; }\n\n/* ---------- divider with label ---------- */\n\n.hi-divider {\n  display: flex; align-items: center; gap: 10px; margin: 20px 0;\n  font: 600 11px/1 var(--hi-font); text-transform: uppercase; letter-spacing: .08em;\n  color: var(--hi-muted);\n}\n.hi-divider::before, .hi-divider::after { content: \"\"; flex: 1; height: 1px; background: var(--hi-line); }\n\n/* ---------- key / value table ---------- */\n\n.hi-table {\n  border-collapse: collapse; width: 100%; max-width: 480px; margin: 14px 0;\n  font: 400 13px/1.5 var(--hi-font); color: var(--hi-ink); background: var(--hi-surface);\n}\n.hi-table th, .hi-table td { padding: 7px 10px; border: 1px solid var(--hi-line); text-align: left; }\n.hi-table th { background: #f6f7fa; font-weight: 600; width: 40%; }\n\n/* ---------- collapsible (no JavaScript needed) ---------- */\n\n.hi-accordion {\n  display: block; margin: 14px 0; padding: 10px 14px;\n  border: 1px solid var(--hi-line); border-radius: 10px;\n  background: var(--hi-surface); color: var(--hi-ink);\n  font: 400 13px/1.55 var(--hi-font);\n}\n.hi-accordion > summary {\n  cursor: pointer; font-weight: 600; list-style: none; outline: none;\n  display: flex; align-items: center; gap: 8px;\n}\n.hi-accordion > summary::-webkit-details-marker { display: none; }\n.hi-accordion > summary::before { content: \"\\25B8\"; color: var(--hi-accent); transition: transform .15s ease; }\n.hi-accordion[open] > summary::before { transform: rotate(90deg); }\n.hi-accordion > summary + * { margin-top: 8px; }\n\n/* ---------- checklist ---------- */\n\n.hi-list { margin: 14px 0; padding: 0; list-style: none; font: 400 13px/1.7 var(--hi-font); color: var(--hi-ink); }\n.hi-list li { display: flex; gap: 8px; align-items: flex-start; }\n.hi-list li::before { content: \"\\2713\"; color: #059669; font-weight: 700; }\n.hi-list li.hi-todo::before { content: \"\\25CB\"; color: var(--hi-muted); }\n\n/* ---------- static progress bar ---------- */\n\n.hi-bar {\n  display: block; height: 8px; width: 100%; max-width: 320px; margin: 12px 0;\n  background: #e5e7eb; border-radius: 999px; overflow: hidden;\n}\n.hi-bar__fill { display: block; height: 100%; background: var(--hi-accent); border-radius: 999px; }\n\n/* ---------- edge tab ---------- */\n\n.hi-sidetab {\n  position: fixed; right: 0; top: 40%; z-index: 2147483000;\n  padding: 10px 8px; border-radius: 8px 0 0 8px;\n  background: var(--hi-accent); color: #fff !important;\n  font: 600 12px/1 var(--hi-font); text-decoration: none !important;\n  writing-mode: vertical-rl; letter-spacing: .05em;\n  box-shadow: -2px 2px 10px rgba(17, 24, 39, .25);\n}\n.hi-sidetab:hover { background: var(--hi-accent-dark); }\n\n/* ---------- embed / image ---------- */\n\n.hi-embed { display: block; width: 100%; max-width: 560px; aspect-ratio: 16 / 9; border: 1px solid var(--hi-line); border-radius: 10px; margin: 14px 0; }\n.hi-logo { display: block; max-width: 140px; height: auto; margin: 12px 0; }\n.hi-logo--float { position: fixed; left: 16px; bottom: 16px; z-index: 2147483000; opacity: .85; }\n\n/* ---------- back to top ---------- */\n\n.hi-top {\n  position: fixed; right: 20px; bottom: 20px; z-index: 2147483000;\n  width: 42px; height: 42px; border-radius: 50%;\n  display: inline-flex; align-items: center; justify-content: center;\n  background: #111827; color: #fff !important;\n  font: 700 16px/1 var(--hi-font); text-decoration: none !important;\n  box-shadow: 0 2px 10px rgba(17, 24, 39, .3);\n}\n.hi-top:hover { background: #000; }\n";

const HI_LIBRARY = [
  {
    "group": "Buttons & links",
    "label": "Floating link button",
    "hint": "Change the href and the button label.",
    "selector": "body",
    "position": "append",
    "html": "<a class=\"hi-btn hi-btn--float\" href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Open Dashboard</a>",
    "allMatches": false
  },
  {
    "group": "Buttons & links",
    "label": "Inline link button",
    "hint": "Set Target element to the thing it should sit beside.",
    "selector": "h1",
    "position": "after",
    "html": "<a class=\"hi-btn hi-btn--sm\" href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Open ticket</a>",
    "allMatches": false
  },
  {
    "group": "Buttons & links",
    "label": "Two buttons side by side",
    "hint": "Two links, floating bottom-right.",
    "selector": "body",
    "position": "append",
    "html": "<div class=\"hi-row hi-row--float\">\n  <a class=\"hi-btn hi-btn--ghost\" href=\"https://example.com/docs\" target=\"_blank\" rel=\"noopener noreferrer\">Docs</a>\n  <a class=\"hi-btn\" href=\"https://example.com/new\" target=\"_blank\" rel=\"noopener noreferrer\">New request</a>\n</div>",
    "allMatches": false
  },
  {
    "group": "Buttons & links",
    "label": "Edge tab (right side)",
    "hint": "A vertical tab stuck to the right edge.",
    "selector": "body",
    "position": "append",
    "html": "<a class=\"hi-sidetab\" href=\"https://example.com/feedback\" target=\"_blank\" rel=\"noopener noreferrer\">Report a problem</a>",
    "allMatches": false
  },
  {
    "group": "Buttons & links",
    "label": "Back to top button",
    "hint": "Jumps to the top of the page.",
    "selector": "body",
    "position": "append",
    "html": "<a class=\"hi-top\" href=\"#top\" title=\"Back to top\">&#8593;</a>",
    "allMatches": false
  },
  {
    "group": "Banners & notes",
    "label": "Top banner",
    "hint": "Pushes the page down. Use hi-banner--fixed to float it over instead.",
    "selector": "body",
    "position": "prepend",
    "html": "<div class=\"hi-banner\">\n  <strong>Staging environment</strong>\n  <span>Changes here are not live.</span>\n  <a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Go to production</a>\n</div>",
    "allMatches": false
  },
  {
    "group": "Banners & notes",
    "label": "Note / callout box",
    "hint": "Colours: add hi-note--warn, --ok or --stop to the class.",
    "selector": "h1",
    "position": "before",
    "html": "<div class=\"hi-note\">\n  <strong>Reminder</strong>\n  Check the registration number against the job card before approving.\n</div>",
    "allMatches": false
  },
  {
    "group": "Banners & notes",
    "label": "Badge on a heading",
    "hint": "Colours: add hi-badge--warn, --ok or --grey. Safe to apply to every match.",
    "selector": "h1",
    "position": "append",
    "html": "<span class=\"hi-badge\">Draft</span>",
    "allMatches": false
  },
  {
    "group": "Panels & content",
    "label": "Floating link panel",
    "hint": "Your own mini launcher. Replace the three links.",
    "selector": "body",
    "position": "append",
    "html": "<div class=\"hi-card hi-card--float\">\n  <p class=\"hi-card__title\">Quick links</p>\n  <ul class=\"hi-card__links\">\n    <li><a href=\"https://mail.google.com\" target=\"_blank\" rel=\"noopener noreferrer\">Inbox</a></li>\n    <li><a href=\"https://calendar.google.com\" target=\"_blank\" rel=\"noopener noreferrer\">Calendar</a></li>\n    <li><a href=\"https://drive.google.com\" target=\"_blank\" rel=\"noopener noreferrer\">Drive</a></li>\n  </ul>\n</div>",
    "allMatches": false
  },
  {
    "group": "Panels & content",
    "label": "Collapsible section",
    "hint": "Opens and closes on click - native HTML, no JavaScript.",
    "selector": "h1",
    "position": "after",
    "html": "<details class=\"hi-accordion\">\n  <summary>Checklist before you submit</summary>\n  <div>\n    Confirm the odometer reading, attach the estimate PDF, and tick the\n    customer-approved box. Anything missing bounces back to you.\n  </div>\n</details>",
    "allMatches": false
  },
  {
    "group": "Panels & content",
    "label": "Key / value table",
    "hint": "Add or remove rows as needed.",
    "selector": "h1",
    "position": "after",
    "html": "<table class=\"hi-table\">\n  <tr><th>Owner</th><td>Workshop desk 2</td></tr>\n  <tr><th>SLA</th><td>48 hours</td></tr>\n  <tr><th>Escalate to</th><td>service.lead@example.com</td></tr>\n</table>",
    "allMatches": false
  },
  {
    "group": "Panels & content",
    "label": "Checklist",
    "hint": "Add class=\"hi-todo\" to an item for a hollow circle.",
    "selector": "h1",
    "position": "after",
    "html": "<ul class=\"hi-list\">\n  <li>Photos uploaded</li>\n  <li>Estimate approved</li>\n  <li class=\"hi-todo\">Invoice raised</li>\n  <li class=\"hi-todo\">Vehicle handed over</li>\n</ul>",
    "allMatches": false
  },
  {
    "group": "Panels & content",
    "label": "Progress bar",
    "hint": "Set the percentage in the inline width.",
    "selector": "h1",
    "position": "after",
    "html": "<span class=\"hi-bar\"><span class=\"hi-bar__fill\" style=\"width: 65%\"></span></span>",
    "allMatches": false
  },
  {
    "group": "Panels & content",
    "label": "Labelled divider",
    "hint": "A horizontal rule with a caption.",
    "selector": "h1",
    "position": "before",
    "html": "<div class=\"hi-divider\">Internal notes</div>",
    "allMatches": false
  },
  {
    "group": "Media",
    "label": "Image / logo",
    "hint": "Point src at any image URL.",
    "selector": "body",
    "position": "append",
    "html": "<img class=\"hi-logo hi-logo--float\" src=\"https://example.com/logo.png\" alt=\"Logo\">",
    "allMatches": false
  },
  {
    "group": "Media",
    "label": "Embedded page",
    "hint": "Many sites refuse to be framed - a blank box means that site blocks it.",
    "selector": "body",
    "position": "append",
    "html": "<iframe class=\"hi-embed\" src=\"https://example.com/dashboard\" title=\"Dashboard\" loading=\"lazy\"></iframe>",
    "allMatches": false
  }
];
