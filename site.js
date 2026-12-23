const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('[data-category]')];
const status = document.querySelector('#filter-status');

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  let visible = 0;
  for (const card of cards) {
    card.hidden = selected.dataset.filter !== 'all' && card.dataset.category !== selected.dataset.filter;
    if (!card.hidden) visible += 1;
  }

  status.textContent = visible === 1 ? '1 serviço exibido.' : `${visible} serviços exibidos.`;
});


// Movimento decorativo: o conteúdo já está visível sem JavaScript.
if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionObserver;
  function configureMotion() {
    motionObserver?.disconnect();
    if (reduceMotion.matches) return;
    motionObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reduceMotion.matches || entry.target.dataset.motionPlayed === 'true') continue;
        entry.target.dataset.motionPlayed = 'true';
        const animation = entry.target.animate(
          [{ transform: 'translateY(9px)', opacity: .94 }, { transform: 'translateY(0)', opacity: 1 }],
          { duration: 280, easing: 'ease-out' }
        );
        const stop = () => { if (reduceMotion.matches) animation.cancel(); };
        reduceMotion.addEventListener('change', stop);
        const cleanup = () => reduceMotion.removeEventListener('change', stop);
        animation.addEventListener('finish', cleanup, { once: true });
        animation.addEventListener('cancel', cleanup, { once: true });
      }
    }, { threshold: .15 });
    document.querySelectorAll('[data-laviky-reveal]').forEach((element) => motionObserver.observe(element));
  }
  if ('addEventListener' in reduceMotion) {
    reduceMotion.addEventListener('change', configureMotion);
    configureMotion();
  }
}
