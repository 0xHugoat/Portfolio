const textes = [
    "FRONTEND/BACKEND",
    "WEB DEVELOPPER",
    "UI/UX DESIGNER"
];

const texteAnime = document.querySelector(".texteAnime");
let indexTexte = 0;

function afficherTexte() {
    const texte = textes[indexTexte];

    texteAnime.textContent = texte;
    texteAnime.style.setProperty("--text-width", `${texte.length}ch`);
    texteAnime.style.setProperty("--text-steps", texte.length);
    texteAnime.classList.remove("effacer", "ecrire");
    void texteAnime.offsetWidth;
    texteAnime.classList.add("ecrire");

    setTimeout(() => {
        texteAnime.classList.remove("ecrire");
        texteAnime.classList.add("effacer");
    }, 3000);

    setTimeout(() => {
        indexTexte = (indexTexte + 1) % textes.length;
        afficherTexte();
    }, 3900);
}

afficherTexte();

const carousel = document.querySelector("[data-carousel]");

if (carousel) {
    const track = carousel.querySelector("[data-carousel-track]");
    const cards = [...track.children];
    const previousButton = carousel.querySelector("[data-carousel-prev]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    let currentIndex = 0;
    let cardWidth = 0;
    let previewWidth = 0;
    let visibleCards = 3;

    // Clone the cards so the navigation can wrap around without a visible jump.
    cards.forEach((card) => track.appendChild(card.cloneNode(true)));
    cards.forEach((card) => track.insertBefore(card.cloneNode(true), track.firstChild));

    function updateDimensions() {
        visibleCards = window.matchMedia("(max-width: 600px)").matches ? 1
            : window.matchMedia("(max-width: 900px)").matches ? 2 : 3;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        cardWidth = track.firstElementChild.getBoundingClientRect().width + gap;
        // Include the gap so the previous card, not just the empty spacing, is visible.
        previewWidth = gap + Math.min(48, Math.max(0, cardWidth - gap) * 0.2);
        track.style.transform = `translateX(-${(cards.length + currentIndex) * cardWidth - previewWidth}px)`;
    }

    function moveCarousel(direction) {
        currentIndex += direction;
        track.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
        track.style.transform = `translateX(-${(cards.length + currentIndex) * cardWidth - previewWidth}px)`;
    }

    function resetPosition() {
        if (currentIndex >= cards.length || currentIndex < 0) {
            currentIndex = (currentIndex + cards.length) % cards.length;
            track.style.transition = "none";
            track.style.transform = `translateX(-${(cards.length + currentIndex) * cardWidth - previewWidth}px)`;
        }
    }

    nextButton.addEventListener("click", () => moveCarousel(1));
    previousButton.addEventListener("click", () => moveCarousel(-1));
    track.addEventListener("transitionend", resetPosition);
    window.addEventListener("resize", updateDimensions);
    updateDimensions();
}
