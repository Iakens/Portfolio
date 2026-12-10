function initProjectCards() {
  const cards = document.querySelectorAll('.project-card');

  const updateCardAlignment = (card) => {
    const icon = card.querySelector('.project-icon');
    const body = card.querySelector('.project-body');
    if (!icon || !body) return;

    if (card.classList.contains('is-expanded')) {
      icon.style.transform = 'none';
      body.style.transform = 'translateY(0px)';
      return;
    }

    const styles = getComputedStyle(card);
    const padTop = parseFloat(styles.paddingTop);
    const padBottom = parseFloat(styles.paddingBottom);
    const borderTop = parseFloat(styles.borderTopWidth);
    const borderBottom = parseFloat(styles.borderBottomWidth);

    const collapsedHeight = card.clientHeight || parseFloat(styles.height) || 122;
    const innerHeight = collapsedHeight - padTop - padBottom - borderTop - borderBottom;

    const title = body.querySelector('h3');
    const titleHeight = title ? title.offsetHeight : body.offsetHeight;
    const bodyOffset = Math.max(0, (innerHeight - titleHeight) / 2);

    icon.style.transform = 'none';
    body.style.transform = `translateY(${bodyOffset}px)`;
  };

  cards.forEach((card) => {
    card.querySelectorAll('.project-links a').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href.trim() === '' || href.trim() === '#') {
        link.remove();
      }
    });

    card.querySelectorAll('.project-links').forEach((linksContainer) => {
      if (linksContainer.querySelectorAll('a').length === 0) {
        linksContainer.remove();
      }
    });

    if (card.dataset.initialized === 'true') {
      updateCardAlignment(card);
      return;
    }
    card.dataset.initialized = 'true';
    card.setAttribute('aria-expanded', card.classList.contains('is-expanded') ? 'true' : 'false');

    updateCardAlignment(card);

    const toggleCard = (e) => {
      if (e.target.closest('a')) return;

      const willExpand = !card.classList.contains('is-expanded');

      cards.forEach((otherCard) => {
        if (otherCard !== card && otherCard.classList.contains('is-expanded')) {
          otherCard.classList.remove('is-expanded');
          otherCard.setAttribute('aria-expanded', 'false');
          updateCardAlignment(otherCard);
        }
      });

      card.classList.toggle('is-expanded', willExpand);
      card.setAttribute('aria-expanded', willExpand ? 'true' : 'false');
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
