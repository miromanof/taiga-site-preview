function renderTaigaWork() {
  const mount = document.getElementById('taiga');
  if (!mount || mount.querySelector('.tw-header')) return;

  const assets = 'https://miromanof.github.io/taiga-site-preview/assets/';
  const recordSelector = '.t-rec, [data-record-type]';
  const records = mount.closest('#allrecords') || document.body;
  const top = mount.closest(recordSelector) || mount;
  const links = [
    ['menu', 'Меню'], ['booking', 'Забронировать'], ['about', 'Лавка'],
    ['tourists', 'Туристам'], ['guides', 'Гидам'], ['contacts', 'Контакты'], ['work', 'Работа']
  ];
  const legal = [
    ['privacy', 'Политика обработки персональных данных'],
    ['consent', 'Согласие на обработку данных'],
    ['cookies', 'Cookie и технические данные'],
    ['details', 'Реквизиты'],
    ['gift-certificates', 'Правила использования подарочных сертификатов']
  ];
  const nav = items => items.map(([route, text]) =>
    `<a href="/new-${route}"${route === 'work' ? ' aria-current="page"' : ''}>${text}</a>`
  ).join('');
  const logo = hash => `<a class="tw-logo" href="/${hash}" aria-label="Тайга, главная"><img width="125" height="55" src="${assets}brand/logo-green.svg" alt="Тайга. Дико вкусно"></a>`;

  const style = document.createElement('style');
  style.textContent = `
@font-face{font-family:TwHibiny;src:url("${assets}fonts/hibiny-thin.ttf") format("truetype");font-weight:100;font-display:block}
@font-face{font-family:TwCondensed;src:url("${assets}fonts/RobotoCondensed.ttf") format("truetype");font-weight:100 900;font-display:block}
body.tw-page{--tw-gold:#edcc94;--tw-bg:#0b1510;--tw-pad:48px;--tw-font:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;position:relative;isolation:isolate;min-height:100vh;margin:0;background:var(--tw-bg)!important}
.tw-page::before{content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;background:#050e08;-webkit-mask:url("${assets}atmosphere/kp-original-1.webp") center bottom/min(100%,1400px) auto no-repeat;mask:url("${assets}atmosphere/kp-original-1.webp") center bottom/min(100%,1400px) auto no-repeat}
.tw-page #allrecords{background-color:transparent!important}
.tw-page :is(.tw-top,.tw-form-block){background:transparent!important;padding:0!important}
.tw-page :is(#taiga,.tw-footer,.tw-form-block){color:#fff;font:400 16px/1.6 var(--tw-font)}
.tw-page :is(#taiga,.tw-footer) *{box-sizing:border-box}
.tw-page :is(#taiga,.tw-footer) a{color:inherit!important;text-decoration:none!important}
.tw-page :is(#taiga,.tw-footer) a:hover{color:var(--tw-gold)!important}
.tw-page :is(#taiga,.tw-footer,.tw-form-block) :focus-visible{outline:2px solid var(--tw-gold);outline-offset:3px}
.tw-page .tw-header{position:fixed;inset:0 4.5% auto;height:96px;z-index:500;isolation:isolate;display:grid;grid-template-columns:minmax(0,440px) 125px minmax(0,440px);gap:clamp(20px,3vw,44px);justify-content:center;align-items:center;font:400 13.333px/1.5 TwCondensed,sans-serif;text-transform:uppercase;letter-spacing:.1em}
.tw-header::before{content:"";position:absolute;inset:0 -5vw -125px;z-index:-1;pointer-events:none;background:linear-gradient(180deg,#07110ee6,#07110ec2 22%,#07110e85 43%,#07110e40 65%,#07110e15 83%,#07110e00)}
.tw-header>nav{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr) minmax(0,1fr);align-items:center;gap:16px;text-align:center}
.tw-header>nav:last-of-type{grid-template-columns:repeat(4,minmax(0,1fr))}
.tw-page .tw-logo{display:block;width:125px;margin:auto}
.tw-page .tw-logo img{display:block;width:100%;height:auto;filter:brightness(0) invert(1)}
.tw-header .tw-logo{grid-column:2;grid-row:1}
.tw-page .tw-menu,.tw-page .tw-actions{display:none}
.tw-page .tw-intro,.tw-page .tw-footer-inner,.tw-page .tw-form-block .t-container{box-sizing:border-box;width:100%;max-width:1376px;margin:0 auto;padding-inline:var(--tw-pad)}
.tw-page .tw-intro{padding-block:184px 28px}
.tw-page #taiga .tw-intro h1{margin:0 0 24px;color:var(--tw-gold);font:100 clamp(40px,5vw,64px)/1.1 TwHibiny,Georgia,serif;letter-spacing:-.04em;font-synthesis:none}
.tw-page #taiga .tw-intro p{max-width:650px;margin:0;color:#fff;font:400 16px/1.6 var(--tw-font)}
.tw-page .tw-form-block .t-col{box-sizing:border-box;float:none;width:100%;max-width:640px;margin:0;padding:0}
.tw-page .tw-form-block .t-form{box-sizing:border-box;width:100%;max-width:640px;margin:0;padding:clamp(20px,4vw,40px);border:1px solid #ffffff30;border-radius:16px}
.tw-page .tw-form-block :is(.t-title,.t-descr,.t-input-title,.t-input-subtitle,.t-checkbox__labeltext,.t-checkbox__control,.t-input-phonemask__select-code,.t-form__bottom-text,.t-form__bottomtext){font-family:var(--tw-font)!important;color:#fff!important}
.tw-page .tw-form-block :is(.t-input-title,.t-input-subtitle,.t-checkbox__labeltext,.t-form__bottom-text,.t-form__bottomtext){font-size:14px!important;line-height:1.55!important}
.tw-page .tw-form-block a{color:var(--tw-gold)!important;text-decoration:underline!important}
.tw-page .tw-form-block .t-form .t-input{font-family:var(--tw-font);color:#fff!important;background:#12241b!important;border:1px solid #ffffff40!important;border-radius:8px!important;font-size:16px!important;color-scheme:dark}
.tw-page #allrecords .tw-form-block .t-form :is(.t-input-title,.t-input-subtitle,.t-checkbox__control,.t-input,.t-input-phonemask__select-code){font-weight:400!important;letter-spacing:normal!important}
.tw-page #allrecords .tw-form-block .t-form .t-input::placeholder{color:#d4ded7!important;opacity:.85!important}
.tw-page #allrecords .tw-form-block .t-form .t-input-subtitle{opacity:.85!important}
.tw-page #allrecords .tw-form-block .t-form .t-submit .t-btnflex__text{letter-spacing:inherit!important}
.tw-page .tw-form-block .t-form .t-input-phonemask__wrap .t-input-phonemask{background:transparent!important;border:0!important}
.tw-page .tw-form-block .t-submit .t-btnflex__text{color:inherit!important;font:inherit!important}
.tw-page .tw-form-block .t-form .t-submit:not(:hover) .t-btnflex__bg{background:transparent!important}
.tw-page .tw-form-block .t-checkbox__indicator{border-color:var(--tw-gold)!important}
.tw-page .tw-form-block .t-checkbox__indicator::after{border-color:var(--tw-gold)!important}
.tw-page #allrecords .tw-form-block .t-form .t-submit{min-height:44px;box-sizing:border-box;background:transparent!important;border:2px solid #edcc94a6!important;border-radius:999px!important;color:var(--tw-gold)!important;text-transform:uppercase;font:500 12px/1.3 TwCondensed,sans-serif!important;letter-spacing:.14em}
.tw-page #allrecords .tw-form-block .t-form .t-submit:hover{background:#edcc941a!important}
.tw-page #allrecords .tw-form-block .t-form .t-submit{padding:10px 22px;height:auto;min-width:0;max-width:100%}
.tw-page #allrecords .tw-form-block .t-form__successbox{background:#234e37;color:white}
.tw-page #allrecords .tw-form-block .t-form__errorbox-wrapper{background:#7c2d2b;color:white}
.tw-page .tw-form-block .t-form :is(.js-error-control-box .t-input,.t-input[aria-invalid=true]){border-color:#ffb8b8!important}
.tw-page .tw-form-block .t-input-error{color:#ffb8b8!important}
.tw-page .tw-footer-inner{display:flex;align-items:flex-start;flex-wrap:wrap;gap:36px;padding-block:72px 56px;font-size:11px}
.tw-page .tw-footer-inner .tw-logo{margin:0}
.tw-footer .tw-nav,.tw-footer .tw-legal{display:grid;grid-template-rows:repeat(2,auto);grid-auto-flow:column;gap:10px 24px;font-size:13px}
.tw-footer .tw-legal{grid-template-rows:repeat(3,auto);font-size:11px}
.tw-page .tw-footer .tw-legal a{text-decoration:underline!important;text-underline-offset:4px}
.tw-footer address{display:grid;gap:10px;font-style:normal}
@media(max-width:1100px){
  body.tw-page{--tw-pad:24px}
  .tw-page .tw-intro{padding-top:168px}
}
@media(max-width:1000px){
  .tw-page .tw-header{grid-template-columns:1fr 125px 1fr;gap:12px}
  .tw-header>nav{display:none}
  .tw-page .tw-menu{display:block;grid-column:3;grid-row:1;justify-self:end}
  .tw-menu summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:flex-end;min-height:44px;min-width:44px}
  .tw-menu summary::-webkit-details-marker{display:none}
  .tw-menu nav{position:absolute;top:100%;right:0;width:min(300px,100%);box-sizing:border-box;max-height:calc(100dvh - 180px);overflow:auto;background:var(--tw-bg);padding:10px 24px;border:1px solid #ffffff30;border-radius:16px}
  .tw-menu nav a{display:block;padding:12px 0}
}
@media(max-width:767px){
  body.tw-page{--tw-pad:20px}
  .tw-page::before{-webkit-mask-size:760px auto;mask-size:760px auto}
  .tw-page .tw-header{height:80px;left:20px;right:20px}
  .tw-page .tw-intro{padding-top:138px}
  .tw-page .tw-footer-inner{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 12px;padding-block:40px calc(96px + env(safe-area-inset-bottom))}
  .tw-page .tw-footer-inner .tw-logo{grid-column:1/-1;margin:auto}
  .tw-footer .tw-nav{gap:6px;grid-auto-flow:row;grid-template-rows:none}
  .tw-footer address{gap:4px}
  .tw-footer .tw-legal{grid-column:1/-1;display:flex;flex-wrap:wrap;justify-content:center;gap:8px 16px;text-align:center}
  .tw-page .tw-actions{display:grid;grid-template-columns:1fr 1.5fr;gap:10px;padding:10px 16px max(10px,env(safe-area-inset-bottom));position:fixed;inset:auto 0 0;z-index:490;background:var(--tw-bg);border-top:1px solid #ffffff30;color:var(--tw-gold);font-size:14px}
  .tw-page .tw-actions a{display:grid;place-items:center;min-height:44px;border:2px solid #edcc94a6;border-radius:999px}
  .tw-page .tw-form-block :is(input,textarea){scroll-margin-block:96px}
  .tw-page:has(input:focus,textarea:focus,select:focus) .tw-actions{display:none}
}`;
  document.head.appendChild(style);
  document.body.classList.add('tw-page');
  top.classList.add('tw-top');
  mount.innerHTML = `
    <header class="tw-header">
      <nav aria-label="Разделы кафе">${nav(links.slice(0,3))}</nav>
      ${logo('#site-start')}
      <nav aria-label="Информация о кафе">${nav(links.slice(3))}</nav>
      <details class="tw-menu">
        <summary aria-label="Меню сайта"><svg width="28" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true"><path d="M1 6h26M1 16h26" stroke="currentColor"/></svg></summary>
        <nav aria-label="Мобильная навигация">${nav(links)}</nav>
      </details>
    </header>
    <div class="tw-intro">
      <h1>Хочу работать в&nbsp;«Тайге»</h1>
      <p>Оставь контакты и&nbsp;расскажи, чем хочешь заниматься. Кафе находится в&nbsp;Иркутске.</p>
    </div>`;
  const menu = mount.querySelector('.tw-menu');
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  const footer = document.createElement('footer');
  footer.className = 'tw-footer';
  footer.innerHTML = `
    <div class="tw-footer-inner">
      ${logo('')}
      <nav class="tw-nav" aria-label="Навигация в подвале">${nav([links[0],links[2],links[3],links[4]])}</nav>
      <address>
        Иркутск, ул. Красноармейская,&nbsp;18
        <span><a href="tel:+73952202080">+7 (3952) 20-20-80</a><br><a href="tel:+79915420132">+7 (991) 542-01-32</a></span>
        <a href="mailto:taigairk@mail.ru">taigairk@mail.ru</a>
      </address>
      <nav class="tw-legal" aria-label="Правовая информация">${nav(legal)}</nav>
    </div>
    <nav class="tw-actions" aria-label="Быстрые действия">${nav(links.slice(0,2))}</nav>`;

  // Tilda owns all form fields, validation, notifications and submission.
  function placeFooter() {
    const form = Array.from(records.querySelectorAll('.t-form')).find(node =>
      (top.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) &&
      !top.contains(node) && !node.closest('.t-popup')
    );
    if (!form) return false;
    const block = form.closest(recordSelector) || (form.parentElement === records ? form : form.parentElement);
    block.classList.add('tw-form-block');
    block.after(footer);
    return true;
  }
  if (!placeFooter()) {
    records.appendChild(footer);
    const observer = new MutationObserver(() => {
      if (placeFooter()) observer.disconnect();
    });
    observer.observe(records, {childList:true, subtree:true});
    setTimeout(() => observer.disconnect(), 30000);
  }
}

