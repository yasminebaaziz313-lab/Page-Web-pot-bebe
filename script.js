// Ce code s’exécute quand la page est chargée
document.addEventListener("DOMContentLoaded", function () {

  // On récupère tous les boutons "Ajouter au panier"
  const boutons = document.querySelectorAll("button");

  // On ajoute un comportement à chaque bouton
  boutons.forEach(function (bouton) {
    bouton.addEventListener("click", function (event) {
      event.preventDefault(); // empêche l’envoi du formulaire
      alert("Produit ajouté au panier 🧺");
    });
  });

});
