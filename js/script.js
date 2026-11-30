const textes = [
    "FRONTEND/BACKEND",
    "WEB DEVLOPPER",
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
