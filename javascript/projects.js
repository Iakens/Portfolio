function initProjectCards() {
  const cards = document.querySelectorAll('.project-card');

  const updateCardAlignment = (card) => {
    const icon = card.querySelector('.project-icon');
    const body = card.querySelector('.project-body');
    if (icon) icon.style.transform = '';
    if (body) body.style.transform = '';
  };

  const scrollCardIntoViewIfNeeded = (card) => {
    if (!card.classList.contains('is-expanded')) return;

    const scroller = card.closest('.project-scroller');
    const margin = 16;

    // 1. Décalage horizontal dans le carrousel (.project-scroller) si le badge dépasse à gauche ou à droite
    if (scroller && scroller.scrollWidth > scroller.clientWidth + 1) {
      const scrollerRect = scroller.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();

      let deltaX = 0;
      if (cardRect.right > scrollerRect.right - margin) {
        deltaX = cardRect.right - (scrollerRect.right - margin);
      } else if (cardRect.left < scrollerRect.left + margin) {
        deltaX = cardRect.left - (scrollerRect.left + margin);
      }

      if (Math.abs(deltaX) > 1) {
        scroller.scrollBy({
          left: deltaX,
          behavior: 'smooth',
        });
      }
    }

    // 2. Décalage vertical de la fenêtre si le bas (ou le haut) du badge dépasse l'écran
    const runVerticalCheck = () => {
      const rect = card.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      let deltaY = 0;

      if (rect.bottom > viewportHeight - margin) {
        deltaY = rect.bottom - (viewportHeight - margin);
      } else if (rect.top < margin) {
        deltaY = rect.top - margin;
      }

      if (Math.abs(deltaY) > 1) {
        window.scrollBy({
          top: deltaY,
          behavior: 'smooth',
        });
      }
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        runVerticalCheck();
        setTimeout(runVerticalCheck, 320);
      });
    });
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

      if (willExpand) {
        scrollCardIntoViewIfNeeded(card);
      }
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
