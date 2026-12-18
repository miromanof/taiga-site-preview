;(() => {
  'use strict';
  if (window.parent === window || new URLSearchParams(location.search).get('embed') !== 'taiga') return;

  const allowed = new Set([
    'https://taiga-wild.ru', 'https://www.taiga-wild.ru',
    'http://taiga-wild.ru', 'http://www.taiga-wild.ru',
    'https://project16934836.tilda.ws',
    'http://localhost:4173', 'http://127.0.0.1:4173'
  ]);
  const routes = new Set([
    'home', 'menu', 'booking', 'about', 'tourists', 'guides', 'contacts', 'work',
    'legal/privacy', 'legal/consent', 'legal/cookies', 'legal/details', 'legal/gift-certificates'
  ]);
  const host = window.parent;
  const destinations = new Map();
  const managed = new WeakMap();
  let origin = '';
  if (document.referrer) {
    try { origin = new URL(document.referrer).origin; } catch { return; }
    // The site's release check uses location.replace when an older loader is
    // cached. Its referrer is then the previous document inside this frame.
    // Rediscover the parent via the same verified handshake as a blank referrer.
    if (origin === location.origin) origin = '';
    else if (!allowed.has(origin)) return;
  }

  // Use native links for middle-click, keyboard modifiers, long-press and copy link.
  function prepare(a) {
    const raw = a.getAttribute('href');
    if (!raw || raw.startsWith('#') || a.hasAttribute('download')) return;
    let entry = managed.get(a);
    if (!entry || raw !== entry.href) {
      let u;
      try { u = new URL(raw, location.href); } catch { return; }
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return;
      const path = u.pathname.replace(/\/$/, '') || '/';
      if (u.origin !== location.origin || !/^\/taiga-site-preview(?:\/|$)/.test(path)) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        return;
      }
      const route = path.slice('/taiga-site-preview/'.length) || 'home';
      if (!routes.has(route) || u.searchParams.has('audience')) return;
      if (u.hash && path === location.pathname.replace(/\/$/, '')) {
        a.setAttribute('href', u.hash);
        return;
      }
      const hash = (route === 'home' && u.hash === '#site-start') ||
        (route === 'about' && u.hash === '#souvenir-shop') ? u.hash : '';
      entry = { route, hash, newTab: a.target === '_blank' };
      managed.set(a, entry);
    }
    const slug = entry.route.split('/').pop();
    const fallback = (origin || 'https://taiga-wild.ru') + (slug === 'home' ? '/' : '/new-' + slug);
    entry.href = (destinations.get(entry.route) || fallback) + entry.hash;
    if (raw !== entry.href) a.href = entry.href;
    a.target = entry.newTab ? '_blank' : '_top';
    if (entry.newTab) a.rel = 'noopener noreferrer';
    return entry;
  }

  function refresh() {
    document.querySelectorAll('a[href]').forEach(prepare);
  }
  let painted = false;
  // Keep the reservation link from widening the home and legal page grids.
  if (document.head) {
    const sheet = document.createElement('style');
    sheet.textContent = `@media(min-width:1001px){
      body .header.header-balanced nav.desktop-nav.header-nav-left{grid-template-columns:minmax(0,1fr) minmax(0,1.6fr) minmax(0,1fr)!important;gap:16px}
      body .header.header-balanced .header-nav-left a.header-book{width:100%!important;min-width:0!important;padding-inline:0!important}
    }`;
    document.head.appendChild(sheet);
  }
  function showContent() {
    if (painted && origin) host.postMessage({type:'taiga:paint'}, origin);
  }
  // Wait for the text to have its final metrics before revealing the page.
  document.addEventListener?.('DOMContentLoaded', () => {
    requestAnimationFrame(async () => {
      if (document.fonts) await document.fonts.ready;
      painted = true;
      showContent();
    });
  }, {once: true});
  window.addEventListener('message', event => {
    if (event.source !== host || !allowed.has(event.origin) || (origin && origin !== event.origin)) return;
    if (event.data?.type !== 'taiga:routes' || !event.data.routes) return;
    origin = event.origin;
    showContent();
    for (const route of routes) {
      const value = event.data.routes[route];
      if (typeof value !== 'string') continue;
      let url;
      try { url = new URL(value, origin); } catch { continue; }
      if (url.origin !== origin || url.username || url.password || !/^\/[a-zA-Z0-9_./-]*$/.test(url.pathname)) continue;
      destinations.set(route, origin + url.pathname);
    }
    if (document.readyState === 'complete') refresh();
  });
  if (origin) host.postMessage({ type: 'taiga:ready' }, origin);
  if (document.readyState === 'complete') refresh();
  else window.addEventListener('load', refresh, { once: true });

  function routeEvent(event) {
    const a = event.target.closest?.('a[href]');
    if (!a || event.defaultPrevented) return;
    const link = prepare(a);
    if (!link || (event.type !== 'click' && event.type !== 'auxclick')) return;
    if (event.button > 1) return;
    // Keep Next's client router from loading the old route inside the frame.
    event.stopPropagation();
    if (event.button === 1 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.newTab) return;
    if (!origin || !destinations.has(link.route)) return; // Real target=_top fallback.
    event.preventDefault();
    host.postMessage({ type: 'taiga:navigate', route: link.route, hash: link.hash, newTab: false }, origin);
  }
  for (const type of ['pointerdown', 'contextmenu', 'focusin', 'click', 'auxclick']) {
    window.addEventListener(type, routeEvent, true);
  }
})();

