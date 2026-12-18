'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { Script } = require('node:vm');
const script = new Script(readFileSync(join(__dirname, 'bridge.js'), 'utf8'));
const prefix = 'https://miromanof.github.io/taiga-site-preview/';
const parentOrigin = 'https://taiga-wild.ru';
function anchor(href, target = '') {
  return {
    href,
    target,
    closest() { return this; },
    getAttribute(key) { return this[key]; },
    hasAttribute(key) { return key in this; },
    setAttribute(key, value) { this[key] = value; }
  };
}
function fixture({ referrer = parentOrigin + '/new', route = 'menu/', query = '?embed=taiga&v=1', top = false, links = [] } = {}) {
  const messages = [];
  const events = {};
  const host = { postMessage(data, origin) { messages.push({ ...data, origin }); } };
  const window = { addEventListener(type, fn) { events[type] = fn; } };
  window.parent = top ? window : host;
  const document = { readyState: 'loading', referrer, querySelectorAll() { return links; } };
  script.runInNewContext({ location: new URL(prefix + route + query), window, document, URL, URLSearchParams });
  return {
    messages,
    events,
    load() { document.readyState = 'complete'; events.load?.(); },
    handshake(routes, origin = parentOrigin, source = host) {
      events.message?.({ source, origin, data: { type: 'taiga:routes', routes } });
    },
    click(target, extra) {
      const event = {
        target, button: 0, type: 'click', defaultPrevented: false,
        preventDefault() { this.defaultPrevented = true; },
        stopPropagation() { this.stop = true; }, ...extra
      };
      events[event.type]?.(event);
      return event;
    }
  };
}

test('ordinary Pages visits and untrusted embedding pages remain unchanged', () => {
  for (const options of [{ top: true }, { query: '?v=3' }, { referrer: 'https://taiga-wild.ru.other.test/new' }]) {
    const env = fixture(options);
    assert.deepEqual(env.messages, []);
    assert.deepEqual(env.events, {});
  }
});
test('all Tilda destinations use the handshake, no version or form fields forwarded', () => {
  const names = ['home','menu','about','booking','contacts','guides','tourists','work','legal/privacy','legal/consent','legal/cookies','legal/details','legal/gift-certificates'];
  const routes = Object.fromEntries(names.map(name => [name, '/new-' + name.split('/').pop()]));
  const env = fixture({route:'test/'});
  assert.deepEqual(env.messages.pop(), { type: 'taiga:ready', origin: parentOrigin });
  env.handshake(routes);
  env.load();
  for (const name of names) {
    const hash = name === 'home' ? '#site-start' : name === 'about' ? '#souvenir-shop' : '';
    const link = anchor(prefix + (name === 'home' ? '' : name + '/') + '?docs=2026&v=3&name=test' + (hash || '#other'));
    const event = env.click(link);
    assert(event.defaultPrevented && event.stop);
    assert.equal(link.href, parentOrigin + routes[name] + hash);
    assert.deepEqual(env.messages.pop(), { type:'taiga:navigate', route:name, hash, newTab:false, origin:parentOrigin });
  }
});
test('empty referrer uses load handshake, wrong senders and unsafe destinations rejected', () => {
  const work = anchor('/taiga-site-preview/work/?v=123');
  const env = fixture({ referrer: '', links:[work] });
  env.load();
  assert.equal(work.href, parentOrigin + '/new-work');
  assert.equal(work.target, '_top');
  assert(!env.click(work).defaultPrevented);
  env.handshake({ work:'/other' }, parentOrigin, {});
  env.handshake({ work:'/malicious' }, 'https://evil.invalid');
  assert.equal(work.href, parentOrigin + '/new-work');
  const tilda = 'https://project16934836.tilda.ws';
  env.handshake({ work:'https://evil.invalid/log' }, tilda);
  assert.equal(work.href, tilda + '/new-work');
  env.handshake({ work:'/my-work' }, tilda);
  assert.equal(work.href, tilda + '/my-work');
  assert(env.click(work).defaultPrevented);
  assert.equal(env.messages.at(-1).origin, tilda);
});
test('a cached release that refreshes in the frame still reaches the native work form', () => {
  const work = anchor('/taiga-site-preview/work/?v=2');
  const env = fixture({referrer:prefix+'menu/?embed=taiga&v=1',query:'?embed=taiga&v=2',links:[work]});
  env.load();
  env.handshake({work:'/untrusted'},new URL(prefix).origin);
  assert.equal(env.messages.length,0);
  env.handshake({work:'/new-work'});
  assert(env.click(work).defaultPrevented);
  assert.equal(work.href,parentOrigin+'/new-work');
  assert.equal(env.messages.pop().route,'work');
});
test('new tabs and middle clicks keep native gestures, Enter routes normally', () => {
  const work = anchor('/taiga-site-preview/work');
  const env = fixture({links:[work]});
  env.handshake({ work: '/new-work' });
  env.load();
  env.messages.length = 0;
  for (const extra of [{ctrlKey:true},{metaKey:true},{shiftKey:true},{type:'auxclick',button:1},{type:'contextmenu'}]) {
    assert(!env.click(work,extra).defaultPrevented);
  }
  const tab = anchor('/taiga-site-preview/work','_blank');
  assert(!env.click(tab).defaultPrevented);
  assert.equal(tab.href,parentOrigin + '/new-work');
  assert.equal(tab.target,'_blank');
  assert.equal(tab.rel,'noopener noreferrer');
  assert.equal(env.messages.length,0);
  assert(env.click(work,{ detail:0 }).defaultPrevented);
  assert.equal(env.messages.pop().route,'work');
});
test('iiko and commercial proposal open outside frame, local anchors and contact links unchanged', () => {
  const env = fixture({route:''});
  env.load();
  for (const href of ['https://m1.iiko.cards/L/093183','https://miromanof.github.io/taiga-kp-2027/']) {
    const link = anchor(href);
    assert(!env.click(link).defaultPrevented);
    assert.equal(link.target,'_blank');
    assert.equal(link.rel,'noopener noreferrer');
  }
  for (const href of ['mailto:taigairk@mail.ru','tel:+73952202080','#page-content','/taiga-site-preview/booking/?audience=tourist']) {
    const link = anchor(href);
    assert(!env.click(link).defaultPrevented);
    assert.equal(link.href,href);
    assert.equal(link.target,'');
  }
  const logo = anchor('/taiga-site-preview/?v=3#site-start');
  assert(!env.click(logo).defaultPrevented);
  assert.equal(logo.href,'#site-start');
});

