/* Envoi du formulaire de contact via EmailJS (https://www.emailjs.com/).
   Aucun serveur n'est necessaire : EmailJS transmet le message a la boite mail.

   A faire une fois sur le tableau de bord EmailJS :
   1. Email Services -> Add New Service -> Gmail, connecte
      contact.hugolamotte@gmail.com, puis note le SERVICE ID.
   2. Email Templates -> New Template : mets "To email" =
      contact.hugolamotte@gmail.com et utilise les variables {{nom}}, {{email}}
      et {{message}} dans le sujet / le corps. Note le TEMPLATE ID.
   3. Account -> General -> copie la PUBLIC KEY.
   4. Remplace les trois valeurs ci-dessous, puis recharge la page. */

const EMAILJS_CONFIG = {
  publicKey: "47lDQ8wTyybeLu5zA",
  serviceId: "service_y2ib3nd",
  templateId: "template_ude019f",
};

const EMAILJS_ADRESSE = "contact.hugolamotte@gmail.com";

const contactForm = document.querySelector(".contactForm");

if (contactForm) {
  const bouton = contactForm.querySelector(".contactEnvoyer");
  const statut = document.querySelector(".contactStatut");
  const texteBouton = bouton.textContent;

  const estConfigure = !Object.values(EMAILJS_CONFIG).some((valeur) =>
    valeur.startsWith("REMPLACE_MOI"),
  );

  function afficherStatut(message, type) {
    if (!statut) return;

    statut.textContent = message;
    statut.classList.toggle("contactStatut--succes", type === "succes");
    statut.classList.toggle("contactStatut--erreur", type === "erreur");
  }

  function verrouiller(enCours) {
    bouton.disabled = enCours;
    bouton.textContent = enCours ? "Envoi..." : texteBouton;
    contactForm.setAttribute("aria-busy", enCours ? "true" : "false");
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    if (!estConfigure || typeof emailjs === "undefined") {
      console.warn(
        "EmailJS n'est pas configure : renseigne EMAILJS_CONFIG dans js/contact-email.js.",
      );
      afficherStatut(
        `Le formulaire n'est pas encore actif. Ecris-moi directement a ${EMAILJS_ADRESSE}.`,
        "erreur",
      );
      return;
    }

    verrouiller(true);
    afficherStatut("", null);

    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        contactForm,
        { publicKey: EMAILJS_CONFIG.publicKey },
      );

      contactForm.reset();
      afficherStatut("Merci ! Votre message est bien parti, je vous reponds vite.", "succes");
    } catch (error) {
      console.error("EmailJS :", error);
      afficherStatut(
        `L'envoi a echoue. Reessayez ou ecrivez-moi directement a ${EMAILJS_ADRESSE}.`,
        "erreur",
      );
    } finally {
      verrouiller(false);
    }
  });
}
