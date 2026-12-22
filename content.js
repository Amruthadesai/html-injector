/* HTML Injector - content script.
   Applies saved rules to the current page and keeps them applied
   while the page changes (single-page apps, lazy-loaded content). */
(() => {
  if (window.__htmlInjectorReady) return;
  window.__htmlInjectorReady = true;

  const ATTR = 'data-html-injector';          // marks nodes we inserted
  const HOSTS = 'data-html-injector-hosts';   // marks elements we injected into
  const CSS_ATTR = 'data-html-injector-css';  // marks our <style> tags
  const PREVIEW_ID = '__preview__';

  let rules = [];
  let preview = null;
  let knownIds = new Set();

  /* ---------- url matching ---------- */

  const globToRegExp = (pattern) =>
    new RegExp('^' + pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');

  function matchesUrl(rule) {
    const pattern = (rule.match || '').trim();
    if (!pattern || pattern === '*') return true;
    if (pattern.includes('*')) {
      try { return globToRegExp(pattern).test(location.href); } catch (e) { return false; }
    }
    return location.href.includes(pattern);
  }

  /* ---------- injecting / removing ---------- */

  function clearRule(id) {
    document.querySelectorAll('[' + ATTR + '="' + id + '"]').forEach((n) => n.remove());
    document.querySelectorAll('style[' + CSS_ATTR + '="' + id + '"]').forEach((n) => n.remove());
    document.querySelectorAll('[' + HOSTS + '~="' + id + '"]').forEach((el) => {
      const left = (el.getAttribute(HOSTS) || '').split(/\s+/).filter((x) => x && x !== id);
      if (left.length) el.setAttribute(HOSTS, left.join(' '));
      else el.removeAttribute(HOSTS);
    });
  }

  function applyCss(rule) {
    const css = (rule.css || '').trim();
    const existing = document.querySelector('style[' + CSS_ATTR + '="' + rule.id + '"]');
    if (!css) { if (existing) existing.remove(); return; }
    if (existing) {
      if (existing.textContent !== css) existing.textContent = css;
      return;
    }
    const style = document.createElement('style');
    style.setAttribute(CSS_ATTR, rule.id);
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function makeNodes(rule, html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    const out = [];
    tpl.content.childNodes.forEach((n) => {
      if (n.nodeType === Node.ELEMENT_NODE) {
        out.push(n);
      } else if (n.nodeType === Node.TEXT_NODE && n.textContent.trim()) {
        const span = document.createElement('span');
        span.textContent = n.textContent;
        out.push(span);
      }
    });
    out.forEach((n) => n.setAttribute(ATTR, rule.id));
    return out;
  }

  function place(nodes, target, position) {
    switch (position) {
      case 'prepend': target.prepend(...nodes); break;
      case 'before':  target.before(...nodes);  break;
      case 'after':   target.after(...nodes);   break;
      case 'replace': target.replaceWith(...nodes); break;
      default:        target.append(...nodes);
    }
  }

  function applyRule(rule) {
    if (!rule) return;
    if (rule.enabled === false || !matchesUrl(rule)) { clearRule(rule.id); return; }

    applyCss(rule);

    const html = (rule.html || '').trim();
    if (!html) return;

    const selector = (rule.selector || '').trim();
    let targets;
    if (selector) {
      try { targets = Array.from(document.querySelectorAll(selector)); }
      catch (e) { return; } // invalid selector: do nothing rather than throw
    } else {
      targets = document.body ? [document.body] : [];
    }
    if (!targets.length) return;
    if (!rule.allMatches) targets = targets.slice(0, 1);

    targets.forEach((target) => {
      if (target.hasAttribute(ATTR) || target.closest('[' + ATTR + ']')) return; // never target our own nodes
      const hosts = (target.getAttribute(HOSTS) || '').split(/\s+/).filter(Boolean);
      if (hosts.includes(rule.id)) return;                                       // already done here
      const nodes = makeNodes(rule, html);
      if (!nodes.length) return;
      if (rule.position !== 'replace') {
        hosts.push(rule.id);
        target.setAttribute(HOSTS, hosts.join(' '));
      }
      place(nodes, target, rule.position || 'append');
    });
  }

  function applyAll() {
    rules.forEach(applyRule);
    if (preview) applyRule(preview);
  }

  /* ---------- rule loading ---------- */

  function loadRules() {
    return new Promise((resolve) => {
      chrome.storage.local.get({ rules: [] }, (data) => {
        rules = Array.isArray(data.rules) ? data.rules : [];
        const ids = new Set(rules.map((r) => r.id));
        knownIds.forEach((id) => { if (!ids.has(id)) clearRule(id); }); // rule was deleted
        knownIds = ids;
        applyAll();
        resolve();
      });
    });
  }

  /* ---------- keep applied as the page changes ---------- */

  let timer = null;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(applyAll, 80); };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });

  let lastUrl = location.href;
  setInterval(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      rules.forEach((r) => { if (!matchesUrl(r)) clearRule(r.id); });
      applyAll();
    }
  }, 400);

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.rules) loadRules();
  });

  /* ---------- messages from the popup ---------- */

  chrome.runtime.onMessage.addListener((msg, sender, respond) => {
    if (!msg || !msg.type) return;
    if (msg.type === 'hi:ping') {
      respond({ ok: true, url: location.href });
    } else if (msg.type === 'hi:preview') {
      if (preview) clearRule(preview.id);
      preview = Object.assign({}, msg.rule, { id: PREVIEW_ID, match: '*', enabled: true });
      applyAll();
      respond({ ok: true, count: document.querySelectorAll('[' + ATTR + '="' + PREVIEW_ID + '"]').length });
    } else if (msg.type === 'hi:clearPreview') {
      if (preview) clearRule(preview.id);
      preview = null;
      respond({ ok: true });
    } else if (msg.type === 'hi:reapply') {
      if (preview) { clearRule(preview.id); preview = null; }
      loadRules().then(() => respond({ ok: true }));
      return true;
    }
  });

  loadRules();
})();
