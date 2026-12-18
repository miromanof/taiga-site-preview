// On wide screens all three cards fit. Switch the featured dish there.
// On narrow screens preserve the existing scroll buttons, touch and snap.
;(() => {
  if (window.parent === window || new URLSearchParams(location.search).get('embed') !== 'taiga') return;
  window.addEventListener('load', () => {
    const track = document.querySelector('.dish-carousel-track');
    const controls = track?.parentElement.querySelector('.dish-carousel-controls');
    if (!controls) return;
    const [prev, next] = controls.querySelectorAll('button');
    const cards = [...track.querySelectorAll('.carousel-dish')];
    if (!prev || !next || cards.length < 2) return;
    let active = 0;
    const fits = () => track.scrollWidth <= track.clientWidth + 1;
    function update() {
      const wide = fits();
      if (!wide) active = 0;
      cards.forEach((card, index) => {
        card.style.order = wide ? String((index - active + cards.length) % cards.length) : '';
        card.classList.toggle('carousel-feature', index === active);
      });
      prev.disabled = wide ? active === 0 : track.scrollLeft < 2;
      next.disabled = wide ? active === cards.length - 1 : track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    }
    function move(event, step) {
      if (!fits()) return;
      event.preventDefault();
      event.stopPropagation();
      active = Math.max(0, Math.min(cards.length - 1, active + step));
      update();
    }
    prev.addEventListener('click', event => move(event, -1), true);
    next.addEventListener('click', event => move(event, 1), true);
    track.addEventListener('keydown', event => {
      if (event.target !== track) return;
      if (event.key === 'ArrowLeft') move(event, -1);
      if (event.key === 'ArrowRight') move(event, 1);
    }, true);
    update();
    new ResizeObserver(update).observe(track);
  }, {once: true});
})();

