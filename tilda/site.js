// Shared by the T123 blocks. Native Tilda forms stay outside the embedded pages.
(() => {
  'use strict';
  const source = 'https://miromanof.github.io';
  const root = source + '/taiga-site-preview/';
  const routes = {
    home: '/', menu: '/new-menu', booking: '/new-booking', about: '/new-about',
    tourists: '/new-tourists', guides: '/new-guides', contacts: '/new-contacts',
    work: '/new-work', 'legal/privacy': '/new-privacy', 'legal/consent': '/new-consent',
    'legal/cookies': '/new-cookies', 'legal/details': '/new-details',
    'legal/gift-certificates': '/new-gift-certificates'
  };
  const hashes = { home: '#site-start', about: '#souvenir-shop' };
  function start() {
    const node = document.getElementById('taiga');
    const current = node?.dataset.page;
    if (!Object.hasOwn(routes, current) || node.querySelector('iframe')) return;
    if (current === 'work') {
      renderTaigaWork();
      const reveal = () => document.body.classList.add('taiga-ready');
      setTimeout(reveal, 1500);
      requestAnimationFrame(() => document.fonts ? document.fonts.ready.then(reveal, reveal) : reveal());
      return;
    }
    const url = new URL(root + (current === 'home' ? '' : current + '/'));
    url.searchParams.set('embed', 'taiga');
    url.searchParams.set('v', '__RELEASE__');
    if (hashes[current] === location.hash) url.hash = location.hash;
    const frame = document.createElement('iframe');
    frame.title = node.textContent.trim() || document.title;
    frame.allow = 'autoplay; fullscreen';
    frame.referrerPolicy = 'origin';
    frame.style.cssText = 'display:block;border:0;width:100%;height:100%;background:#0b1510;opacity:0';
    const reveal = () => { frame.style.opacity = '1'; };
    setTimeout(reveal, 2000);
    const send = () => frame.contentWindow?.postMessage({ type:'taiga:routes', routes }, source);
    window.addEventListener('message', event => {
      if (event.origin !== source || event.source !== frame.contentWindow) return;
      const {type, route, hash} = event.data || {};
      if (type === 'taiga:ready') return send();
      if (type === 'taiga:paint') return reveal();
      if (type !== 'taiga:navigate' || typeof route !== 'string' || !Object.hasOwn(routes, route)) return;
      location.assign(routes[route] + (hash && hashes[route] === hash ? hash : ''));
    });
    frame.addEventListener('load', send);
    // Keep ScrollHero, fixed navigation, and the radio in one scrolling viewport.
    document.documentElement.style.overflow = 'hidden';
    document.body.style.cssText += ';margin:0;overflow:hidden;background:#0b1510';
    node.style.cssText = 'position:fixed;inset:0;z-index:10000;height:100vh;height:100dvh;background:#0b1510';
    document.body.appendChild(node);
    frame.src = url.href;
    node.replaceChildren(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();

