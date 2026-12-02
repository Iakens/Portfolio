const initProjectScroller = () => {
  const scroller = document.querySelector(".project-scroller");
  const cards = document.querySelectorAll(".project-card");

  if (!scroller || !cards.length) return;

  // 1. Défilement horizontal naturel avec la molette de la souris
  scroller.addEventListener(
    "wheel",
    (e) => {
      if (scroller.scrollWidth > scroller.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        scroller.scrollBy({
          left: e.deltaY * 1.5,
          behavior: "smooth",
        });
      }
    },
    { passive: false }
  );

  // 2. Recadrage automatique uniquement quand une carte est ouverte
  const keepCardInView = (card) => {
    setTimeout(() => {
      if (!card.classList.contains("is-expanded")) return;

      const cardRect = card.getBoundingClientRect();
      const scrollerRect = scroller.getBoundingClientRect();

      const horizontalBuffer = 24;
      if (cardRect.right > scrollerRect.right - horizontalBuffer) {
        scroller.scrollBy({
          left: cardRect.right - scrollerRect.right + horizontalBuffer,
          behavior: "smooth",
        });
      } else if (cardRect.left < scrollerRect.left + horizontalBuffer) {
        scroller.scrollBy({
          left: cardRect.left - scrollerRect.left - horizontalBuffer,
          behavior: "smooth",
        });
      }

      const verticalBuffer = 32;
      const viewportHeight = window.innerHeight;
      if (cardRect.bottom > viewportHeight - verticalBuffer) {
        window.scrollBy({
          top: cardRect.bottom - viewportHeight + verticalBuffer,
          behavior: "smooth",
        });
      }
    }, 260);
  };

  // 3. Clic sur une carte : ouvre celle-ci et ferme toutes les autres
  cards.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;

      const wasExpanded = card.classList.contains("is-expanded");
      cards.forEach((other) => other.classList.remove("is-expanded"));

      if (!wasExpanded) {
        card.classList.add("is-expanded");
        keepCardInView(card);
      }
    });
  });
};

// Ferme toute carte ouverte si l'utilisateur clique en dehors
document.addEventListener("click", (e) => {
  if (!e.target.closest(".project-card")) {
    document.querySelectorAll(".project-card.is-expanded").forEach((card) => {
      card.classList.remove("is-expanded");
    });
  }
});

if (typeof document$ !== "undefined") {
  document$.subscribe(initProjectScroller);
} else {
  document.addEventListener("DOMContentLoaded", initProjectScroller);
}
