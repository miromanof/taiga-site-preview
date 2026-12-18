// Called after the existing Pages export has been prepared and versioned.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const release = fs.readFileSync('site/version.txt', 'utf8').trim();
if (!/^\d+$/.test(release)) throw Error('Invalid release');
const loader = read('site.js').replace('__RELEASE__', release);
const work = read('work.js');
const bridge = read('bridge.js');
if (/<\/script/i.test(bridge)) throw Error('Invalid inline script');
fs.mkdirSync('site/tilda', {recursive: true});
fs.writeFileSync('site/tilda/site.js', '(() => {\n' + work + '\n' + loader + '\n})();\n');
const pages = ['', 'menu', 'booking', 'about', 'tourists', 'guides', 'contacts',
  'legal/privacy', 'legal/consent', 'legal/cookies', 'legal/details', 'legal/gift-certificates'];
for (const page of pages) {
  const file = path.join('site', page, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('</head>')) throw Error('Missing header in ' + file);
  const scripts = page ? bridge : bridge + '\n' + read('carousel.js');
  fs.writeFileSync(file, html.replace('</head>', () => '<script>' + scripts + '</script></head>'));
}


// The exported homepage includes an editorial note after the cookie notice.
const chunks = 'site/_next/static/chunks/app';
const note = /,\(0,\w+\.jsx\)\("small",\{children:"Эта плашка не заменяет отдельное согласие на отправку персональных данных\."\}\)/g;
if (fs.existsSync(chunks)) {
  for (const name of fs.readdirSync(chunks, { recursive: true })) {
    if (!name.endsWith('.js')) continue;
    const file = path.join(chunks, name);
    const original = fs.readFileSync(file, 'utf8');
    const updated = original.replace(note, '');
    if (updated.includes('Эта плашка не заменяет')) throw Error('Unexpected privacy notice in ' + name);
    if (updated !== original) fs.writeFileSync(file, updated);
  }
}
