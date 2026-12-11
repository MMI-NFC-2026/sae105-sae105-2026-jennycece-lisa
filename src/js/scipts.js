// Lightbox : rencontre-helene-varenne.html et club-premiers-romans.html

const lightBox = document.querySelector("#lightbox");

const lightBoxImg = document.querySelector("#lightbox img");

const lightBoxLegende = document.querySelector("#lightbox figcaption");

const boutonPrecedent = document.querySelector("#lightbox-precedent");

const boutonSuivant = document.querySelector("#lightbox-suivant");

const changerBouton = (bouton, photo) => {
  bouton.dataset.photo = photo;
  bouton.querySelector("img").dataset.photo = photo;
};

const ouvrirPhoto = (photo) => {
  lightBoxImg.src = photo.dataset.fullImg;
  lightBoxImg.alt = photo.alt;
  lightBoxLegende.textContent = photo.dataset.legende;
  changerBouton(boutonPrecedent, photo.dataset.precedente);
  changerBouton(boutonSuivant, photo.dataset.suivante);
  if (!lightBox.open) lightBox.showModal();
};

document.body.addEventListener("click", (evt) => {
  if (evt.target.matches("[data-full-img]")) ouvrirPhoto(evt.target);
  if (evt.target.matches("[data-photo]")) ouvrirPhoto(document.querySelector("#" + evt.target.dataset.photo));
  if (evt.target.matches("[data-fermer]")) lightBox.close();
});

// Carrousel : index.html

const carrousel = document.querySelector("#carrousel");

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-carte]")) return;
  carrousel.dataset.carte = evt.target.dataset.carte;
});