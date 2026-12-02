// Utilisation de document$.subscribe pour supporter navigation.instant dans Material for MkDocs
const initProjectScroller = () => {
  const scroller = document.querySelector(".project-scroller");
  const cards = document.querySelectorAll(".project-card");

  if (!scroller || !cards.length) return;

  // 1. Défilement horizontal naturel avec la molette de la souris
  scroller.addEventListener(
    "wheel",
    (e) => {
      // Vérifie si le conteneur déborde réellement à l'horizontale et si le mouvement est vertical
      if (scroller.scrollWidth > scroller.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        scroller.scrollBy({
          left: e.deltaY * 1.5, // Multiplicateur pour un défilement fluide
          behavior: "smooth",
        });
      }
    },
    { passive: false }
  );

  // 2. Recadrage automatique de la page et du carrousel lors de l'expansion d'une carte
  cards.forEach((card) => {
    const keepCardInView = () => {
      // Attend 260ms que la transition CSS max-height calcule la nouvelle taille
      setTimeout(() => {
        if (!card.matches(":hover") && !card.matches(":focus-within")) return;

        const cardRect = card.getBoundingClientRect();
        const scrollerRect = scroller.getBoundingClientRect();

        // Ajustement horizontal dans .project-scroller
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

        // Ajustement vertical de la page si le bas de la carte dépasse de l'écran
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

    card.addEventListener("mouseenter", keepCardInView);
    card.addEventListener("focusin", keepCardInView);
  });
};

// S'exécute au chargement initial ET à chaque changement de page avec navigation.instant
if (typeof document$ !== "undefined") {
  document$.subscribe(initProjectScroller);
} else {
  document.addEventListener("DOMContentLoaded", initProjectScroller);
}
