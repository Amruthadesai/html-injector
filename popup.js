/* HTML Injector - popup logic */

const $ = (id) => document.getElementById(id);
const fields = ['name', 'match', 'selector', 'position', 'html', 'css'];
let activeTab = null;
let editingId = null;

function setStatus(text, isError) {
  const el = $('status');
  el.textContent = text || '';
  el.className = isError ? 'error' : '';
}

function readForm() {
  return {
    name: $('name').value.trim(),
    match: $('match').value.trim() || '*',
    selector: $('selector').value.trim(),
    position: $('position').value,
    html: $('html').value,
    css: $('css').value,
    allMatches: $('allMatches').checked,
    enabled: true
  };
}

function fillForm(rule) {
  $('name').value = rule.name || '';
  $('match').value = rule.match || '';
  $('selector').value = rule.selector || '';
  $('position').value = rule.position || 'append';
  $('html').value = rule.html || '';
  $('css').value = rule.css || '';
  $('allMatches').checked = !!rule.allMatches;
}

function resetForm() {
  editingId = null;
  fields.forEach((f) => { $(f).value = ''; });
  $('position').value = 'append';
  $('allMatches').checked = false;
  $('save').textContent = 'Save rule';
  const starter = $('starter');
  if (starter) starter.value = '';
  if (activeTab && activeTab.url) {
    try { $('match').value = new URL(activeTab.url).origin + '/*'; } catch (e) {}
  }
  setStatus('');
}

/* ---------- talking to the page ---------- */

async function ensureContentScript() {
  if (!activeTab) return false;
  try {
    await chrome.tabs.sendMessage(activeTab.id, { type: 'hi:ping' });
    return true;
  } catch (e) {
    try {
      await chrome.scripting.executeScript({ target: { tabId: activeTab.id }, files: ['content.js'] });
      return true;
    } catch (e2) {
      return false;
    }
  }
}

async function send(message) {
  const ready = await ensureContentScript();
  if (!ready) throw new Error('This page does not allow extensions (Chrome pages and the Web Store are blocked).');
  return chrome.tabs.sendMessage(activeTab.id, message);
}

/* ---------- storage ---------- */

const getRules = () => new Promise((r) => chrome.storage.local.get({ rules: [] }, (d) => r(d.rules || [])));
const setRules = (rules) => new Promise((r) => chrome.storage.local.set({ rules }, r));

async function renderRules() {
  const rules = await getRules();
  const list = $('rulesList');
  list.textContent = '';

  if (!rules.length) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = 'No rules yet. Fill in the form above and press Save rule.';
    list.appendChild(p);
    return;
  }

  rules.forEach((rule) => {
    const row = document.createElement('div');
    row.className = 'rule';

    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = rule.enabled !== false;
    toggle.title = 'Enable or disable this rule';
    toggle.addEventListener('change', async () => {
      const all = await getRules();
      const found = all.find((r) => r.id === rule.id);
      if (found) found.enabled = toggle.checked;
      await setRules(all);
      try { await send({ type: 'hi:reapply' }); } catch (e) {}
      setStatus(toggle.checked ? 'Rule enabled.' : 'Rule disabled.');
    });

    const meta = document.createElement('div');
    meta.className = 'meta';
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = rule.name || '(unnamed rule)';
    const where = document.createElement('div');
    where.className = 'where';
    where.textContent = rule.id === KIT_ID
      ? 'shared styling for the ready-made elements'
      : rule.match + '  ·  ' + (rule.selector || 'body') + '  ·  ' + rule.position;
    meta.appendChild(name);
    meta.appendChild(where);

    const edit = document.createElement('button');
    edit.textContent = 'Edit';
    if (rule.id === KIT_ID) {
      edit.disabled = true;
      edit.title = 'Shared styling for the ready-made elements';
      edit.style.opacity = '.45';
      edit.style.cursor = 'default';
    }
    edit.addEventListener('click', () => {
      fillForm(rule);
      editingId = rule.id;
      $('save').textContent = 'Update rule';
      setStatus('Editing "' + (rule.name || 'unnamed rule') + '".');
      window.scrollTo(0, 0);
    });

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', async () => {
      const all = (await getRules()).filter((r) => r.id !== rule.id);
      await setRules(all);
      if (editingId === rule.id) resetForm();
      await renderRules();
      try { await send({ type: 'hi:reapply' }); } catch (e) {}
      setStatus('Rule deleted.');
    });

    row.appendChild(toggle);
    row.appendChild(meta);
    row.appendChild(edit);
    row.appendChild(del);
    list.appendChild(row);
  });
}

/* ---------- the shared style-kit rule ---------- */

const KIT_ID = '__styles__';

/* Makes sure the "Injector styles" rule exists, so every ready-made element
   is styled without the user pasting CSS. It is refreshed only when the
   bundled kit version changes, so hand-edits to its CSS are left alone. */
async function ensureStyleKit() {
  const all = await getRules();
  const i = all.findIndex((r) => r.id === KIT_ID);
  const kit = {
    id: KIT_ID,
    name: 'Injector styles',
    match: '*',
    selector: '',
    position: 'append',
    html: '',
    css: HI_STYLE_KIT,
    kitVersion: HI_KIT_VERSION,
    allMatches: false,
    enabled: true
  };
  if (i < 0) {
    all.unshift(kit);
  } else if ((all[i].kitVersion || 0) < HI_KIT_VERSION) {
    kit.enabled = all[i].enabled !== false;
    all[i] = kit;
  } else {
    return false;
  }
  await setRules(all);
  return true;
}

/* ---------- element picker ---------- */

function buildStarter() {
  const select = $('starter');
  const groups = {};
  HI_LIBRARY.forEach((item, index) => {
    if (!groups[item.group]) {
      const g = document.createElement('optgroup');
      g.label = item.group;
      groups[item.group] = g;
      select.appendChild(g);
    }
    const opt = document.createElement('option');
    opt.value = String(index);
    opt.textContent = item.label;
    groups[item.group].appendChild(opt);
  });

  select.addEventListener('change', async () => {
    if (select.value === '') return;
    const item = HI_LIBRARY[Number(select.value)];
    if (!item) return;

    editingId = null;
    $('save').textContent = 'Save rule';
    $('name').value = item.label;
    $('selector').value = item.selector;
    $('position').value = item.position;
    $('html').value = item.html;
    $('css').value = '';
    $('allMatches').checked = !!item.allMatches;
    if (!$('match').value && activeTab && activeTab.url) {
      try { $('match').value = new URL(activeTab.url).origin + '/*'; } catch (e) {}
    }

    const added = await ensureStyleKit();
    $('starterHint').textContent = item.hint;
    await renderRules();
    try { await send({ type: 'hi:reapply' }); } catch (e) {}
    setStatus((added ? 'Style rule saved. ' : '') + 'Form filled in - edit it, then press Try it now.');
  });
}

/* ---------- buttons ---------- */

$('preview').addEventListener('click', async () => {
  const rule = readForm();
  if (!rule.html.trim() && !rule.css.trim()) {
    setStatus('Add some HTML (or CSS) first.', true);
    return;
  }
  try {
    const res = await send({ type: 'hi:preview', rule });
    if (res && res.count === 0 && rule.html.trim()) {
      setStatus('Nothing was added - check that the CSS selector matches something on this page.', true);
    } else {
      setStatus('Added to this page. Not saved yet - reloading the page undoes it.');
    }
  } catch (e) {
    setStatus(e.message, true);
  }
});

$('save').addEventListener('click', async () => {
  const rule = readForm();
  if (!rule.html.trim() && !rule.css.trim()) {
    setStatus('Add some HTML (or CSS) first.', true);
    return;
  }
  if (rule.selector) {
    try { document.querySelector(rule.selector); }
    catch (e) { setStatus('That CSS selector is not valid.', true); return; }
  }
  if (!rule.name) rule.name = rule.match;

  const all = await getRules();
  if (editingId) {
    const i = all.findIndex((r) => r.id === editingId);
    if (i >= 0) {
      rule.id = editingId;
      rule.enabled = all[i].enabled !== false;
      all[i] = rule;
    } else {
      rule.id = editingId;
      all.push(rule);
    }
  } else {
    rule.id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    all.push(rule);
  }
  await setRules(all);
  const wasEditing = !!editingId;
  resetForm();
  await renderRules();
  try {
    await send({ type: 'hi:reapply' });
    setStatus(wasEditing ? 'Rule updated and applied.' : 'Rule saved. It now runs automatically on matching pages.');
  } catch (e) {
    setStatus('Rule saved, but this page cannot be changed by extensions.', true);
  }
});

$('reset').addEventListener('click', async () => {
  resetForm();
  try { await send({ type: 'hi:clearPreview' }); } catch (e) {}
  setStatus('Form cleared.');
});

/* ---------- start ---------- */

chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
  activeTab = tabs[0] || null;
  if (activeTab && activeTab.url) {
    $('currentUrl').textContent = activeTab.url;
    $('currentUrl').title = activeTab.url;
  }
  buildStarter();
  resetForm();
  await renderRules();
});
