// Quire theme behaviour. A module runs once per full load; every handler is delegated on document,
// so Turbo visits never bind twice and nothing needs undoing except open menus (turbo:before-cache).
const KEY = 'quire-theme';
const root = document.documentElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

function currentScheme() {
  return root.dataset.theme || (darkQuery.matches ? 'dark' : 'light');
}

function syncSchemeButtons() {
  const dark = currentScheme() === 'dark';
  document.querySelectorAll('[data-quire-scheme]').forEach((b) => b.setAttribute('aria-pressed', String(dark)));
}

function setMenu(nav, open) {
  if (!nav) return;
  nav.classList.toggle('is-open', open);
  const btn = document.querySelector('[data-quire-menu]');
  if (btn) {
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.q-icon-open')?.toggleAttribute('hidden', open);
    btn.querySelector('.q-icon-close')?.toggleAttribute('hidden', !open);
  }
}

document.addEventListener('click', (e) => {
  const scheme = e.target.closest('[data-quire-scheme]');
  if (scheme) {
    const next = currentScheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem(KEY, next); } catch (err) { /* not saved; still switched for this page */ }
    syncSchemeButtons();
    return;
  }
  const menu = e.target.closest('[data-quire-menu]');
  if (menu) {
    const nav = document.getElementById(menu.getAttribute('aria-controls'));
    setMenu(nav, !nav.classList.contains('is-open'));
    return;
  }
  const open = document.querySelector('.q-nav.is-open');
  if (open && !e.target.closest('.q-nav')) setMenu(open, false);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector('.q-nav.is-open');
  if (open) {
    setMenu(open, false);
    document.querySelector('[data-quire-menu]')?.focus();
  }
});

// Forms Quire didn't write (checkouts, contact forms, plugin forms) post the normal way; ours opt in with
// data-turbo="true" on the form itself (a wrapper in post content can't opt a plugin form in). Capture phase runs before Turbo decides (in the bubble phase), so this works for forms added later too.
document.addEventListener('submit', (e) => {
  const f = e.target;
  if (f instanceof HTMLFormElement && f.getAttribute('data-turbo') !== 'true') f.setAttribute('data-turbo', 'false');
}, true);

// Live search: submit the search form (it targets a Turbo frame) a moment after typing stops.
let searchTimer = 0;
document.addEventListener('input', (e) => {
  const input = e.target.closest('[data-quire-live-search]');
  if (!input || !input.form) return;
  clearTimeout(searchTimer);
  const len = input.value.trim().length;
  if (len === 1) return;
  searchTimer = setTimeout(() => input.form.requestSubmit(), 350);
});

// The results frame is replaced on each search; copy its count into the page's live region so it is announced.
document.addEventListener('turbo:frame-load', (e) => {
  if (e.target.id !== 'quire-results') return;
  const src = e.target.querySelector('[data-quire-search-status]');
  const out = document.getElementById('q-search-status');
  if (src && out) out.textContent = src.textContent.trim();
});

darkQuery.addEventListener('change', syncSchemeButtons);
document.addEventListener('turbo:load', syncSchemeButtons);
document.addEventListener('DOMContentLoaded', syncSchemeButtons);
document.addEventListener('turbo:before-cache', () => {
  clearTimeout(searchTimer);
  document.querySelectorAll('.q-nav.is-open').forEach((n) => setMenu(n, false));
});

// A frame answer without the matching frame (plugin page, error page): show that page in full.
document.addEventListener('turbo:frame-missing', (e) => {
  e.preventDefault();
  e.detail.visit(e.detail.response);
});

// A Turbo fetch that fails (network, blocked) would leave the visitor on the old page: load it normally instead.
// Hover prefetches (X-Sec-Purpose) are skipped, so a failed prefetch never navigates.
document.addEventListener('turbo:fetch-request-error', (e) => {
  const req = e.detail && e.detail.request;
  if (!req || String(req.method).toLowerCase() !== 'get') return;
  const h = req.headers || (req.fetchOptions && req.fetchOptions.headers) || {};
  if (h['X-Sec-Purpose'] === 'prefetch') return;
  // Same origin only: a javascript: or cross-site frame src must never become a navigation.
  let u;
  try { u = new URL(String(req.url), location.href); } catch (err) { return; }
  if (u.origin !== location.origin) return;
  location.href = u.href;
});

// Admin and sign-in screens always load in full, never through Turbo Drive.
// Hover prefetch is skipped for them too: a signed sign-out link must never run on hover.
const FULL_LOAD = /^\/(rp-admin|wp-admin|rp-login|wp-login)|[?&]action=logout/i;
function needsFullLoad(href) {
  try { const u = new URL(href, location.href); return FULL_LOAD.test(u.pathname + u.search); } catch (err) { return false; }
}
document.addEventListener('turbo:click', (e) => {
  if (!needsFullLoad(e.detail.url)) return;
  e.preventDefault();
  location.href = new URL(e.detail.url, location.href).href;
});
document.addEventListener('turbo:before-prefetch', (e) => {
  const a = e.target.closest && e.target.closest('a[href]');
  if (a && needsFullLoad(a.href)) e.preventDefault();
});
