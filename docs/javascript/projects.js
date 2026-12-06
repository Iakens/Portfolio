function initProjectCards() {
  const cards = document.querySelectorAll('.project-card');

  const updateCardAlignment = (card) => {
    const icon = card.querySelector('.project-icon');
    const body = card.querySelector('.project-body');
    if (!icon || !body) return;

    if (card.classList.contains('is-expanded')) {
      icon.style.transform = 'translateY(0px)';
      body.style.transform = 'translateY(0px)';
      return;
    }

    const styles = getComputedStyle(card);
    const padTop = parseFloat(styles.paddingTop);
    const padBottom = parseFloat(styles.paddingBottom);
    const borderTop = parseFloat(styles.borderTopWidth);
    const borderBottom = parseFloat(styles.borderBottomWidth);

    // Utilise la hauteur minimale cible (86px desktop / 82px mobile) au lieu de clientHeight en cours de transition
    const collapsedHeight = parseFloat(styles.minHeight) || 86;
    const innerHeight = collapsedHeight - padTop - padBottom - borderTop - borderBottom;

    const iconOffset = Math.max(0, (innerHeight - icon.offsetHeight) / 2);
    const title = body.querySelector('h3');
    const titleHeight = title ? title.offsetHeight : body.offsetHeight;
    const bodyOffset = Math.max(0, (innerHeight - titleHeight) / 2);

    icon.style.transform = `translateY(${iconOffset}px)`;
    body.style.transform = `translateY(${bodyOffset}px)`;
  };

  cards.forEach((card) => {
    if (card.dataset.initialized === 'true') {
      updateCardAlignment(card);
      return;
    }
    card.dataset.initialized = 'true';

    updateCardAlignment(card);

    const toggleCard = (e) => {
      if (e.target.closest('a')) return;

      const willExpand = !card.classList.contains('is-expanded');

      cards.forEach((otherCard) => {
        if (otherCard !== card && otherCard.classList.contains('is-expanded')) {
          otherCard.classList.remove('is-expanded');
          updateCardAlignment(otherCard);
        }
      });

      card.classList.toggle('is-expanded', willExpand);
      updateCardAlignment(card);
    };

    card.addEventListener('click', toggleCard);

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard(e);
      }
    });
  });

  window.addEventListener('resize', () => {
    cards.forEach(updateCardAlignment);
  });
}

if (typeof document$ !== 'undefined') {
  document$.subscribe(initProjectCards);
} else {
  document.addEventListener('DOMContentLoaded', initProjectCards);
}
