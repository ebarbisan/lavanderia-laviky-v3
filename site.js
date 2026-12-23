const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('[data-category]')];
const status = document.querySelector('#filter-status');

// Cache de referências para performance
const refs = { filters, cards, status };

// Debounce para evitar execuções desnecessárias
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => { clearTimeout(timeout); func(...args); };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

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

// Debounce no resize para reflow responsivo
window.addEventListener('resize', debounce(() => {
  // Verificar reduced-motion em tempo real
  checkReducedMotion();
}, 250));

function checkReducedMotion() {
  if ('matchMedia' in window) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      // Desativar animações IntersectionObserver
      document.querySelectorAll('[data-laviky-reveal]').forEach((element) => {
        element.style.transition = 'none';
        element.style.opacity = '1';
        element.style.transform = 'none';
      });
    }
  }
}

// Verificar no carregamento inicial
checkReducedMotion();
